// Assemble index.html et sw.js à partir de source/. Usage : node source/construire.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(R,f));
const URL_='https://enzo1401.github.io/Blackjack-Game/';
let h=rd('source/modele.html').toString();
const swap=(a,b)=>{if(h.split(a).length!=2)throw Error('Introuvable ou en double : '+a.slice(0,60));h=h.replace(a,()=>b)};
swap('<meta name="viewport" content="width=device-width,initial-scale=1">','<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">');
swap('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800&family=Yeseva+One&display=swap">',
`<meta name="description" content="Apprends la stratégie de base du blackjack avec un coach qui corrige chaque choix.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#38071a">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Blackjack">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<meta property="og:title" content="Entraîneur de blackjack">
<meta property="og:description" content="Apprends la stratégie de base avec un coach qui corrige chaque choix. Jetons fictifs.">
<meta property="og:type" content="website"><meta property="og:url" content="${URL_}"><meta property="og:image" content="${URL_}apercu.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-192.png">`);
const face=(n,w,f)=>`@font-face{font-family:"${n}";font-weight:${w};font-display:swap;src:url(fonts/${f}) format("woff2")}\n`;
swap('<style>\n','<style>\n'+[400,600,800].map(w=>face('Figtree',w,`figtree-latin-${w}-normal.woff2`)).join('')+face('Yeseva One',400,'yeseva-one-latin-400-normal.woff2'));
swap('</style></head>',`html{background:#38071a;-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%}
button,nav a{user-select:none;-webkit-user-select:none}
header{padding-top:calc(12px + env(safe-area-inset-top,0px))}main{padding-bottom:calc(56px + env(safe-area-inset-bottom,0px))}
.dock{bottom:calc(8px + env(safe-area-inset-bottom,0px))}
footer{padding:0 max(16px,calc(50vw - 604px)) calc(28px + env(safe-area-inset-bottom,0px));color:var(--soft);font-size:14px}
@media(display-mode:standalone){footer{display:none}}
</style></head>`);
swap('</main>\n','</main>\n<footer><b>Installer l\'appli.</b> iPhone : dans Safari, bouton Partager, puis « Sur l\'écran d\'accueil ». Android : dans Chrome, menu ⋮, puis « Ajouter à l\'écran d\'accueil ». Elle marche ensuite sans connexion.</footer>\n');
swap('/*DATA*/',rd('source/data.json').toString());
swap('</script></body>',`if('serviceWorker'in navigator&&location.protocol!='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
</script></body>`);
fs.writeFileSync(path.join(R,'index.html'),h);
// Le nom du cache change tout seul quand un fichier change
const F=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',...fs.readdirSync(path.join(R,'fonts')).filter(f=>f.endsWith('.woff2')).map(f=>'fonts/'+f)];
const H=require('crypto').createHash('sha1');F.forEach(f=>H.update(rd(f)));
fs.writeFileSync(path.join(R,'sw.js'),`// Généré par source/construire.js : ne pas modifier à la main.
const V='blackjack-${H.digest('hex').slice(0,10)}',FILES=${JSON.stringify(['./',...F])};
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('blackjack-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
`);
