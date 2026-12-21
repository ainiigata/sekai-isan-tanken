"""Render Japanese narration locally with VOICEVOX Nemo and an original score."""
from pathlib import Path
import json, wave, io, sys, os, subprocess, re
import numpy as np
from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile

root=Path(__file__).resolve().parent.parent
work=root/'study'
work.mkdir(exist_ok=True)
sr=24000
engine=Synthesizer(Onnxruntime.load_once(filename=os.environ['VV_RUNTIME']),
                   OpenJtalk(os.environ['VV_DICT']),acceleration_mode='CPU',cpu_num_threads=3)
with VoiceModelFile.open(os.environ['VV_MODEL']) as m:
    engine.load_voice_model(m)

def speak(line,key,slot,limit=None):
    # Some names would be read as different words by a general-purpose dictionary.
    readings={'白神山地':'しらかみさんち','白神の':'しらかみの','毛越寺':'もうつうじ','鮭':'サケ',
        '宗像':'むなかた','白川郷':'しらかわごう','五箇山':'ごかやま','沖ノ島':'おきのしま',
        '大浦天主堂':'おおうらてんしゅどう','沖縄島':'おきなわじま','徳之島':'とくのしま',
        '十個':'じゅっこ','東大寺':'とうだいじ','石見銀山':'いわみぎんざん','三匹':'さんびき',
        '飛鳥と':'あすかと','藤原には':'ふじわらには','石舞台古墳':'いしぶたいこふん',
        '佐渡島':'さどがしま','繭':'まゆ','下から数えよう':'下から、数えよう',
        '何千年':'なんぜんねん','五重の塔':'ごじゅうのとう','上野':'うえの','七か国':'ななかこく'}
    for a,b in readings.items(): line=line.replace(a,b)
    voice=10006
    gentle=key in ('site7','site22','read7','read22')
    q=engine.create_audio_query(line,voice)
    q.pre_phoneme_length=.08
    q.post_phoneme_length=.13
    speed=.96 if gentle else (.95 if slot==0 else .99)
    q.intonation_scale=.96 if gentle else (1.09 if slot==0 else 1.025)
    q.pitch_scale=-.018 if gentle else 0
    # Reserve breathing room between captions and let short phrases linger.
    def sec(m,key):return (m.get(key) if isinstance(m,dict) else getattr(m,key,None)) or 0
    total=0
    for phrase in q.accent_phrases:
        if phrase.pause_mora:
            total+=sec(phrase.pause_mora,"vowel_length")
        for mora in phrase.moras:
            total+=sec(mora,"consonant_length")+sec(mora,"vowel_length")
    if limit:
        speed=max(speed,(total+.24)/(limit-.08))
    q.speed_scale=speed
    raw=engine.synthesis(q,voice)
    with wave.open(io.BytesIO(raw)) as h:
        assert h.getframerate()==sr
        w=np.frombuffer(h.readframes(h.getnframes()),dtype='<i2').astype(float)/32768
    if limit and len(w)>limit*sr:
        q.speed_scale*=len(w)/(sr*(limit-.06))
        with wave.open(io.BytesIO(engine.synthesis(q,voice))) as h:
            w=np.frombuffer(h.readframes(h.getnframes()),dtype='<i2').astype(float)/32768
    assert not limit or len(w)<(limit+.1)*sr,(key,slot)
    print(key,slot,round(len(w)/sr,2),round(q.speed_scale,2),q.kana,flush=True)
    return w

def note(at,pitch,amp,tau,timbre=1):
    f=440*2**((pitch-69+transpose)/12)
    x=np.arange(round(sr*min(4.8*tau,2.7)))/sr
    y=2*np.pi*f*x
    tone=np.sin(y)+.21*np.sin(y*2.005)*np.exp(-x*9)+timbre*.106*np.sin(y*3.98)*np.exp(-x*12)
    i=round(at*sr)
    n=min(len(y),len(mix)-i)
    mix[i:i+n]+=amp*(tone*(1-np.exp(-x*140))*np.exp(-x/tau))[:n]

def score(k,seed,quiet):
    chords=[[(48,55,64),(43,50,59)],[(45,52,60),(40,52,55)],[(41,48,57),(43,50,59)],
            [(48,55,64),(45,52,60)],[(41,48,57),(43,50,59)],[(43,50,59),(48,55,64)]][k]
    for j,chord in enumerate(chords):
        t=k*5+2.5*j
        for a,p in enumerate(chord):
            note(t+.022*a,p,.028 if a==0 else .020,1.18,.55)
        if not quiet:
            notes=[chord[1]+12,chord[2]+12,chord[0]+24]
            if (seed+k)%2:notes.reverse()
            for a in range(4):
                if a==2 and seed%3!=1:continue
                p=notes[(a+seed+k+j)%3]
                if j==1 and k==5:p=72
                note(t+.625*a,p,.038 if a==0 else .026,.4)
        else:
            note(t+.18,chord[-1]+12,.012,1.6,.2)
    if not quiet and k in [0,5]:
        for j,p in enumerate([72,79,84]):note(5*k+.08+.135*j,p,.026,.44)

def seconds(t):return f"00:00:{t:02d},000"
def pcm(w):return (np.clip(w,-.97,.97)*32767).astype('<i2').tobytes()

def read_aloud():
    dest=root.parent/'voices'
    dest.mkdir(exist_ok=True)
    all_text=json.loads((root/'src'/'guide.json').read_text())
    for ident,lines in all_text.items():
        f=dest/f'{ident}.m4a'
        if f.exists():continue
        bits=[]
        for n,chunk in enumerate(lines):
            bits.append(speak(chunk,'read'+ident,n))
            bits.append(np.zeros(int(sr*(.27 if n==0 else .14))))
        subprocess.run(['ffmpeg','-loglevel','error','-n','-f','s16le','-ar',str(sr),'-ac','1','-i','pipe:0',
            '-af','loudnorm=I=-17:TP=-1.5:LRA=9','-ar',str(sr),'-b:a','80k','-c:a','aac',
            '-movflags','+faststart','-metadata','comment=VOICEVOX Nemo',str(f)],input=pcm(np.concatenate(bits)),check=True)

args=sys.argv[1:] or ['all']
if 'guide' in args:read_aloud()
for pack in ['scenes','nature','temples','history','industry','giza','mont','reef','wonders','palaces','wild','venice','expedition','voyage','horizon']:
    src=root/'src'/(pack+'.json')
    if not src.exists():continue
    for name,data in json.loads(src.read_text()).items():
        if not ({pack,name,'all'} & set(args)):continue
        mix=np.zeros(30*sr)
        talk=np.zeros_like(mix)
        lines=[]
        ident=int(name[4:]) if name.startswith('site') else {'fuji':17,'himeji':2,'yakushima':3}[name]
        transpose=[0,2,-3,-5,5,-2,3,1][ident%8]
        quiet=ident in [7,22,125]
        for k,(cap,line) in enumerate(data['captions']):
            t=5*k
            lines.append(f"{k+1}\n{seconds(t)} --> {seconds(t+5)}\n{cap}\n\n")
            speech=speak(line,name,k,4.64)
            at=round((t+min(.61,(5-len(speech)/sr)*.45))*sr)
            talk[at:at+len(speech)]=speech
            score(k,ident,quiet)
        mix[4800:]+=mix[:-4800]*.14
        fade=np.linspace(1,0,int(sr*.88))**2
        mix[-len(fade):]*=fade
        with wave.open(str(work/(name+'.wav')),'wb') as h:
            h.setparams((1,2,sr,0,'NONE',''))
            h.writeframes(pcm(mix*.48+talk*.94))
        (root/(name+'.srt')).write_text(''.join(lines))

