import re, json, subprocess, unicodedata
raw=json.loads(subprocess.run(['node','-e',"global.window=global;require('/home/claude/cau-qiao/cau-qiao/public/hsk3.js');console.log(JSON.stringify(window.HSK3_RAW))"],capture_output=True,text=True).stdout)
TONE={'ā':('a',1),'á':('a',2),'ǎ':('a',3),'à':('a',4),'ē':('e',1),'é':('e',2),'ě':('e',3),'è':('e',4),'ī':('i',1),'í':('i',2),'ǐ':('i',3),'ì':('i',4),'ō':('o',1),'ó':('o',2),'ǒ':('o',3),'ò':('o',4),'ū':('u',1),'ú':('u',2),'ǔ':('u',3),'ù':('u',4),'ǖ':('v',1),'ǘ':('v',2),'ǚ':('v',3),'ǜ':('v',4),'ü':('v',0)}
from pypinyin.contrib.tone_convert import to_tone3
from pypinyin import lazy_pinyin, Style
def syl(word, py):
    # dùng pypinyin để tách âm tiết theo chữ, rồi lấy thanh điệu từ pinyin của từ điển HSK
    p=unicodedata.normalize('NFC',py.lower()).replace("'",'').replace(' ','').replace('·','')
    base=lazy_pinyin(word,style=Style.NORMAL)
    out=[];i=0
    for b in base:
        b2=b.replace('ü','v')
        seg=''; j=i; plain=''
        while j<len(p) and len(plain)<len(b2):
            c=p[j]; plain+=TONE[c][0] if c in TONE else c; seg+=c; j+=1
        if plain!=b2: return None
        t=[TONE[c][1] for c in seg if c in TONE and TONE[c][1]]
        out.append(b2+(str(t[0]) if t else '')); i=j
    return out if i==len(p) else None
res={}
for lv,txt in raw.items():
    for line in txt.strip().split('\n'):
        w,py=line.split('|')[:2]
        for alt in w.split('/'):
            alt=re.sub(r'[（(].*?[)）]','',alt).strip()
            if not re.fullmatch(r'[一-鿿]{2,4}',alt): continue
            s=syl(alt,py.split('/')[0].split(';')[0].strip())
            if s: res[alt]=s
json.dump(res,open('/home/claude/mlex/hsk_py.json','w'),ensure_ascii=False)
print(len(res), list(res.items())[:8])
