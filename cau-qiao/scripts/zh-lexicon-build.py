import json, re, jieba, os, shutil
from pypinyin import lazy_pinyin, Style
S='/home/claude/vitry/matcha-icefall-zh-baker'; D='/home/claude/mlex/model2'
if not os.path.exists(D): shutil.copytree(S,D)
toks=set(l.split()[0] for l in open(S+'/tokens.txt',encoding='utf-8') if l.strip() and len(l.split())==2)
lex={}
for l in open(S+'/lexicon.txt',encoding='utf-8'):
    p=l.split()
    if p: lex.setdefault(p[0],p[1:])
def py(w):
    r=lazy_pinyin(w,style=Style.TONE3,neutral_tone_with_five=True,tone_sandhi=True)
    if len(r)!=len(w): return None
    NEU=set('朋友 谢谢 喜欢 东西 学生 先生 衣服 时候 地方 意思 名字 认识 告诉 知道 漂亮 舒服 休息 便宜 事情 关系 清楚 明白 麻烦 客气 晚上 早上 里面 外面 什么 怎么 这么 那么 觉得 打算 眼睛 耳朵 太阳 月亮 葡萄 豆腐 生意 商量 收拾 热闹 聪明 脾气 消息 头发 窗户 喜欢 照顾 衣裳 东西 丈夫 媳妇 姑娘 部分 告诉 认得 记得 晓得 舍得 值得 舌头 石头 木头 骨头 馒头 枕头 欢迎 豆腐 萝卜 玻璃 规矩 那个 这个 哪个 一个 几个 大夫 先生 工夫 功夫 喇叭 不客气 对不起 没关系'.split())
    NEU-={'欢迎','部分','一个','几个','这个','那个','哪个'}
    if w in NEU or w[-1] in '子们么吧呢吗啊' or (len(w)==2 and w[0]==w[1]) or (len(w)==3 and w[-2:] in NEU):
        if not (w[-1]=='子' and w in ('孔子','孟子','老子','电子','原子','分子','君子','种子')): r[-1]=r[-1][:-1]+'5' if r[-1][-1].isdigit() else r[-1]
    r=[x[:-1] if x.endswith('5') else x for x in r]
    # 3-3 sandhi inside word
    for i in range(len(r)-1):
        if r[i].endswith('3') and r[i+1].endswith('3'): r[i]=r[i][:-1]+'2'
    r=[x.replace('v','v') for x in r]
    if not all(x in toks for x in r): return None
    return r
jieba.set_dictionary(S+'/dict/jieba.dict.utf8'); jieba.load_userdict(S+'/dict/user.dict.utf8')
texts=[x['s'] for x in json.load(open('/tmp/zh-texts2.json',encoding='utf-8'))]
whole=[t for t in texts if re.fullmatch(r'[一-鿿]{2,4}',t)]
words=set(whole)
for t in texts:
    for w in jieba.cut(t):
        if re.fullmatch(r'[一-鿿]{2,6}',w): words.add(w)
add={};miss=0
for w in sorted(words):
    if w in lex: continue
    p=py(w)
    if p: add[w]=p
    else: miss+=1
with open(D+'/lexicon.txt','a',encoding='utf-8') as f:
    for w,p in add.items(): f.write(w+' '+' '.join(p)+'\n')
with open(D+'/dict/user.dict.utf8','a',encoding='utf-8') as f:
    for w in whole:
        f.write(f'{w} 20000 n\n')
print('words',len(words),'added',len(add),'miss',miss)
for w in ['朋友','谢谢','喜欢','东西','水果','老师','学生','你好','一个','不客气']:
    print(w, add.get(w) or lex.get(w))
