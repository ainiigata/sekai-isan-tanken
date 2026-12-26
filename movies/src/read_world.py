"""Build the short atlas readings with pyopenjtalk-plus 0.4.1.post11 and ffmpeg.

Voice: HTS Voice "Mei", MMDAgent Project Team, CC BY 3.0. See MEI-LICENSE.txt.
"""
import json
import re
import subprocess
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import pyopenjtalk

ROOT = Path(__file__).resolve().parents[2]
DEST = ROOT / 'voices' / 'world'
DEST.mkdir(parents=True, exist_ok=True)


def lines(record):
    lead, story = record[:2]
    story = re.sub(r'\[([^/]+)/[^\]]+\]', r'\1', story)
    return [lead] + re.findall(r'[^。！？]+[。！？]?', story)


def pronunciation(text):
    for spelling, kana in {
        '何千年': 'なんぜんねん', '何百年': 'なんびゃくねん', '何本': 'なんぼん',
        '何万': 'なんまん', '何人': 'なんにん', '何色': 'なにいろ', '石灰岩': 'せっかいがん',
        '真珠': 'しんじゅ', '王さま': 'おうさま', 'お城': 'おしろ', '城壁': 'じょうへき',
        '水鳥': 'みずどり', '一族': 'いちぞく', '一周': 'いっしゅう', '古都': 'こと',
        '年月': 'ねんげつ', '川岸': 'かわぎし', '国ざかい': 'くにざかい', '岩山': 'いわやま',
        '岩絵': 'いわえ', '国じゅう': 'くにじゅう', '手足': 'てあし', '大地': 'だいち',
        '大昔': 'おおむかし', '山あい': 'やまあい', '水べ': 'みずべ', '水門': 'すいもん'
    }.items():
        text = text.replace(spelling, kana)
    return text.replace(' ', '').replace('　', '').replace('！', '。')


def synthesize(pair):
    uid, record = pair
    clips, captions = [], []
    length = 0
    for line in lines(record):
        clip, rate = pyopenjtalk.tts(pronunciation(line), speed=.96, half_tone=-1.1)
        captions.append([round(length / rate, 2), line])
        length += len(clip)
        clips.append(clip)
    wav = np.concatenate(clips)
    wav = (wav * (28500 / max(abs(wav).max(), 1))).astype('<i2')
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(rate),
                    '-ac','1','-i','pipe:0','-c:a','aac','-b:a','44k','-ar','24000',
                    '-metadata','artist=HTS Voice Mei - MMDAgent Project Team (CC BY 3.0)',
                    '-metadata','comment=https://creativecommons.org/licenses/by/3.0/',
                    '-movflags','+faststart','-threads','1',str(DEST / f'{uid}.m4a')],
                   input=wav.tobytes(), check=True)
    return uid, captions


if __name__ == '__main__':
    src = (ROOT / 'scripts' / 'stories.js').read_text()
    records = json.loads(src.split('window.WorldStories=',1)[1].strip().removesuffix(';'))
    with ProcessPoolExecutor(max_workers=3) as pool:
        data = dict(pool.map(synthesize, records.items()))
    rows = (json.dumps(uid) + ':' + json.dumps(lines, ensure_ascii=False, separators=(',', ':'))
            for uid, lines in data.items())
    (ROOT / 'scripts' / 'world-captions.js').write_text(
        '// UNESCO World Heritage List, adapted for the Japanese atlas under CC BY-SA 4.0. See heritage-sources.html.\n'
        'window.WorldCaptions={\n' + ',\n'.join(rows) + '\n};\n')
