// Espérances exactes par composition, sabot de 6 jeux. Sortie: data.json
// 4 variantes : S/H = croupier reste/tire sur 17 souple ; E/U = sans / avec vérification du blackjack
const fs=require('fs');const C=[0,0,24,24,24,24,24,24,24,96,24]; // idx 2..9=>2..9 ; on réindexe: 0=A,1..8=2..9,9=10
const base=[24,24,24,24,24,24,24,24,24,96];const val=i=>i==0?1:i+1;
function run(h17){
 const res={E:{},U:{}},dist={E:[],U:[]};
 for(let up=0;up<10;up++){
  const sh=base.slice();sh[up]--;let n=311;
  const out=new Float64Array(7); // 17..21,BJ,bust
  function deal(t,ace,cnt,p){
   if(cnt>1||0){const s=ace&&t<=11?t+10:t,soft=ace&&t<=11;
    if(cnt==2&&s==21){out[5]+=p;return}
    if(s>21){out[6]+=p;return}
    if(s>=17&&!(h17&&soft&&s==17)){out[s-17]+=p;return}}
   for(let i=0;i<10;i++)if(sh[i]){const q=p*sh[i]/n;sh[i]--;n--;deal(t+val(i),ace||i==0,cnt+1,q);sh[i]++;n++}
  }
  const dm=new Map();
  function dd(){const k=sh.join();let r=dm.get(k);if(!r){out.fill(0);deal(val(up),up==0,1,1);r=Array.from(out);dm.set(k,r)}return r}
  const bj0=dd();dist.E[up]=bj0.map(x=>+x.toFixed(4));dist.U[up]=bj0.map((x,i)=>+(i==5?0:x/(1-bj0[5])).toFixed(4));
  for(const m of['E','U']){
   const st=(s)=>{const d=dd(),b=m=='U'?d[5]:0;let e=d[6]-(m=='U'?0:d[5]);for(let i=0;i<5;i++)e+=d[i]*Math.sign(s-(17+i));return e/(1-b)};
   const memo=new Map();const sc=(t,a)=>a&&t<=11?t+10:t;
   const draw=(f)=>{let e=0;const N=n;for(let i=0;i<10;i++)if(sh[i]){const q=sh[i]/N;sh[i]--;n--;e+=q*f(i);sh[i]++;n++}return e};
   const bust=-1;
   function best(t,a){if(t>21)return bust;const k=sh.join()+'|'+t+a;let v=memo.get(k);if(v===undefined){const s=sc(t,a);v=s>=21?st(21):Math.max(s>=12?st(s):-2,hit(t,a));memo.set(k,v)}return v}
   const hit=(t,a)=>draw(i=>best(t+val(i),a||i==0));
   const dbl=(t,a)=>2*draw(i=>{const T=t+val(i);return T>21?bust:st(sc(T,a||i==0))});
   const acc={};
   for(let i=0;i<10;i++)for(let j=i;j<10;j++){
    const w=i==j?sh[i]*(sh[i]-1):2*sh[i]*sh[j];
    const t=val(i)+val(j),a=i==0,s=sc(t,a);if(s==21)continue;
    sh[i]--;sh[j]--;n-=2;
    const v=[st(s),hit(t,a),dbl(t,a)];
    if(i==j){const f=mode=>2*draw(k=>{const T=t/2+val(k),A=a||k==0,S=sc(T,A);if(a)return st(S);
        if(S==21)return st(21);let e=best(T,A);
        if(mode==2||(mode==1&&!A&&T>=9&&T<=11))e=Math.max(e,dbl(T,A));return e});
      acc['P'+(a?11:val(i))]={w,v:[f(0),f(1),f(2)],pair:1}}
    sh[i]++;sh[j]++;n+=2;
    const key=(a?'S':'H')+s;const only=key=='H4'||key=='H20'||key=='S12';
    if(i!=j||only){const o=acc[key]||={w:0,v:[0,0,0]};o.w+=w;v.forEach((x,q)=>o.v[q]+=w*x)}
   }
   for(const k in acc){const o=acc[k];(res[m][k]||=[])[up]=o.v.map(x=>Math.round((o.pair?x:x/o.w)*1e4)/1e4)}
  }}
 return{res,dist}}
const D={};for(const h of['S','H']){const r=run(h=='H');for(const m of['E','U'])D[h+m]={ev:r.res[m],dist:r.dist[m]}}
fs.writeFileSync('data.json',JSON.stringify(D));
