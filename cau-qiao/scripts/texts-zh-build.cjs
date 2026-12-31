const fs=require('fs'),vm=require('vm');const w={};const P=__dirname+'/../public/';
for(const f of ['data.js','content.js','lessons.js','hsk3.js','hsk30.js']) vm.runInNewContext(fs.readFileSync(P+f,'utf8'),{window:w,console});
for(const f of ['a','b','c','d','e']) vm.runInNewContext(fs.readFileSync(__dirname+'/texts-zh-src/'+f+'.js','utf8'),{window:w});
const D=new Map();
const add=(z,py,vi)=>{z=(z||'').trim(); if(z&&!D.has(z)) D.set(z,[py,vi]);};
for(const l of w.VOCAB_RAW.trim().split('\n')){const a=l.split('|');add(a[0],a[1],a[2]);}
for(const v of Object.values(w.HSK3_RAW||{})) for(const l of v.trim().split('\n')){const a=l.split('|');add(a[0],a[1],a[3]);}
for(const v of Object.values(w.HSK30_ADD||{})) for(const l of v.trim().split('\n')){const a=l.split('|');add(a[0],a[1],a[2]);}
const extra=fs.existsSync(__dirname+'/texts-zh-src/extra.json')?JSON.parse(fs.readFileSync(__dirname+'/texts-zh-src/extra.json','utf8')):{};
for(const [z,[py,vi]] of Object.entries(extra)) D.set(z,[py,vi]);
const unk=new Map();
const seg=s=>{const out=[];let i=0;const ch=[...s];while(i<ch.length){if(!/[㐀-鿿]/.test(ch[i])){let j=i;while(j<ch.length&&!/[㐀-鿿]/.test(ch[j]))j++;out.push([ch.slice(i,j).join('')]);i=j;continue;}
 let m=1;for(let k=Math.min(6,ch.length-i);k>=1;k--){if(D.has(ch.slice(i,i+k).join(''))){m=k;break;}} const tk=ch.slice(i,i+m).join('');
 if(!D.has(tk)) unk.set(tk,(unk.get(tk)||0)+1); out.push(D.has(tk)?[tk,...D.get(tk)]:[tk]); i+=m;}return out;};
const NUM='零一二两三四五六七八九十百千万';const NV={零:0,一:1,二:2,两:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9};
const numVal=z=>{let t=0,c=0;for(const ch of z){if(ch in NV)c=NV[ch];else{const u={十:10,百:100,千:1000,万:10000}[ch];t+=(c||1)*u;c=0;}}return t+c;};
const mergeNum=a=>{const o=[];for(const t of a){const p=o[o.length-1];if(p&&t.length>1&&[...t[0]].every(c=>NUM.includes(c))&&[...p[0]].every(c=>NUM.includes(c))&&p.length>1){o[o.length-1]=[p[0]+t[0],p[1]+t[1],''];}else o.push(t);}return o.map(t=>t.length>1&&t[0].length>1&&[...t[0]].every(c=>NUM.includes(c))?[t[0],t[1],'số '+numVal(t[0])]:t);};
const res={};for(const [id,T] of Object.entries(w.TEXTS_ZH)){res[id]={t:T.t,vi:T.vi,s:T.s.map(([sp,z,v])=>[sp,mergeNum(seg(z)),v]),tt:seg(T.t)};}
if(process.argv[2]==='unk'){console.log(D.size,[...unk.keys()].join(' '));} else {process.stdout.write('/* Bài khóa cho từng bài (Cầu · 桥 biên soạn). Mỗi câu đã tách từ: [chữ, pinyin, nghĩa]. */\nwindow.TEXTS_ZH = '+JSON.stringify(res)+';\n');}
