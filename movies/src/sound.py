"""Make original music and synthesize the narration entirely on this computer."""
from pathlib import Path
import json, wave
import numpy as np
import pyopenjtalk

root=Path(__file__).resolve().parent.parent
work=root/'study'
work.mkdir(exist_ok=True)
sr=48000
fx=np.random.default_rng(143)
melodies={
  "fuji":[[72,74,76,79,0,76,74,72],[69,0,72,76,0,74,0,0],[65,67,69,72,74,0,76,0],
          [72,0,79,0,76,0,74,0],[69,72,74,76,0,74,76,79],[76,0,74,0,72,0,0,0]],
  "himeji":[[76,0,72,74,79,0,76,0],[81,0,76,0,72,74,76,0],[77,0,72,0,69,72,74,0],
            [67,72,76,79,0,76,0,0],[81,0,76,0,74,0,71,0],[67,72,0,74,76,72,0,0]],
  "yakushima":[[79,76,72,0,74,72,67,0],[69,72,76,0,74,0,76,0],[77,0,76,0,72,0,69,0],
               [72,74,76,0,79,0,76,0],[76,0,74,72,0,74,71,0],[72,0,76,0,79,76,72,0]]
}
def note(at,pitch,amp,tau,timbre=1):
    f=440*2**((pitch-69)/12)
    x=np.arange(round(sr*min(4.8*tau,2.7)))/sr
    y=2*np.pi*f*x
    z=np.sin(y)+.21*np.sin(y*2.005)*np.exp(-x*9)+timbre*.106*np.sin(y*3.98)*np.exp(-x*12)
    i=round(at*sr); n=min(len(y),len(mix)-i)
    mix[i:i+n]+=amp*(z*(1-np.exp(-x*160))*np.exp(-x/tau))[:n]
def fmt(t):
    return f"00:00:{t:02},000"
for name,data in json.loads((root/'src'/'scenes.json').read_text()).items():
    mix=np.zeros(30*sr)
    talk=np.zeros_like(mix)
    lines=[]
    for k,(cap,line) in enumerate(data['captions']):
        t=5*k
        lines.append(f"{k+1}\n{fmt(t)} --> {fmt(t+5)}\n{cap}\n\n")
        # Slow down shorter lines a little so the phrasing stays approachable.
        w,rate=pyopenjtalk.tts(line,speed=0.94)
        gap=np.flatnonzero(abs(w)>110)
        duration=(gap[-1]-gap[0])/rate
        if duration > 4.23:
            w,rate=pyopenjtalk.tts(line,speed=0.94*duration/4.23)
            gap=np.flatnonzero(abs(w)>110)
        assert rate==sr
        w=w[max(gap[0]-1000,0):gap[-1]+2000]
        assert len(w)<sr*4.7,(name,k,len(w)/sr)
        # Smooth the peaks before balancing the voice against the music.
        w=np.tanh(w/np.sqrt(np.mean(w**2))*.24)*.82
        offset=round((t+min(.78,(5-len(w)/sr)*.6))*sr)
        talk[offset:offset+len(w)]=w
        print(name,k,round(len(w)/sr,2),pyopenjtalk.g2p(line,kana=True))
        for j,chord in enumerate([[(48,55,64),(43,50,59)],[(45,52,60),(40,52,55)],[(41,48,57),(43,50,59)],[(48,55,64),(45,52,60)],[(41,48,57),(43,50,59)],[(43,50,59),(48,55,64)]][k]):
            for a,p in enumerate(chord):
                note(t+j*2.5+.012*a,p,.048 if a==0 else .030,1.15)
                if j<1 or k<5: note(t+j*2.5+1.25+.012*a,p+12,.025,.49)
        for j,p in enumerate(melodies[name][k]):
            if p: note(t+j*.625,p,.065 if j%4==0 else .05,.31)
        if k in [0,3,5]:
            for j,p in enumerate([72,79,84]): note(t+.06+.105*j,p,.045,.33)
    # Subtle space, with the voice remaining centered and clear.
    mix[9600:]+=mix[:-9600]*.14
    fade=np.linspace(1,0,int(sr*.88))**2
    mix[-len(fade):]*=fade
    mix=mix*.68+talk
    mix=np.clip(mix,-.965,.965)
    with wave.open(str(work/(name+'.wav')),'wb') as w:
        w.setparams((1,2,sr,0,'NONE',''))
        w.writeframes((mix*32767).astype('<i2').tobytes())
    (root/(name+'.srt')).write_text(''.join(lines))
