/* Nouvelles rubriques : réviser (flashcards, générateur, plan), comprendre (visualisations, méthodes, contre-exemples, histoire),
   problème de la semaine (classement partagé), concours (annales, écoles et oraux), badges.
   index.html appelle PLUS.init(ctx) puis PLUS.render(page) depuis route(). */
(function(){
const P={};window.PLUS=P;
let X={};// contexte : view, typeset, UI, CH, byId, PROG, COL, ORA
const $=s=>document.getElementById(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const tset=el=>{const p=window.MathJax&&MathJax.startup&&MathJax.startup.promise;return p?p.then(()=>MathJax.typesetPromise([el])).catch(()=>{}):Promise.resolve()};
const seen=(kind,id)=>{const s=LS.get('plus-seen',{});s[kind]=s[kind]||{};if(!s[kind][id]){s[kind][id]=Date.now();LS.set('plus-seen',s)}};
const nSeen=kind=>Object.keys((LS.get('plus-seen',{})[kind])||{}).length;
const today=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dayN=s=>{const [y,m,d]=s.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
const fmtD=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('fr-FR',{day:'numeric',month:'long'})};

/* ---------- Pages et navigation ---------- */
const GROUPS={
 reviser:['Réviser','Mémoriser le cours et automatiser les calculs, avec un plan jusqu\'aux concours.',[['flashcards','Flashcards','Définitions et théorèmes en répétition espacée','⟲'],['generateur','Exercices aléatoires','Calculs générés à l\'infini, corrigés pas à pas','⚄'],['plan','Plan de révision','Semaine par semaine jusqu\'aux écrits','▦']]],
 comprendre:['Comprendre','Voir les objets bouger, connaître les méthodes et les pièges, et l\'histoire derrière les théorèmes.',[['visus','Visualisations','Fourier, champs de vecteurs, valeurs propres, convergence','◐'],['methodes','Fiches méthodes','Comment attaquer chaque type de question','✎'],['contrex','Contre-exemples','Le catalogue des pièges classiques','✗'],['histoire','Histoire des maths','Les mathématiciens derrière le programme','⌛']]],
 concours:['Concours','Préparer les écrits et les oraux, banque par banque.',[['annales','Annales par thème','Exercices dans l\'esprit des épreuves, classés par thème','✦'],['ecoles','Écoles et oraux','Les concours, les écoles, le calendrier, les conseils','⌂']]],
};
const PARENT={};Object.entries(GROUPS).forEach(([g,v])=>v[2].forEach(([id])=>PARENT[id]=g));
P.pages=['reviser','comprendre','concours','flashcards','generateur','plan','visus','methodes','contrex','histoire','semaine','annales','ecoles','badges'];
P.has=id=>P.pages.includes(id);
P.sect=id=>GROUPS[id]?id:PARENT[id]||(id==='badges'?'progression':id);
P.init=ctx=>{X=ctx};
P.hubs=()=>[['#reviser','⟲','Réviser','Flashcards à répétition espacée, exercices de calcul générés à l\'infini et plan de révision jusqu\'aux concours.','Réviser →','c2'],
 ['#comprendre','◐','Comprendre','Visualisations interactives, fiches méthodes, contre-exemples classiques et histoire des maths.','Explorer →','c3'],
 ['#semaine','★','Problème de la semaine',`Un nouveau problème chaque lundi, une réponse à trouver et un classement entre joueurs.`,'Relever le défi →','c4'],
 ['#concours','✦','Concours','Annales classées par thème, guide des écoles, des épreuves et des oraux.','Préparer →',''],
 ['#badges','✪','Badges','Des récompenses pour ta progression sur tout le site.','Voir →','c2']];
P.palette=()=>{const it=[];
 Object.entries(GROUPS).forEach(([g,[t,,L]])=>{it.push({t,sub:'Rubrique',href:'#'+g});L.forEach(([id,tt,d])=>it.push({t:tt,sub:t+' · '+d,href:'#'+id}))});
 it.push({t:'Problème de la semaine',sub:'Classement',k:'defi',href:'#semaine'},{t:'Badges',sub:'Progression',href:'#badges'});
 (window.METHODES||[]).forEach(m=>it.push({t:'Méthode · '+m.t,sub:m.d,href:'#methodes--'+m.id}));
 (window.HISTOIRE||[]).forEach(h=>it.push({t:h.n,sub:'Histoire des maths · '+h.dates,href:'#histoire--'+h.id}));
 (window.FLASH||[]).forEach(d=>it.push({t:'Flashcards · '+d.t,sub:d.d,href:'#flashcards'}));
 (window.ECOLES||[]).forEach(e=>it.push({t:'Concours '+e.nom,sub:'Écoles et oraux',href:'#ecoles--'+e.id}));
 VIZ.forEach(v=>it.push({t:'Visualisation · '+v.t,sub:v.d,href:'#visus--'+v.id}));
 return it};
const hero=(crumb,title,lead,stats)=>`<section class="hero band"><div class="wrap">
 <div class="crumb" data-rise><a href="#accueil">Accueil</a>${crumb}</div>
 <h1 class="holo" id="h1" style="margin-top:10px" data-rise>${title}</h1>
 <p class="lead" data-rise>${lead}</p>${stats?`<div class="stats" data-rise>${stats.map(([n,l])=>`<div><b data-count="${n}">0</b><span>${l}</span></div>`).join('')}</div>`:''}</div></section>`;
const subnav=id=>{const g=PARENT[id];if(!g)return'';return `<nav class="subnav" aria-label="${GROUPS[g][0]}" data-rise>${GROUPS[g][2].map(([k,t])=>`<a href="#${k}"${k===id?' class="on" aria-current="page"':''}>${t}</a>`).join('')}</nav>`};
const crumbOf=id=>{const g=PARENT[id];return g?` · <a href="#${g}">${GROUPS[g][0]}</a>`:''};
const finish=()=>{const v=X.view;X.UI.count(v);X.UI.enter(v);X.UI.glow(v);X.UI.decode($('h1'));if(X.UI.tilt)X.UI.tilt(v)};

P.render=id=>{const f={reviser:group,comprendre:group,concours:group,flashcards,generateur,plan,visus,methodes,contrex,histoire,semaine,annales,ecoles,badges}[id];f(id);finish()};

function group(g){const [t,lead,L]=GROUPS[g];
 X.view.innerHTML=hero(' · '+t,t,lead)+`<section class="band"><div class="wrap"><div class="hubgrid">${L.map(([id,tt,d,ico],i)=>`<a class="hubcard ${['','c2','c3','c4'][i%4]}" href="#${id}" data-rise><span class="ico">${ico}</span><b>${tt}</b><small>${d}</small><span class="k">Ouvrir →</span></a>`).join('')}</div></div></section>`}

/* ---------- Flashcards (Leitner) ---------- */
const BOX=[0,1,2,4,8,16];// jours avant la prochaine révision selon la boîte
const srs=()=>LS.get('flash-srs',{});
const cardsOf=d=>d.cards.map((c,k)=>({id:d.id+':'+k,q:c[0],a:c[1],d}));
const stat=d=>{const S=srs(),t=dayN(today());let due=0,nw=0,ok=0;cardsOf(d).forEach(c=>{const s=S[c.id];if(!s)nw++;else{if(s.b>=4)ok++;if(dayN(s.due)<=t)due++}});return{due,nw,ok,n:d.cards.length}};
let FS=null;
function flashcards(){const D=window.FLASH||[],tot=D.reduce((a,d)=>a+d.cards.length,0);
 const S=srs(),ok=Object.values(S).filter(s=>s.b>=4).length;
 X.view.innerHTML=hero(crumbOf('flashcards')+' · Flashcards','Flashcards',`Les définitions et théorèmes du programme en <b>répétition espacée</b> : une carte bien sue revient de plus en plus tard (1, 2, 4, 8 puis 16 jours), une carte ratée revient dès la séance suivante. Quinze minutes par jour suffisent.`,[[tot,'cartes'],[D.length,'paquets'],[ok,'acquises']])+
 `<section class="band"><div class="wrap">${subnav('flashcards')}<div id="fzone"></div></div></section>`;
 deckList()}
function deckList(){const D=window.FLASH||[];FS=null;
 const all=D.map(stat),due=all.reduce((a,s)=>a+s.due,0),nw=all.reduce((a,s)=>a+s.nw,0);
 $('fzone').innerHTML=`<div class="panel fsum" data-rise><div><h3>Séance du jour</h3><p>${due} carte${due>1?'s':''} à revoir et ${nw} nouvelle${nw>1?'s':''} au total. La séance mélange les cartes à revoir de tous les paquets et 10 nouvelles cartes.</p></div><button class="btn pri" id="fall" ${due+nw?'':'disabled'}>Commencer la séance</button></div>
 <div class="dslist" style="margin-top:18px">${D.map((d,i)=>{const s=all[i];return `<button type="button" class="card fdeck" data-d="${d.id}"><span class="n">${s.n} cartes</span><b>${d.t}</b><small>${d.d}</small><div class="meter"><i data-w="${Math.round(100*s.ok/s.n)}"></i></div><div class="foot"><span>${s.ok} acquise${s.ok>1?'s':''} · ${s.due} à revoir · ${s.nw} nouvelle${s.nw>1?'s':''}</span><span class="go">→</span></div></button>`}).join('')}</div>
 <p class="note">Ta progression reste dans ce navigateur. <button type="button" class="tiny" id="freset">Remettre les compteurs à zéro</button></p>`;
 X.UI.meters(X.view);X.UI.glow(X.view);
 $('fall').onclick=()=>start(null);
 X.view.querySelectorAll('.fdeck').forEach(b=>b.onclick=()=>start(b.dataset.d));
 $('freset').onclick=()=>{if($('freset').dataset.ok){LS.set('flash-srs',{});deckList()}else{$('freset').dataset.ok=1;$('freset').textContent='Confirmer la remise à zéro'}}}
function start(deck){const D=(window.FLASH||[]).filter(d=>!deck||d.id===deck),S=srs(),t=dayN(today());
 let L=D.flatMap(cardsOf);const due=L.filter(c=>S[c.id]&&dayN(S[c.id].due)<=t),nw=L.filter(c=>!S[c.id]);
 let q=due.concat(nw.slice(0,deck?nw.length:10));
 if(deck&&!q.length)q=L;// tout est à jour : révision libre du paquet
 for(let i=q.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[q[i],q[j]]=[q[j],q[i]]}
 FS={q,i:0,ok:0,ko:0,deck};showCard()}
function showCard(){const z=$('fzone');if(!FS)return;
 if(FS.i>=FS.q.length){z.innerHTML=`<div class="panel" style="text-align:center"><h3>Séance terminée</h3><p>${FS.ok} carte${FS.ok>1?'s':''} sue${FS.ok>1?'s':''}, ${FS.ko} à retravailler. Reviens demain : les cartes ratées reviendront en premier.</p><button class="btn pri" id="fback">Retour aux paquets</button></div>`;$('fback').onclick=deckList;
  const days=LS.get('flash-days',{});days[today()]=1;LS.set('flash-days',days);return}
 const c=FS.q[FS.i],s=srs()[c.id];
 z.innerHTML=`<div class="fhead"><button type="button" class="tiny" id="fquit">← Paquets</button><span>${c.d.t} · carte ${FS.i+1} sur ${FS.q.length}</span><span>${s?'Boîte '+s.b:'Nouvelle'}</span></div>
 <div class="meter fprog"><i style="width:${100*FS.i/FS.q.length}%"></i></div>
 <div class="fc" id="fc" tabindex="0" role="button" aria-label="Retourner la carte"><div class="fcin"><div class="fside ff"><small>Question</small><div>${c.q}</div><em>Touche la carte (ou Espace) pour voir la réponse</em></div><div class="fside fb"><small>Réponse</small><div>${c.a}</div></div></div></div>
 <div class="fbtns" id="fbtns" hidden><button class="btn ghost" data-g="0">Raté <span class="kbd">1</span></button><button class="btn ghost" data-g="1">Difficile <span class="kbd">2</span></button><button class="btn pri" data-g="2">Je savais <span class="kbd">3</span></button></div>`;
 const fc=$('fc'),flip=()=>{fc.classList.add('on');$('fbtns').hidden=false};
 fc.onclick=flip;fc.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();flip()}};
 $('fquit').onclick=deckList;
 $('fbtns').querySelectorAll('button').forEach(b=>b.onclick=()=>grade(+b.dataset.g));
 tset(z)}
function grade(g){const c=FS.q[FS.i],S=srs(),s=S[c.id]||{b:0};
 s.b=g===0?1:g===1?Math.max(1,s.b):Math.min(5,s.b+1);
 const d=new Date();d.setDate(d.getDate()+(g===0?0:BOX[s.b]));s.due=today(d);S[c.id]=s;LS.set('flash-srs',S);
 if(g===0){FS.ko++;FS.q.push(c)}else FS.ok++;
 FS.i++;showCard()}
addEventListener('keydown',e=>{if(!FS||!$('fc')||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;
 if(e.key===' '&&e.target===document.body){e.preventDefault();$('fc').click()}
 if(['1','2','3'].includes(e.key)&&!$('fbtns').hidden)grade(+e.key-1)});

/* ---------- Fractions et polynômes pour le générateur ---------- */
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
class Q{constructor(n,d=1){if(d<0){n=-n;d=-d}const g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(o){o=q(o);return new Q(this.n*o.d+o.n*this.d,this.d*o.d)}sub(o){o=q(o);return this.add(o.neg())}
 mul(o){o=q(o);return new Q(this.n*o.n,this.d*o.d)}div(o){o=q(o);return new Q(this.n*o.d,this.d*o.n)}
 neg(){return new Q(-this.n,this.d)}z(){return this.n===0}one(){return this.n===this.d}
 tex(){if(this.d===1)return String(this.n);return(this.n<0?'-':'')+`\\frac{${Math.abs(this.n)}}{${this.d}}`}
 str(){return this.d===1?String(this.n):this.n+'/'+this.d}}
const q=v=>v instanceof Q?v:new Q(v);
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=A=>A[Math.floor(Math.random()*A.length)];
const nz=(a,b)=>{let v;do v=R(a,b);while(!v);return v};
// terme c·m (m = monôme en TeX) avec signe ; first : premier terme
const term=(c,m,first)=>{c=q(c);if(c.z())return'';const neg=c.n<0,a=neg?c.neg():c;
 const coef=m?(a.one()?'':a.tex()):a.tex();return(first?(neg?'-':''):(neg?' - ':' + '))+coef+m};
const sumT=L=>{let s='',f=true;for(const [c,m] of L){const t=term(c,m,f);if(t){s+=t;f=false}}return s||'0'};
const xp=k=>k===0?'':k===1?'x':`x^{${k}}`;
const polyT=c=>sumT(c.map((v,k)=>[v,xp(k)]));
const pmul=(a,b,n)=>{const r=Array.from({length:n+1},()=>q(0));for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++)r[i+j]=r[i+j].add(q(a[i]||0).mul(q(b[j]||0)));return r};
const fact=n=>n<2?1:n*fact(n-1);
const cpow=(a,k)=>{let r=q(1);for(let i=0;i<k;i++)r=r.mul(a);return r};
const ex=(r,v='x')=>r===0?'1':`e^{${r===1?'':r===-1?'-':r}${v}}`;
const pw=(b)=>b<0?`(${b})`:String(b);
const expT=(r)=>r===0?'':r===1?'e^{x}':r===-1?'e^{-x}':`e^{${r}x}`;

/* DL usuels à l'ordre 3 : [nom TeX, coefficients, DL TeX générique] */
const DL3={
 exp:a=>({f:`e^{${a===1?'':a===-1?'-':a}x}`,c:[0,1,2,3].map(k=>cpow(q(a),k).div(fact(k)))}),
 cos:a=>({f:`\\cos(${a===1?'':a===-1?'-':a}x)`,c:[q(1),q(0),q(-a*a).div(2),q(0)]}),
 sin:a=>({f:`\\sin(${a===1?'':a===-1?'-':a}x)`,c:[q(0),q(a),q(0),q(-a*a*a).div(6)]}),
 ln:a=>({f:`\\ln(1${a<0?'-':'+'}${Math.abs(a)===1?'':Math.abs(a)}x)`,c:[q(0),q(a),q(-a*a).div(2),q(a*a*a).div(3)]}),
 geo:a=>({f:`\\frac{1}{1${a<0?'+':'-'}${Math.abs(a)===1?'':Math.abs(a)}x}`,c:[0,1,2,3].map(k=>cpow(q(a),k))}),
 sqrt:a=>({f:`\\sqrt{1${a<0?'-':'+'}${Math.abs(a)===1?'':Math.abs(a)}x}`,c:[q(1),q(a).div(2),q(-a*a).div(8),q(a*a*a).div(16)]}),
};
const GEN=[
{id:'lim',t:'Limite par développement limité',f(){
 const a=nz(-3,3),k=pick(['exp','ln','cos','sin','pow','tan']);
 const A=a===1?'':a===-1?'-':String(a),aa=pw(a);let e,c,r;
 if(k==='exp'){e=`\\lim_{x\\to0}\\frac{e^{${A}x}-1${a<0?'+':'-'}${Math.abs(a)===1?'':Math.abs(a)}x}{x^2}`;r=q(a*a).div(2);c=`\\(e^{u}=1+u+\\frac{u^2}2+o(u^2)\\) avec \\(u=${A}x\\) : le numérateur vaut \\(\\frac{${aa}^2}{2}x^2+o(x^2)\\).`}
 else if(k==='ln'){e=`\\lim_{x\\to0}\\frac{\\ln(1${a<0?'-':'+'}${Math.abs(a)===1?'':Math.abs(a)}x)${a<0?'+':'-'}${Math.abs(a)===1?'':Math.abs(a)}x}{x^2}`;r=q(-a*a).div(2);c=`\\(\\ln(1+u)=u-\\frac{u^2}2+o(u^2)\\) avec \\(u=${A}x\\) : le numérateur vaut \\(-\\frac{${aa}^2}{2}x^2+o(x^2)\\).`}
 else if(k==='cos'){e=`\\lim_{x\\to0}\\frac{1-\\cos(${A}x)}{x^2}`;r=q(a*a).div(2);c=`\\(\\cos u=1-\\frac{u^2}2+o(u^2)\\) : \\(1-\\cos(${A}x)=\\frac{${aa}^2x^2}{2}+o(x^2)\\).`}
 else if(k==='sin'){e=`\\lim_{x\\to0}\\frac{\\sin(${A}x)${a<0?'+':'-'}${Math.abs(a)===1?'':Math.abs(a)}x}{x^3}`;r=q(-a*a*a).div(6);c=`\\(\\sin u=u-\\frac{u^3}6+o(u^3)\\) : le numérateur vaut \\(-\\frac{${aa}^3}{6}x^3+o(x^3)\\).`}
 else if(k==='tan'){e=`\\lim_{x\\to0}\\frac{\\tan(${A}x)-\\sin(${A}x)}{x^3}`;r=q(a*a*a).div(2);c=`\\(\\tan u=u+\\frac{u^3}3+o(u^3)\\) et \\(\\sin u=u-\\frac{u^3}6+o(u^3)\\), donc \\(\\tan u-\\sin u=\\frac{u^3}2+o(u^3)\\) avec \\(u=${A}x\\) : \\(\\frac{${aa}^3}{2}x^3+o(x^3)\\).`}
 else{const al=pick([-2,-1,3,4,5]);e=`\\lim_{x\\to0}\\frac{(1+x)^{${al}}-1${al<0?'+':'-'}${Math.abs(al)}x}{x^2}`;r=q(al*(al-1)).div(2);c=`\\((1+x)^\\alpha=1+\\alpha x+\\frac{\\alpha(\\alpha-1)}2x^2+o(x^2)\\) avec \\(\\alpha=${al}\\) : le numérateur vaut \\(\\frac{${al}\\times(${al-1})}{2}x^2+o(x^2)\\).`}
 return{e:`Calculer \\(\\displaystyle ${e}\\).`,c:`<p>${c}</p><p>On divise et on fait tendre \\(x\\) vers 0 : la limite vaut \\(${r.tex()}\\).</p>`,r:r.str()}}},
{id:'dl',t:'Développement limité d\'un produit',f(){
 const ks=Object.keys(DL3);let k1=pick(ks),k2;do k2=pick(ks);while(k2===k1);
 const a=nz(-2,2),b=nz(-2,2),A=DL3[k1](a),B=DL3[k2](b),C=pmul(A.c,B.c,3);
 return{e:`Donner le développement limité à l'ordre 3 en 0 de \\(f(x)=${A.f}\\,${B.f}\\).`,
  c:`<p>DL usuels : \\(${A.f}=${polyT(A.c)}+o(x^3)\\) et \\(${B.f}=${polyT(B.c)}+o(x^3)\\).</p><p>On multiplie en ne gardant que les termes de degré au plus 3 :</p><p>\\[f(x)=${polyT(C)}+o(x^3).\\]</p>`,r:C.map(v=>v.str()).join(';')}}},
{id:'ipp',t:'Intégrale par parties',f(){
 const t=pick(['xexp','xln','xsin']);
 if(t==='xexp'){const k=pick([-3,-2,-1,1,2,3]);const K=k===1?'':k===-1?'-':k;
  const num=k>1?`${k-1===1?'':k-1}e^{${k}}+1`:`1-${1-k}e^{${k}}`;const res=k===1?'1':k===-1?num:`\\frac{${num}}{${k*k}}`;
  return{e:`Calculer \\(\\displaystyle\\int_0^1xe^{${K}x}\\,dx\\).`,c:`<p>Intégration par parties avec \\(u=x\\), \\(v'=e^{${K}x}\\), \\(v=\\frac{e^{${K}x}}{${k}}\\) :</p><p>\\[\\int_0^1xe^{${K}x}dx=\\left[\\frac{xe^{${K}x}}{${k}}\\right]_0^1-\\frac1{${k}}\\int_0^1e^{${K}x}dx=\\frac{e^{${k}}}{${k}}-\\frac{e^{${k}}-1}{${k*k}}=${res}.\\]</p>`}}
 if(t==='xln'){const n=R(1,6);return{e:`Calculer \\(\\displaystyle\\int_0^1x^{${n}}\\ln x\\,dx\\).`,c:`<p>Sur \\([\\varepsilon,1]\\), IPP avec \\(u=\\ln x\\), \\(v'=x^{${n}}\\) : \\(\\left[\\frac{x^{${n+1}}}{${n+1}}\\ln x\\right]_\\varepsilon^1-\\int_\\varepsilon^1\\frac{x^{${n}}}{${n+1}}dx\\).</p><p>Le crochet tend vers 0 (croissances comparées) et l'intégrale vaut \\(\\frac{1-\\varepsilon^{${n+1}}}{${(n+1)*(n+1)}}\\). Résultat : \\(-\\frac1{${(n+1)*(n+1)}}\\).</p>`,r:'-1/'+(n+1)*(n+1)}}
 const k=R(1,5);const s=k%2?'':'-';return{e:`Calculer \\(\\displaystyle\\int_0^\\pi x\\sin(${k===1?'':k}x)\\,dx\\).`,c:`<p>IPP avec \\(u=x\\), \\(v=-\\frac{\\cos(${k}x)}{${k}}\\) : \\(\\left[-\\frac{x\\cos(${k}x)}{${k}}\\right]_0^\\pi+\\frac1{${k}}\\int_0^\\pi\\cos(${k}x)dx\\).</p><p>La seconde intégrale est nulle et \\(\\cos(${k}\\pi)=${k%2?-1:1}\\). Résultat : \\(${s}\\frac{\\pi}{${k}}\\).</p>`}}},
{id:'frac',t:'Intégrale d\'une fraction rationnelle',f(){
 const p=R(1,4),qq=R(p+1,6);const num=qq*(1+p),den=p*(1+qq),g=gcd(num,den);const d=qq-p;
 return{e:`Calculer \\(\\displaystyle\\int_0^1\\frac{dx}{(x+${p})(x+${qq})}\\).`,c:`<p>Décomposition en éléments simples : \\(\\frac1{(x+${p})(x+${qq})}=\\frac1{${d}}\\left(\\frac1{x+${p}}-\\frac1{x+${qq}}\\right)\\).</p><p>Donc l'intégrale vaut \\(\\frac1{${d}}\\left[\\ln\\frac{x+${p}}{x+${qq}}\\right]_0^1=\\frac1{${d}}\\left(\\ln\\frac{${1+p}}{${1+qq}}-\\ln\\frac{${p}}{${qq}}\\right)=${d===1?'':'\\frac1{'+d+'}'}\\ln\\frac{${num/g}}{${den/g}}\\).</p>`}}},
{id:'diag',t:'Diagonaliser une matrice 2×2',f(){
 let p,qq;do{p=R(-2,2);qq=R(-2,2)}while(!p&&!qq);const L=[-3,-2,-1,1,2,3,4,5];const l1=pick(L);let l2;do l2=pick(L);while(l2===l1);
 const P=[[1,p],[qq,1+p*qq]],Pi=[[1+p*qq,-p],[-qq,1]];
 const A=[[l1*P[0][0]*Pi[0][0]+l2*P[0][1]*Pi[1][0],l1*P[0][0]*Pi[0][1]+l2*P[0][1]*Pi[1][1]],[l1*P[1][0]*Pi[0][0]+l2*P[1][1]*Pi[1][0],l1*P[1][0]*Pi[0][1]+l2*P[1][1]*Pi[1][1]]];
 const M=m=>`\\begin{pmatrix}${m[0][0]}&${m[0][1]}\\\\${m[1][0]}&${m[1][1]}\\end{pmatrix}`;
 const ln=l=>`${pw(l)}^n`,c=(a,b)=>sumT([[a,ln(l1)],[b,ln(l2)]]);
 const pq=p*qq;const An=[[c(1+pq,-pq),c(-p,p)],[c(qq*(1+pq),-qq*(1+pq)),c(-pq,1+pq)]];
 return{e:`Soit \\(A=${M(A)}\\). Montrer que \\(A\\) est diagonalisable, donner \\(P\\) inversible et \\(D\\) diagonale telles que \\(A=PDP^{-1}\\), puis calculer \\(A^n\\).`,
 c:`<p>\\(\\chi_A=X^2-${pw(l1+l2)}X+${pw(l1*l2)}=(X-${pw(l1)})(X-${pw(l2)})\\) (trace \\(${l1+l2}\\), déterminant \\(${l1*l2}\\)). Deux valeurs propres distinctes en dimension 2 : \\(A\\) est diagonalisable.</p>
 <p>\\(E_{${l1}}\\) est dirigé par \\(\\begin{pmatrix}1\\\\${qq}\\end{pmatrix}\\) et \\(E_{${l2}}\\) par \\(\\begin{pmatrix}${p}\\\\${1+p*qq}\\end{pmatrix}\\) (vérifier \\(AX=\\lambda X\\)).</p>
 <p>\\(P=${M(P)}\\), \\(\\det P=1\\), \\(P^{-1}=${M(Pi)}\\), \\(D=\\operatorname{diag}(${l1},${l2})\\).</p>
 <p>\\[A^n=PD^nP^{-1}=\\begin{pmatrix}${An[0][0]}&${An[0][1]}\\\\${An[1][0]}&${An[1][1]}\\end{pmatrix}.\\]</p>`}}},
{id:'rec',t:'Suite récurrente linéaire d\'ordre 2',f(){
 const L=[-3,-2,-1,1,2,3,4];const r1=pick(L);let r2;do r2=pick(L);while(r2===r1);const u0=R(-3,4),u1=R(-3,5);
 const be=q(u1-r1*u0).div(r2-r1),al=q(u0).sub(be);
 return{e:`On définit \\(u_0=${u0}\\), \\(u_1=${u1}\\) et \\(u_{n+2}=${sumT([[r1+r2,'u_{n+1}'],[-r1*r2,'u_n']])}\\). Exprimer \\(u_n\\) en fonction de \\(n\\).`,
 c:`<p>Équation caractéristique \\(r^2=${sumT([[r1+r2,'r'],[-r1*r2,'']])}\\), soit \\((r-${pw(r1)})(r-${pw(r2)})=0\\). Donc \\(u_n=\\alpha${pw(r1)}^n+\\beta${pw(r2)}^n\\).</p>
 <p>\\(\\alpha+\\beta=${u0}\\) et \\(${sumT([[r1,'\\alpha'],[r2,'\\beta']])}=${u1}\\) donnent \\(\\beta=${be.tex()}\\), \\(\\alpha=${al.tex()}\\).</p><p>\\[u_n=${sumT([[al,pw(r1)+'^n'],[be,pw(r2)+'^n']])}.\\]</p>`}}},
{id:'edo',t:'Équation différentielle d\'ordre 2',f(){
 const r1=R(-3,3);let r2;do r2=R(-3,3);while(r2===r1);const a=-(r1+r2),b=r1*r2;const c=R(1,4);const m=Math.random()<.35?pick([r1,r2]):R(-2,3);
 const res=m===r1||m===r2;const o=m===r1?r2:r1;
 const A=res?q(c).div(2*m+a):q(c).div(m*m+a*m+b);
 const lhs=`y''${a?term(a,"y'",false):''}${b?term(b,'y',false):''}`;
 const em=expT(m)||'1';
 return{e:`Résoudre sur \\(\\mathbb R\\) : \\(${lhs}=${c===1?'':c}${em}\\).`,
 c:`<p>Équation caractéristique \\(r^2${term(a,'r',false)}${term(b,'',false)}=0\\), racines \\(${r1}\\) et \\(${r2}\\). Solutions homogènes : \\(\\lambda ${expT(r1)||''}+\\mu ${expT(r2)||''}\\)${(!r1||!r2)?' (une racine nulle donne une constante)':''}.</p>
 <p>${res?`\\(${m}\\) est racine simple : on cherche \\(y_p=Ax${expT(m)}\\). En reportant, \\(A(2m+a)=c\\) avec \\(m=${m}\\), \\(a=${a}\\) : \\(A=${A.tex()}\\).`:`\\(${m}\\) n'est pas racine : on cherche \\(y_p=A${em==='1'?'':em}\\), et \\(A(m^2+am+b)=c\\) donne \\(A=${A.tex()}\\).`}</p>
 <p>\\[y(x)=${sumT([[A,(res?'x':'')+(expT(m)||'')]])}+\\lambda ${expT(r1)||''}+\\mu ${expT(r2)||''},\\quad\\lambda,\\mu\\in\\mathbb R.\\]</p>`}}},
{id:'cplx',t:'Racines carrées d\'un complexe',f(){
 const a=nz(-5,5),b=nz(-5,5),re=a*a-b*b,im=2*a*b;
 return{e:`Déterminer les racines carrées de \\(z=${sumT([[re,''],[im,'i']])}\\) sous forme algébrique.`,
 c:`<p>On cherche \\(w=x+iy\\) avec \\(w^2=z\\) : \\(x^2-y^2=${re}\\), \\(2xy=${im}\\), et en module \\(x^2+y^2=|z|=${a*a+b*b}\\).</p><p>D'où \\(x^2=${a*a}\\), \\(y^2=${b*b}\\), et \\(xy\\) est du signe de \\(${im}\\).</p><p>Les racines sont \\(\\pm(${sumT([[a,''],[b,'i']])})\\).</p>`}}},
{id:'serie',t:'Somme d\'une série',f(){
 const k=R(2,6),t=pick([1,2]);const v=t===1?q(k).div((k-1)*(k-1)):q(k*(k+1)).div((k-1)**3);
 return{e:`Justifier la convergence et calculer \\(\\displaystyle\\sum_{n=0}^{+\\infty}\\frac{n${t===2?'^2':''}}{${k}^n}\\).`,
 c:`<p>Convergence par d'Alembert (rapport \\(\\to\\frac1{${k}}\\lt 1\\)). Pour \\(|x|\\lt 1\\), en dérivant \\(\\sum x^n=\\frac1{1-x}\\) : \\(\\sum nx^n=\\frac x{(1-x)^2}\\)${t===2?' et, en dérivant à nouveau puis multipliant par \\(x\\), \\(\\sum n^2x^n=\\frac{x(1+x)}{(1-x)^3}\\)':''}.</p><p>Avec \\(x=\\frac1{${k}}\\) : la somme vaut \\(${v.tex()}\\).</p>`,r:v.str()}}},
{id:'det',t:'Déterminant 3×3',f(){
 const M=[0,1,2].map(()=>[0,1,2].map(()=>R(-3,3)));const [a,b,c]=M[0],[d,e,f]=M[1],[g,h,i]=M[2];
 const D=a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);
 return{e:`Calculer \\(\\det\\begin{pmatrix}${M.map(r=>r.join('&')).join('\\\\')}\\end{pmatrix}\\). La matrice est-elle inversible ?`,
 c:`<p>Développement par rapport à la première ligne :</p><p>\\[${a}\\cdot(${e*i-f*h})-(${b})\\cdot(${d*i-f*g})+(${c})\\cdot(${d*h-e*g})=${D}.\\]</p><p>${D?'Le déterminant est non nul : la matrice est inversible.':'Le déterminant est nul : la matrice n\'est pas inversible.'}</p>`,r:String(D)}}},
{id:'proba',t:'Tirages sans remise',f(){
 const a=R(3,7),b=R(3,7),n=3,k=R(0,3);const C=(N,K)=>K<0||K>N?0:fact(N)/(fact(K)*fact(N-K));
 const pr=q(C(a,k)*C(b,n-k)).div(C(a+b,n)),E=q(n*a).div(a+b);
 return{e:`Une urne contient ${a} boules blanches et ${b} noires. On tire simultanément 3 boules. Probabilité d'obtenir exactement ${k} blanche${k>1?'s':''} ? Nombre moyen de blanches ?`,
 c:`<p>Tirages équiprobables de \\(\\binom{${a+b}}{3}=${C(a+b,3)}\\) parties. Favorables : \\(\\binom{${a}}{${k}}\\binom{${b}}{${3-k}}=${C(a,k)*C(b,3-k)}\\).</p><p>Probabilité \\(${pr.tex()}\\).</p><p>Avec \\(X=\\sum_{j=1}^3\\mathbf 1_{\\text{boule }j\\text{ blanche}}\\) (en numérotant les tirages), chaque indicatrice a pour espérance \\(\\frac{${a}}{${a+b}}\\) : \\(E(X)=${E.tex()}\\).</p>`,r:pr.str()}}},
];
P.GEN=GEN;
let GCUR=null;
function generateur(){const st=LS.get('gen-stats',{});const ok=Object.values(st).reduce((a,s)=>a+(s.ok||0),0);
 X.view.innerHTML=hero(crumbOf('generateur')+' · Exercices aléatoires','Exercices aléatoires',`Des calculs générés à l'infini, avec une correction détaillée qui s'adapte aux valeurs tirées : limites et DL, intégrales, diagonalisation, suites, équations différentielles, complexes, séries, probabilités. Idéal pour automatiser les techniques avant un DS.`,[[GEN.length,'types d\'exercices'],[ok,'réussis par toi']])+
 `<section class="band"><div class="wrap">${subnav('generateur')}
 <div class="gtypes" role="group" aria-label="Type d'exercice">${GEN.map((g,i)=>`<button type="button" data-g="${i}" aria-pressed="false">${g.t}</button>`).join('')}<button type="button" data-g="-1" aria-pressed="true">Au hasard</button></div>
 <div class="panel gen" id="gen" data-rise></div>
 <div class="gstat" id="gstat"></div></div></section>`;
 let sel=-1;const bs=X.view.querySelectorAll('.gtypes button');
 bs.forEach(b=>b.onclick=()=>{sel=+b.dataset.g;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));gNew(sel)});
 gNew(sel);gStats()}
function gNew(sel){const gi=sel<0?Math.floor(Math.random()*GEN.length):sel,g=GEN[gi],x=g.f();GCUR={g,x};
 $('gen').innerHTML=`<div class="ghead"><span class="chip">${g.t}</span><button type="button" class="btn ghost" id="gnext">Nouvel exercice ↻</button></div>
 <div class="genq">${x.e}</div>
 <details class="cor" id="gcor"><summary>Correction détaillée</summary><div>${x.c}</div></details>
 <div class="gself" id="gself" hidden><span>As-tu trouvé le bon résultat ?</span><button class="btn ghost" data-r="0">Non, je retravaille</button><button class="btn pri" data-r="1">Oui, réussi</button></div>`;
 $('gnext').onclick=()=>gNew(sel);
 $('gcor').ontoggle=()=>{if($('gcor').open)$('gself').hidden=false};
 $('gself').querySelectorAll('button').forEach(b=>b.onclick=()=>{const st=LS.get('gen-stats',{});const s=st[g.id]||{ok:0,n:0};s.n++;if(b.dataset.r==='1')s.ok++;st[g.id]=s;LS.set('gen-stats',st);gStats();gNew(sel)});
 tset($('gen'))}
function gStats(){const st=LS.get('gen-stats',{});const L=GEN.filter(g=>st[g.id]);
 $('gstat').innerHTML=L.length?`<h3 style="margin-top:26px">Tes statistiques</h3><div class="dash">${L.map(g=>{const s=st[g.id];return `<div class="panel"><b>${g.t}</b><p class="note">${s.ok} réussi${s.ok>1?'s':''} sur ${s.n}</p><div class="meter"><i style="width:${Math.round(100*s.ok/s.n)}%"></i></div></div>`}).join('')}</div>`:'<p class="note">Clique sur « Oui, réussi » après chaque exercice pour suivre tes statistiques et débloquer des badges.</p>'}

/* ---------- Plan de révision ---------- */
function planChapters(fil){const pr=X.PROG[fil];if(!pr)return[];const L=[];
 pr[1].forEach(([part,items])=>items.forEach(it=>{const id=it[0]==='@'?it.slice(1):null;L.push({k:id||it,t:id&&X.byId[id]?X.byId[id].titre:it,href:id&&X.byId[id]?'#'+id:null,part})}));return L}
function nextExam(){const d=new Date(),y=d.getMonth()>=5?d.getFullYear()+1:d.getFullYear();return y+'-04-13'}
function plan(){const S=LS.get('plan-v1',null);let fil='MP';try{fil=localStorage.getItem('mp-fil')||'MP'}catch(e){}if(S)fil=S.fil;if(!X.PROG[fil])fil='MP';
 X.view.innerHTML=hero(crumbOf('plan')+' · Plan de révision','Plan de révision',`Indique ta filière, la date de tes premiers écrits, le temps dont tu disposes et tes chapitres faibles : le site construit un planning semaine par semaine, avec cours, exercices, colles, DS blancs et flashcards. Tout reste dans ce navigateur.`)+
 `<section class="band"><div class="wrap">${subnav('plan')}<div class="grid2"><div class="panel" data-rise>
 <div class="field"><label for="pfil">Filière</label><select id="pfil">${Object.keys(X.PROG).map(k=>`<option${k===fil?' selected':''}>${k}</option>`).join('')}</select></div>
 <div class="field"><label for="pdate">Date des premiers écrits</label><input type="date" id="pdate" value="${S?S.date:nextExam()}"></div>
 <div class="field"><label for="ph">Heures de maths par semaine, hors cours : <b id="phl">${S?S.h:10}</b> h</label><input type="range" id="ph" min="3" max="30" value="${S?S.h:10}"></div>
 <div class="field"><label>Chapitres faibles (ils reviennent deux fois plus souvent)</label><div class="pweak" id="pweak"></div></div>
 <button class="btn pri" id="pgo">${S?'Mettre à jour le plan':'Générer mon plan'}</button><p class="note" id="pnote"></p></div>
 <div id="pout"></div></div></div></section>`;
 const weak=new Set(S?S.weak:[]);
 const drawWeak=()=>{$('pweak').innerHTML=planChapters($('pfil').value).map(c=>`<label class="chk"><input type="checkbox" value="${esc(c.k)}" ${weak.has(c.k)?'checked':''}> ${esc(c.t)}</label>`).join('')};
 drawWeak();$('pfil').onchange=()=>{weak.clear();drawWeak()};
 $('ph').oninput=()=>$('phl').textContent=$('ph').value;
 $('pgo').onclick=()=>{const w=[...$('pweak').querySelectorAll('input:checked')].map(i=>i.value);
  const st={fil:$('pfil').value,date:$('pdate').value,h:+$('ph').value,weak:w,start:today(),done:(S&&S.fil===$('pfil').value?S.done:{})};
  if(!st.date||dayN(st.date)-dayN(today())<14){$('pnote').textContent='Choisis une date au moins deux semaines après aujourd\'hui.';return}
  LS.set('plan-v1',st);$('pnote').textContent='Plan enregistré dans ce navigateur.';drawPlan(st)};
 if(S)drawPlan(S);else $('pout').innerHTML=`<div class="panel" data-rise><h3>Comment le plan est construit</h3><ul><li>Les semaines jusqu'aux écrits sont réparties en <b>trois phases</b> : reprise du cours, entraînement par exercices de colle et d'oral, puis sujets complets.</li><li>Chaque chapitre passe au moins une fois en reprise et une fois en entraînement ; les chapitres faibles reviennent plus souvent.</li><li>Un DS blanc est placé toutes les trois semaines, et la dernière semaine est allégée.</li><li>Chaque jour : 15 minutes de flashcards.</li></ul></div>`}
function buildPlan(st){const ch=planChapters(st.fil);const w0=dayN(st.start),w1=dayN(st.date);const nW=Math.max(2,Math.floor((w1-w0)/7));
 const weak=new Set(st.weak);const p1=Math.max(1,Math.round(nW*.45)),p3=nW>=6?Math.max(2,Math.round(nW*.2)):1,p2=Math.max(0,nW-p1-p3);
 // file de chapitres : chaque chapitre une fois, les faibles deux fois, dans l'ordre du programme
 const spread=(list,n)=>{const W=Array.from({length:n},()=>[]);list.forEach((c,i)=>W[Math.floor(i*n/list.length)%n].push(c));return W};
 const A=spread(ch.flatMap(c=>weak.has(c.k)?[c,c]:[c]),p1),B=spread(ch.concat(ch.filter(c=>weak.has(c.k))),Math.max(p2,1));
 const weeks=[];const hc=st.h;
 for(let i=0;i<nW;i++){const ds=w0+7*i;const dt=new Date(ds*864e5);const lab=dt.toISOString().slice(0,10);
  let ph,items=[];
  if(i<p1){ph='Reprise du cours';[...new Set(A[i])].forEach(c=>items.push(['cours',c,`Relire le cours, refaire les démonstrations clés et les exercices corrigés${weak.has(c.k)?' (chapitre faible : y passer deux séances)':''}`]))}
  else if(i<p1+p2){ph='Entraînement';[...new Set(B[i-p1]||[])].forEach(c=>items.push(['colle',c,'Exercices de colle et d\'oral, chronométrés, sans regarder la correction avant 20 minutes']))}
  else{ph='Sujets complets'}
  if(i>=p1&&(i-p1)%3===0||i===nW-2&&nW>3)items.push(['ds',null,'DS blanc de 3 à 4 heures en conditions réelles, puis correction détaillée']);
  if(i===nW-1){ph='Dernière ligne droite';items=[['last',null,'Semaine allégée : formulaire, flashcards, fiches méthodes et contre-exemples ; dormir.']]}
  else if(ph==='Sujets complets')items.push(['gen',null,'Annales par thème sur tes chapitres faibles, puis générateur d\'exercices pour les calculs']);
  items.push(['flash',null,'15 minutes de flashcards chaque jour']);
  weeks.push({i,lab,ph,items,h:hc})}
 return weeks}
function drawPlan(st){const W=buildPlan(st);const done=st.done||{};const nDone=Object.values(done).filter(Boolean).length;
 const link=(t,c)=>t==='cours'&&c.href?`<a href="${c.href}">${esc(c.t)}</a>`:t==='colle'?`<a href="#colles">${esc(c.t)}</a>`:c?esc(c.t):'';
 const ico={cours:'∑',colle:'κ',ds:'DS',gen:'✦',flash:'⟲',last:'★'};
 const lnk={ds:'#ds',gen:'#annales',flash:'#flashcards',last:'#formulaire'};
 $('pout').innerHTML=`<div class="panel" data-rise><div class="ghead"><h3 style="margin:0">${W.length} semaines jusqu'au ${fmtD(st.date)}</h3><button class="btn ghost" id="pprint">Imprimer</button></div><p class="note">${st.fil} · ${st.h} h par semaine · ${st.weak.length} chapitre${st.weak.length>1?'s':''} faible${st.weak.length>1?'s':''} · ${nDone} tâche${nDone>1?'s':''} cochée${nDone>1?'s':''}</p>
 <ol class="plan">${W.map(w=>`<li${dayN(w.lab)<=dayN(today())&&dayN(today())<dayN(w.lab)+7?' class="now"':''}><div class="pw"><b>Semaine ${w.i+1}</b><small>du ${fmtD(w.lab)} · ${w.ph}</small></div><ul>${w.items.map(([t,c,txt],j)=>{const key=w.i+':'+j;return `<li><label class="chk"><input type="checkbox" data-k="${key}" ${done[key]?'checked':''}></label><span class="pi">${ico[t]}</span><span>${c?link(t,c)+' · ':''}${lnk[t]?`<a href="${lnk[t]}">${txt}</a>`:txt}</span></li>`}).join('')}</ul></li>`).join('')}</ol></div>`;
 $('pout').querySelectorAll('input[data-k]').forEach(el=>el.onchange=()=>{const s=LS.get('plan-v1',st);s.done=s.done||{};s.done[el.dataset.k]=el.checked;LS.set('plan-v1',s)});
 $('pprint').onclick=()=>window.print();
 X.UI.enter($('pout'))}

/* ---------- Visualisations ---------- */
const VIZ=[
 {id:'fourier',t:'Séries de Fourier',d:'Sommes partielles et phénomène de Gibbs'},
 {id:'champ',t:'Champ de vecteurs de X\' = AX',d:'Nœuds, cols, foyers, centres'},
 {id:'matrice',t:'Une matrice agit sur le plan',d:'Cercle unité, ellipse image, directions propres'},
 {id:'cvu',t:'Convergence de suites de fonctions',d:'Simple ou uniforme ? La norme infinie en direct'},
 {id:'taylor',t:'Polynômes de Taylor',d:'Approximations et rayon de convergence'},
 {id:'cobweb',t:'Suites récurrentes',d:'Le diagramme en toile d\'araignée'},
 {id:'riemann',t:'Sommes de Riemann',d:'Rectangles, trapèzes et vitesse de convergence'},
];
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim()||'#fff';
function setupCv(cv,box){const dpr=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
 const [x0,x1,y0,y1]=box;const X_=x=>(x-x0)/(x1-x0)*w,Y_=y=>h-(y-y0)/(y1-y0)*h;
 g.clearRect(0,0,w,h);g.lineWidth=1;g.strokeStyle='rgba(150,170,255,.14)';g.beginPath();
 const st=(a,b)=>{const r=(b-a)/8,p=Math.pow(10,Math.floor(Math.log10(r))),m=r/p;return(m<1.5?1:m<3.5?2:m<7.5?5:10)*p};
 const sx=st(x0,x1),sy=st(y0,y1);for(let x=Math.ceil(x0/sx)*sx;x<=x1;x+=sx){g.moveTo(X_(x),0);g.lineTo(X_(x),h)}for(let y=Math.ceil(y0/sy)*sy;y<=y1;y+=sy){g.moveTo(0,Y_(y));g.lineTo(w,Y_(y))}g.stroke();
 g.strokeStyle='rgba(200,210,255,.45)';g.beginPath();if(y0<0&&y1>0){g.moveTo(0,Y_(0));g.lineTo(w,Y_(0))}if(x0<0&&x1>0){g.moveTo(X_(0),0);g.lineTo(X_(0),h)}g.stroke();
 g.fillStyle='rgba(200,210,255,.55)';g.font='11px JetBrains Mono, monospace';for(let x=Math.ceil(x0/sx)*sx;x<=x1;x+=sx)if(Math.abs(x)>1e-9)g.fillText(+x.toFixed(4),X_(x)+3,(y0<0&&y1>0?Y_(0):h)-4);
 for(let y=Math.ceil(y0/sy)*sy;y<=y1;y+=sy)if(Math.abs(y)>1e-9)g.fillText(+y.toFixed(4),(x0<0&&x1>0?X_(0):0)+4,Y_(y)-3);
 const curve=(f,col,lw=2.2,a=x0,b=x1,n=700)=>{g.strokeStyle=col;g.lineWidth=lw;g.beginPath();let pen=false;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);if(!isFinite(y)||Math.abs(y)>1e6){pen=false;continue}const Yv=Y_(Math.max(y0-10*(y1-y0),Math.min(y1+10*(y1-y0),y)));pen?g.lineTo(X_(x),Yv):g.moveTo(X_(x),Yv);pen=true}g.stroke()};
 return{g,w,h,X:X_,Y:Y_,curve,inv:(px,py)=>[x0+px/w*(x1-x0),y0+(h-py)/h*(y1-y0)]}}
const ctl=(id,lab,min,max,step,val)=>`<label class="vctl"><span>${lab} <b id="${id}v">${val}</b></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
const sel=(id,lab,opts)=>`<label class="vctl"><span>${lab}</span><select id="${id}">${opts.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></label>`;
const VDRAW={
 fourier(el){el.innerHTML=`<div class="vrow">${sel('fs','Signal',[['sq','Créneau'],['saw','Dents de scie'],['tri','Triangle']])}${ctl('fn','Nombre d\'harmoniques N =',1,60,1,5)}</div><canvas class="vcv"></canvas><p class="vinfo" id="finfo"></p>`;
  const cv=el.querySelector('canvas');const draw=()=>{const N=+$('fn').value,s=$('fs').value;$('fnv').textContent=N;
   const f={sq:x=>Math.sign(Math.sin(x)),saw:x=>{const y=((x+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return y},tri:x=>{const y=((x+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return Math.abs(y)}}[s];
   const S={sq:x=>{let r=0;for(let k=1;k<=N;k+=2)r+=Math.sin(k*x)/k;return 4/Math.PI*r},saw:x=>{let r=0;for(let k=1;k<=N;k++)r+=(k%2?1:-1)*Math.sin(k*x)/k;return 2*r},tri:x=>{let r=0;for(let k=1;k<=N;k+=2)r+=Math.cos(k*x)/(k*k);return Math.PI/2-4/Math.PI*r}}[s];
   const C=setupCv(cv,s==='tri'?[-7,7,-.6,3.8]:s==='saw'?[-7,7,-4.2,4.2]:[-7,7,-1.6,1.6]);C.curve(f,'rgba(255,255,255,.35)',1.5,-7,7,2000);C.curve(S,css('--cyan'),2.4,-7,7,2000);
   let mx=-1e9;for(let i=1;i<4000;i++){const x=Math.PI*i/4000;mx=Math.max(mx,S(x))}
   $('finfo').innerHTML=s==='sq'?`Maximum de \\(S_N\\) sur \\(]0,\\pi[\\) : <b>${mx.toFixed(4)}</b>. Le dépassement au saut ne disparaît pas quand \\(N\\) grandit : il tend vers environ 9 % de la hauteur du saut (environ 1,179) : c'est le <b>phénomène de Gibbs</b>. La convergence est simple, pas uniforme.`:s==='saw'?`\\(x=2\\sum_{k\\ge1}\\frac{(-1)^{k+1}}k\\sin(kx)\\) sur \\(]-\\pi,\\pi[\\). Au point de saut \\(x=\\pi\\), la série vaut 0, la moyenne des limites à gauche et à droite (théorème de Dirichlet).`:`\\(|x|=\\frac\\pi2-\\frac4\\pi\\sum_{k\\text{ impair}}\\frac{\\cos kx}{k^2}\\) : le signal est continu, les coefficients sont en \\(1/k^2\\), la série converge normalement. Peu d'harmoniques suffisent.`;tset($('finfo'))};
  ['fn','fs'].forEach(i=>$(i).oninput=draw);draw();return draw},
 champ(el){el.innerHTML=`<div class="vrow">${ctl('ca','a =',-3,3,.5,0)}${ctl('cb','b =',-3,3,.5,1)}${ctl('cc','c =',-3,3,.5,-1)}${ctl('cd','d =',-3,3,.5,-.5)}</div><p class="vinfo" style="margin-top:0">\\(A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\). Touche le graphique pour lancer une trajectoire depuis ce point.</p><canvas class="vcv" style="cursor:crosshair"></canvas><p class="vinfo" id="cinfo"></p>`;
  const cv=el.querySelector('canvas');let seeds=[[2,0],[-2,0],[0,2],[0,-2],[1.4,1.4],[-1.4,-1.4]];
  const draw=()=>{const [a,b,c,d]=['ca','cb','cc','cd'].map(i=>{$(i+'v').textContent=$(i).value;return +$(i).value});
   const C=setupCv(cv,[-3,3,-3,3]),g=C.g;g.strokeStyle='rgba(125,140,255,.55)';g.lineWidth=1.2;
   for(let i=-12;i<=12;i++)for(let j=-12;j<=12;j++){const x=i/4,y=j/4,u=a*x+b*y,v=c*x+d*y,n=Math.hypot(u,v);if(n<1e-9)continue;const L=.18;const ex=x+L*u/n,ey=y+L*v/n;
    g.beginPath();g.moveTo(C.X(x),C.Y(y));g.lineTo(C.X(ex),C.Y(ey));g.stroke();const ang=Math.atan2(-(ey-y),(ex-x));g.beginPath();g.moveTo(C.X(ex),C.Y(ey));g.lineTo(C.X(ex)-5*Math.cos(ang-.5),C.Y(ey)+5*Math.sin(ang-.5));g.moveTo(C.X(ex),C.Y(ey));g.lineTo(C.X(ex)-5*Math.cos(ang+.5),C.Y(ey)+5*Math.sin(ang+.5));g.stroke()}
   const tr=a+d,dt=a*d-b*c,disc=tr*tr-4*dt;
   if(disc>=0){const ls=[(tr+Math.sqrt(disc))/2,(tr-Math.sqrt(disc))/2];g.setLineDash([6,5]);g.strokeStyle=css('--sun');g.lineWidth=1.6;ls.forEach(l=>{let vx=b,vy=l-a;if(Math.hypot(vx,vy)<1e-9){vx=l-d;vy=c}if(Math.hypot(vx,vy)<1e-9)return;const n=Math.hypot(vx,vy);g.beginPath();g.moveTo(C.X(-5*vx/n),C.Y(-5*vy/n));g.lineTo(C.X(5*vx/n),C.Y(5*vy/n));g.stroke()});g.setLineDash([])}
   const F=(x,y)=>[a*x+b*y,c*x+d*y];
   seeds.forEach(([x0,y0],k)=>{[1,-1].forEach(sg=>{let x=x0,y=y0;g.strokeStyle=sg>0?css('--cyan'):'rgba(54,226,255,.35)';g.lineWidth=2;g.beginPath();g.moveTo(C.X(x),C.Y(y));const h=.01*sg;
    for(let s=0;s<1500;s++){const k1=F(x,y),k2=F(x+h/2*k1[0],y+h/2*k1[1]),k3=F(x+h/2*k2[0],y+h/2*k2[1]),k4=F(x+h*k3[0],y+h*k3[1]);x+=h/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]);y+=h/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1]);if(Math.abs(x)>6||Math.abs(y)>6)break;g.lineTo(C.X(x),C.Y(y))}g.stroke()});
    g.fillStyle=css('--coral');g.beginPath();g.arc(C.X(x0),C.Y(y0),3.5,0,7);g.fill()});
   let ty;if(Math.abs(dt)<1e-9)ty='dégénéré (\\(\\det A=0\\)) : une droite de points d\'équilibre';else if(dt<0)ty='<b>col</b> (\\(\\det A\\lt 0\\)) : instable, deux directions propres réelles de signes opposés';else if(disc>1e-9)ty=`<b>nœud ${tr<0?'stable':'instable'}</b> : deux valeurs propres réelles de même signe`;else if(disc<-1e-9)ty=Math.abs(tr)<1e-9?'<b>centre</b> : valeurs propres imaginaires pures, trajectoires fermées (ellipses)':`<b>foyer ${tr<0?'stable':'instable'}</b> : valeurs propres complexes de partie réelle ${tr<0?'négative':'positive'}, spirales`;else ty=`<b>nœud dégénéré ${tr<0?'stable':'instable'}</b> : valeur propre double`;
   const ev=disc>=0?`\\(\\lambda=${((tr+Math.sqrt(disc))/2).toFixed(2)}\\) et \\(${((tr-Math.sqrt(disc))/2).toFixed(2)}\\)`:`\\(\\lambda=${(tr/2).toFixed(2)}\\pm${(Math.sqrt(-disc)/2).toFixed(2)}i\\)`;
   $('cinfo').innerHTML=`\\(\\operatorname{tr}A=${tr}\\), \\(\\det A=${dt}\\), valeurs propres ${ev}. Équilibre en 0 : ${ty}. Les droites pointillées sont les directions propres réelles.`;tset($('cinfo'))};
  ['ca','cb','cc','cd'].forEach(i=>$(i).oninput=draw);
  cv.onclick=e=>{const r=cv.getBoundingClientRect();const C=setupCv(cv,[-3,3,-3,3]);seeds.push(C.inv(e.clientX-r.left,e.clientY-r.top));if(seeds.length>12)seeds.shift();draw()};draw();return draw},
 matrice(el){el.innerHTML=`<div class="vrow">${ctl('ma','a =',-2,2,.1,1.5)}${ctl('mb','b =',-2,2,.1,.5)}${ctl('mc','c =',-2,2,.1,.5)}${ctl('md','d =',-2,2,.1,1)}${ctl('mt','angle de u (°) =',0,360,1,30)}</div><canvas class="vcv"></canvas><p class="vinfo" id="minfo"></p>`;
  const cv=el.querySelector('canvas');const draw=()=>{const [a,b,c,d,t]=['ma','mb','mc','md','mt'].map(i=>{$(i+'v').textContent=$(i).value;return +$(i).value});
   const C=setupCv(cv,[-3.2,3.2,-3.2,3.2]),g=C.g;const th=t*Math.PI/180;
   g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=1.5;g.beginPath();for(let i=0;i<=200;i++){const s=2*Math.PI*i/200;i?g.lineTo(C.X(Math.cos(s)),C.Y(Math.sin(s))):g.moveTo(C.X(1),C.Y(0))}g.stroke();
   g.strokeStyle=css('--cyan');g.lineWidth=2.4;g.beginPath();for(let i=0;i<=200;i++){const s=2*Math.PI*i/200,x=Math.cos(s),y=Math.sin(s),X2=a*x+b*y,Y2=c*x+d*y;i?g.lineTo(C.X(X2),C.Y(Y2)):g.moveTo(C.X(X2),C.Y(Y2))}g.stroke();
   const tr=a+d,dt=a*d-b*c,disc=tr*tr-4*dt;
   if(disc>=0){g.setLineDash([6,5]);g.strokeStyle=css('--sun');g.lineWidth=1.6;[(tr+Math.sqrt(disc))/2,(tr-Math.sqrt(disc))/2].forEach(l=>{let vx=b,vy=l-a;if(Math.hypot(vx,vy)<1e-9){vx=l-d;vy=c}if(Math.hypot(vx,vy)<1e-9){vx=1;vy=0}const n=Math.hypot(vx,vy);g.beginPath();g.moveTo(C.X(-5*vx/n),C.Y(-5*vy/n));g.lineTo(C.X(5*vx/n),C.Y(5*vy/n));g.stroke()});g.setLineDash([])}
   const arrow=(x,y,col)=>{g.strokeStyle=col;g.fillStyle=col;g.lineWidth=2.6;g.beginPath();g.moveTo(C.X(0),C.Y(0));g.lineTo(C.X(x),C.Y(y));g.stroke();const an=Math.atan2(C.Y(y)-C.Y(0),C.X(x)-C.X(0));g.beginPath();g.moveTo(C.X(x),C.Y(y));g.lineTo(C.X(x)-10*Math.cos(an-.4),C.Y(y)-10*Math.sin(an-.4));g.lineTo(C.X(x)-10*Math.cos(an+.4),C.Y(y)-10*Math.sin(an+.4));g.fill()};
   const ux=Math.cos(th),uy=Math.sin(th);arrow(ux,uy,'#fff');arrow(a*ux+b*uy,c*ux+d*uy,css('--coral'));
   const col=Math.abs(ux*(c*ux+d*uy)-uy*(a*ux+b*uy))<.03;
   $('minfo').innerHTML=`En blanc \\(u\\), en rouge \\(Au\\). Le cercle unité (gris) est envoyé sur l'ellipse cyan, d'aire \\(\\pi|\\det A|=${(Math.PI*Math.abs(dt)).toFixed(2)}\\). ${disc>=0?`Valeurs propres réelles \\(${((tr+Math.sqrt(disc))/2).toFixed(2)}\\) et \\(${((tr-Math.sqrt(disc))/2).toFixed(2)}\\) : sur les droites pointillées, \\(Au\\) est colinéaire à \\(u\\).`:`Valeurs propres complexes \\(${(tr/2).toFixed(2)}\\pm${(Math.sqrt(-disc)/2).toFixed(2)}i\\) : aucune direction n'est conservée, \\(A\\) « tourne ».`} ${col?'<b>Ici \\(u\\) est un vecteur propre !</b>':'Fais tourner \\(u\\) : quand \\(Au\\) et \\(u\\) sont alignés, \\(u\\) est propre.'} ${Math.abs(b-c)<1e-9?'La matrice est symétrique : les directions propres sont orthogonales et ce sont les axes de l\'ellipse (théorème spectral).':''}`;tset($('minfo'))};
  ['ma','mb','mc','md','mt'].forEach(i=>$(i).oninput=draw);draw();return draw},
 cvu(el){el.innerHTML=`<div class="vrow">${sel('us','Suite',[['xn','fₙ(x) = xⁿ sur [0,1]'],['nxe','fₙ(x) = n x e^(−nx) sur [0,4]'],['sin','fₙ(x) = sin(nx)/n sur [0,2π]'],['abs','fₙ(x) = √(x² + 1/n) sur [−1,1]'],['bump','fₙ(x) = n² x e^(−nx) sur [0,2]']])}${ctl('un','n =',1,60,1,3)}</div><canvas class="vcv"></canvas><p class="vinfo" id="uinfo"></p>`;
  const cv=el.querySelector('canvas');const draw=()=>{const n=+$('un').value,s=$('us').value;$('unv').textContent=n;
   const D={xn:[x=>Math.pow(x,n),x=>x<1?0:1,[0,1],[-.1,1.15],'La limite simple vaut 0 sur [0,1[ et 1 en 1 : elle est discontinue, donc la convergence ne peut pas être uniforme (sup = 1 pour tout n). Elle est uniforme sur [0,a] pour a<1.'],
    nxe:[x=>n*x*Math.exp(-n*x),x=>0,[0,4],[-.05,.5],'Le maximum vaut 1/e, atteint en x = 1/n : la bosse se déplace vers 0 sans s\'aplatir. Pas de convergence uniforme sur ℝ₊, mais uniforme sur [a,+∞[ pour a>0.'],
    sin:[x=>Math.sin(n*x)/n,x=>0,[0,2*Math.PI],[-1.1,1.1],'‖fₙ‖∞ = 1/n → 0 : convergence uniforme. Pourtant les dérivées fₙ\'(x) = cos(nx) ne convergent pas : on ne peut pas dériver la limite terme à terme.'],
    abs:[x=>Math.sqrt(x*x+1/n),x=>Math.abs(x),[-1,1],[-.05,1.6],'Convergence uniforme vers |x| (écart maximal 1/√n, en 0) : une limite uniforme de fonctions C¹ peut ne pas être dérivable.'],
    bump:[x=>n*n*x*Math.exp(-n*x),x=>0,[0,2],[-.5,Math.max(1,60/Math.E*1.05)],'fₙ → 0 simplement, mais ∫₀² fₙ → 1 : la limite des intégrales n\'est pas l\'intégrale de la limite. Aucune domination intégrable n\'est possible.']}[s];
   const yr=s==='bump'?[-.3,n/Math.E*1.15+.2]:D[3];const C=setupCv(cv,[D[2][0]-(D[2][1]-D[2][0])*.04,D[2][1]+(D[2][1]-D[2][0])*.04,yr[0],yr[1]]);
   C.curve(D[1],css('--sun'),2,D[2][0],D[2][1]-(s==='xn'?1e-6:0),800);C.curve(D[0],css('--cyan'),2.4,D[2][0],D[2][1],1600);if(s==='xn'){C.g.fillStyle=css('--sun');C.g.beginPath();C.g.arc(C.X(1),C.Y(1),4,0,7);C.g.fill()}
   let sup=0;for(let i=0;i<=4000;i++){const x=D[2][0]+(D[2][1]-D[2][0])*i/4000;if(s==='xn'&&i===4000)continue;sup=Math.max(sup,Math.abs(D[0](x)-D[1](x)))}
   $('uinfo').innerHTML=`En cyan \\(f_n\\), en jaune la limite simple \\(f\\). \\(\\sup|f_n-f|\\approx\\) <b>${sup.toFixed(4)}</b>. ${D[4]}`;tset($('uinfo'))};
  ['un','us'].forEach(i=>$(i).oninput=draw);draw();return draw},
 taylor(el){el.innerHTML=`<div class="vrow">${sel('ts','Fonction',[['exp','eˣ'],['sin','sin x'],['cos','cos x'],['ln','ln(1+x)'],['geo','1/(1−x)'],['atan','arctan x']])}${ctl('tn','Ordre n =',0,25,1,3)}</div><canvas class="vcv"></canvas><p class="vinfo" id="tinfo"></p>`;
  const cv=el.querySelector('canvas');const F={exp:[Math.exp,k=>1/fact(k),[-4,4,-1,8],'Rayon infini : la suite des polynômes converge vers eˣ sur tout ℝ, uniformément sur tout segment.'],
   sin:[Math.sin,k=>k%2?((k-1)/2%2?-1:1)/fact(k):0,[-9,9,-2.5,2.5],'Rayon infini. Chaque nouveau terme agrandit la zone où l\'approximation colle.'],
   cos:[Math.cos,k=>k%2?0:((k/2)%2?-1:1)/fact(k),[-9,9,-2.5,2.5],'Rayon infini, polynômes pairs.'],
   ln:[x=>Math.log(1+x),k=>k?((k%2?1:-1)/k):0,[-1.5,3,-3,2],'Rayon 1 : hors de ]−1,1], les polynômes divergent quand n grandit, alors que la fonction est parfaitement régulière en x = 2.'],
   geo:[x=>1/(1-x),k=>1,[-2,1.5,-4,8],'Rayon 1, imposé par la singularité en x = 1. Pour x ≤ −1, les polynômes oscillent sans converger.'],
   atan:[Math.atan,k=>k%2?(((k-1)/2)%2?-1:1)/k:0,[-2.5,2.5,-2.5,2.5],'Rayon 1, alors que arctan est C^∞ sur ℝ : la limite vient des pôles complexes ±i de 1/(1+x²). La série converge encore en x = ±1 (série de Leibniz pour π/4).']};
  const draw=()=>{const n=+$('tn').value,f=F[$('ts').value];$('tnv').textContent=n;const C=setupCv(cv,f[2]);
   C.curve(f[0],'rgba(255,255,255,.55)',2,f[2][0],f[2][1],1400);C.curve(x=>{let s=0,p=1;for(let k=0;k<=n;k++){s+=f[1](k)*p;p*=x}return s},css('--coral'),2.4,f[2][0],f[2][1],1400);
   $('tinfo').innerHTML=`En blanc la fonction, en rouge son polynôme de Taylor d'ordre ${n} en 0. ${f[3]}`};
  ['tn','ts'].forEach(i=>$(i).oninput=draw);draw();return draw},
 cobweb(el){el.innerHTML=`<div class="vrow">${sel('ws','f',[['cos','cos x'],['sqrt','√(2 + x)'],['log','r x (1 − x) (logistique)'],['inv','1 + 1/x']])}${ctl('wu','u₀ =',-.5,3,.01,.3)}${ctl('wr','r (logistique) =',2.5,4,.01,3.2)}</div><canvas class="vcv"></canvas><p class="vinfo" id="winfo"></p>`;
  const cv=el.querySelector('canvas');const draw=()=>{const s=$('ws').value,r=+$('wr').value;let u=+$('wu').value;$('wuv').textContent=u.toFixed(2);$('wrv').textContent=r.toFixed(2);
   const f={cos:Math.cos,sqrt:x=>Math.sqrt(2+x),log:x=>r*x*(1-x),inv:x=>1+1/x}[s];const box={cos:[-.2,1.6,-.2,1.6],sqrt:[-.5,3,-.5,3],log:[-.05,1.05,-.05,1.05],inv:[.2,3,.2,3]}[s];
   if(s==='log')u=Math.min(Math.max(u,0),1);if(s==='inv'&&u<=0)u=.3;if(s==='sqrt'&&u<-2)u=0;
   const C=setupCv(cv,box),g=C.g;C.curve(x=>x,'rgba(255,255,255,.4)',1.4,box[0],box[1]);C.curve(f,css('--cyan'),2.4,box[0],box[1],900);
   g.strokeStyle=css('--coral');g.lineWidth=1.5;g.beginPath();g.moveTo(C.X(u),C.Y(0));const L=[u];for(let i=0;i<60;i++){const v=f(u);if(!isFinite(v))break;g.lineTo(C.X(u),C.Y(v));g.lineTo(C.X(v),C.Y(v));u=v;L.push(u)}g.stroke();
   const last=L.slice(-6).map(v=>v.toFixed(4)).join(' ; ');
   $('winfo').innerHTML=`Les derniers termes : ${last}. ${s==='cos'?'Unique point fixe ℓ ≈ 0,7391 (nombre de Dottie), attractif car |f\'(ℓ)| = sin ℓ < 1.':s==='sqrt'?'f est croissante : la suite est monotone et converge vers le point fixe 2.':s==='inv'?'f est décroissante : les termes pairs et impairs forment deux suites adjacentes qui convergent vers le nombre d\'or φ ≈ 1,618.':`r = ${r.toFixed(2)} : ${r<3?'convergence vers le point fixe 1 − 1/r.':r<3.449?'le point fixe devient répulsif, la suite oscille entre deux valeurs (cycle d\'ordre 2).':r<3.57?'doublements de période successifs (cycles 4, 8, …).':'régime chaotique pour la plupart des valeurs de r.'}`}`};
  ['ws','wu','wr'].forEach(i=>$(i).oninput=draw);draw();return draw},
 riemann(el){el.innerHTML=`<div class="vrow">${sel('rs','Fonction',[['sq','x² sur [0,1]'],['sin','sin x sur [0,π]'],['exp','eˣ sur [0,1]'],['inv','1/x sur [1,2]']])}${sel('rm','Méthode',[['g','Rectangles à gauche'],['d','Rectangles à droite'],['m','Point milieu'],['t','Trapèzes']])}${ctl('rn','n =',1,60,1,6)}</div><canvas class="vcv"></canvas><p class="vinfo" id="rinfo"></p>`;
  const cv=el.querySelector('canvas');const draw=()=>{const n=+$('rn').value,m=$('rm').value;$('rnv').textContent=n;
   const [f,a,b,I,tx]={sq:[x=>x*x,0,1,1/3,'1/3'],sin:[Math.sin,0,Math.PI,2,'2'],exp:[Math.exp,0,1,Math.E-1,'e − 1'],inv:[x=>1/x,1,2,Math.log(2),'ln 2']}[$('rs').value];
   const top=f===Math.exp?3:f===Math.sin?1.2:1.15;const C=setupCv(cv,[a-(b-a)*.08,b+(b-a)*.08,-.1*top,top]),g=C.g;const h=(b-a)/n;let S=0;
   g.fillStyle='rgba(54,226,255,.18)';g.strokeStyle='rgba(54,226,255,.8)';g.lineWidth=1.2;
   for(let k=0;k<n;k++){const x0=a+k*h,x1=x0+h;if(m==='t'){const y0=f(x0),y1=f(x1);S+=h*(y0+y1)/2;g.beginPath();g.moveTo(C.X(x0),C.Y(0));g.lineTo(C.X(x0),C.Y(y0));g.lineTo(C.X(x1),C.Y(y1));g.lineTo(C.X(x1),C.Y(0));g.closePath();g.fill();g.stroke()}
    else{const y=f(m==='g'?x0:m==='d'?x1:(x0+x1)/2);S+=h*y;g.fillRect(C.X(x0),C.Y(y),C.X(x1)-C.X(x0),C.Y(0)-C.Y(y));g.strokeRect(C.X(x0),C.Y(y),C.X(x1)-C.X(x0),C.Y(0)-C.Y(y))}}
   C.curve(f,css('--coral'),2.4,a,b);const err=Math.abs(S-I);
   $('rinfo').innerHTML=`Somme : <b>${S.toFixed(6)}</b> ; intégrale exacte ${tx} ≈ ${I.toFixed(6)} ; erreur ${err.toExponential(2)}. ${m==='g'||m==='d'?'Pour les rectangles, l\'erreur est en O(1/n) : doubler n divise l\'erreur par 2 environ.':'Pour le point milieu et les trapèzes, l\'erreur est en O(1/n²) si f est C² : doubler n divise l\'erreur par 4 environ.'}`};
  ['rn','rm','rs'].forEach(i=>$(i).oninput=draw);draw();return draw},
};
function visus(){X.view.innerHTML=hero(crumbOf('visus')+' · Visualisations','Visualisations interactives','Bouge les curseurs et regarde les théorèmes du cours prendre forme : séries de Fourier, systèmes différentiels, valeurs propres, convergence uniforme, Taylor, suites récurrentes, sommes de Riemann.',[[VIZ.length,'laboratoires']])+
 `<section class="band"><div class="wrap">${subnav('visus')}<div class="vgrid">${VIZ.map(v=>`<section class="panel viz" id="visus--${v.id}" data-rise><h3>${v.t}</h3><p class="note" style="margin-top:0">${v.d}</p><div class="vbody" data-v="${v.id}"><button class="btn ghost vopen">Ouvrir le laboratoire</button></div></section>`).join('')}</div></div></section>`;
 const open=b=>{const box=b.closest('.vbody'),id=box.dataset.v;const redraw=VDRAW[id](box);box.redraw=redraw;seen('viz',id);tset(box)};
 X.view.querySelectorAll('.vopen').forEach(b=>b.onclick=()=>open(b));
 // ouvre d'emblée le laboratoire ciblé par le lien (ou le premier)
 const h=location.hash.split('--')[1];const first=X.view.querySelector(h?`[data-v="${h}"] .vopen`:'.vopen');if(first)open(first);
 if(P.vr)return;P.vr=1;let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>X.view.querySelectorAll('.vbody').forEach(b=>b.redraw&&b.redraw()),150)})}

/* ---------- Fiches méthodes, contre-exemples, histoire ---------- */
function methodes(){const M=window.METHODES||[],cats=[...new Set(M.map(m=>m.cat))];
 X.view.innerHTML=hero(crumbOf('methodes')+' · Fiches méthodes','Fiches méthodes','Devant une question type, quelle démarche suivre ? Chaque fiche donne les étapes dans l\'ordre, les pièges qui coûtent des points et un exemple corrigé.',[[M.length,'fiches']])+
 `<div class="band"><div class="wrap">${subnav('methodes')}</div><div class="layout" style="margin-top:14px"><aside class="side"><p>Fiches</p>${M.map(m=>`<a href="#methodes--${m.id}" data-to="methodes--${m.id}">${esc(m.t)}</a>`).join('')}</aside><article class="doc">
 ${cats.map(c=>`<h2>${c}</h2>${M.filter(m=>m.cat===c).map(m=>`<section class="meth" id="methodes--${m.id}"><h3>${esc(m.t)}</h3><p class="note" style="margin-top:0">${m.quand}</p>
  <div class="box met"><b class="k">Étapes</b><ol>${m.etapes.map(e=>`<li>${e}</li>`).join('')}</ol></div>
  <div class="box thm"><b class="k">Pièges</b><ul>${m.pieges.map(e=>`<li>${e}</li>`).join('')}</ul></div>
  <div class="ex"><div class="exhead"><h3>Exemple</h3></div><p>${m.ex.e}</p><details class="cor" data-m="${m.id}"><summary>Correction</summary><div>${m.ex.c}</div></details></div></section>`).join('')}`).join('')}
 </article></div></div>`;
 X.view.querySelectorAll('details[data-m]').forEach(d=>d.ontoggle=()=>{if(d.open)seen('meth',d.dataset.m)});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)seen('meth',e.target.id.split('--')[1])}),{threshold:.5});X.view.querySelectorAll('.meth').forEach(s=>io.observe(s));
 X.UI.spy([...X.view.querySelectorAll('.side a')],M.map(m=>$('methodes--'+m.id)))}
function contrex(){const L=window.CONTREX||[],cats=[...new Set(L.map(c=>c.cat))];let cur=LS.get('cx-cat','0');if(cur!=='0'&&!cats.includes(cur))cur='0';
 X.view.innerHTML=hero(crumbOf('contrex')+' · Contre-exemples','Contre-exemples classiques','Chaque carte énonce une affirmation qui <b>semble</b> vraie et qui est fausse. Cherche d\'abord le contre-exemple, puis retourne la carte. Les connaître par cœur évite les pièges les plus fréquents à l\'écrit comme à l\'oral.',[[L.length,'contre-exemples'],[nSeen('cx'),'déjà vus']])+
 `<section class="band"><div class="wrap">${subnav('contrex')}<div class="gtypes" id="cxcat">${[['0','Tout']].concat(cats.map(c=>[c,c])).map(([v,t])=>`<button type="button" data-v="${esc(v)}" aria-pressed="${v===cur}">${t}</button>`).join('')}</div>
 <div class="cxgrid" id="cxg"></div></div></section>`;
 const draw=()=>{$('cxg').innerHTML=L.map((c,i)=>[c,i]).filter(([c])=>cur==='0'||c.cat===cur).map(([c,i])=>`<div class="panel cx" data-rise><span class="chip">${c.cat}</span><p class="cxt"><b>Faux :</b> ${c.t}</p><details data-i="${i}"><summary>Contre-exemple</summary><div><p>${c.c}</p><p class="note"><b>À retenir.</b> ${c.m}</p></div></details></div>`).join('');
  $('cxg').querySelectorAll('details').forEach(d=>d.ontoggle=()=>{if(d.open)seen('cx',d.dataset.i)});X.UI.enter($('cxg'));tset($('cxg'))};
 const bs=$('cxcat').querySelectorAll('button');bs.forEach(b=>b.onclick=()=>{cur=b.dataset.v;LS.set('cx-cat',cur);bs.forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});draw()}
function histoire(){const H=window.HISTOIRE||[];
 X.view.innerHTML=hero(crumbOf('histoire')+' · Histoire des maths','Histoire des maths','Qui se cache derrière Cauchy-Schwarz, la convergence dominée ou les valeurs propres ? Des portraits courts, dans l\'ordre chronologique, avec les théorèmes du programme qui portent leur nom.',[[H.length,'portraits']])+
 `<section class="band"><div class="wrap">${subnav('histoire')}<ol class="tline">${H.map(h=>`<li class="panel bio" id="histoire--${h.id}" data-rise><div class="bhead"><span class="bico">${esc(h.n.split(' ').map(w=>w[0]).filter(c=>/[A-ZÉ]/.test(c)).slice(-2).join(''))}</span><div><h3>${h.n}</h3><small>${h.dates} · ${h.pays}</small></div></div>
  <p>${h.bio}</p><p class="thms">${h.thm.map(t=>`<span class="chip">${t}</span>`).join(' ')}</p><details data-h="${h.id}"><summary>Anecdote</summary><div>${h.anec}</div></details></li>`).join('')}</ol></div></section>`;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)seen('bio',e.target.id.split('--')[1])}),{threshold:.6});X.view.querySelectorAll('.bio').forEach(s=>io.observe(s))}

/* ---------- Annales par thème ---------- */
function annales(){const A=window.ANNALES||[],TH=window.ANNALES_TH||[],BQ=window.ANNALES_BQ||{};const D=LS.get('annales-done',{});
 let th=LS.get('an-th','0'),bq=LS.get('an-bq','0');
 X.view.innerHTML=hero(crumbOf('annales')+' · Annales par thème','Annales par thème','Des exercices dans l\'esprit des épreuves écrites des grandes banques, classés par thème du programme. Les énoncés sont reformulés et adaptés pour le site : ils reprennent les idées qui reviennent d\'année en année, pas le texte des sujets officiels.',[[A.length,'exercices'],[TH.length,'thèmes'],[Object.values(D).filter(Boolean).length,'faits par toi']])+
 `<section class="band"><div class="wrap">${subnav('annales')}
 <div class="field" style="max-width:420px"><label for="anth">Thème</label><select id="anth"><option value="0">Tous les thèmes</option>${TH.map(([k,t])=>`<option value="${k}"${k===th?' selected':''}>${t}</option>`).join('')}</select></div>
 <div class="gtypes" id="anbq">${[['0','Toutes banques']].concat(Object.entries(BQ)).map(([k,t])=>`<button type="button" data-v="${k}" aria-pressed="${k===bq}">${t}</button>`).join('')}</div>
 <div id="anl" class="doc" style="max-width:900px"></div>
 <p class="note">Les sujets officiels complets et leurs rapports de jury sont publiés sur les sites des concours ; ils restent la référence pour s'entraîner en conditions réelles.</p></div></section>`;
 const lv=s=>X.UI.lvl?X.UI.lvl(s):'';
 const draw=()=>{const L=A.map((x,i)=>[x,i]).filter(([x])=>(th==='0'||x.th===th)&&(bq==='0'||x.b===bq));
  $('anl').innerHTML=L.length?TH.filter(([k])=>L.some(([x])=>x.th===k)).map(([k,t])=>`<h2>${t}</h2>`+L.filter(([x])=>x.th===k).map(([x,i])=>`<div class="ex${D[i]?' done':''}" id="annales--${i}"><div class="exhead"><h3>${x.t}</h3><span class="bk bk-${x.b==='x'?'x':x.b==='i'||x.b==='e'?'c':'m'}">${BQ[x.b]}</span>${lv(x.s)}</div><p>${x.e}</p><details><summary>Indice</summary><div>${x.h}</div></details><details class="cor"><summary>Correction</summary><div>${x.c}</div></details><label class="chk"><input type="checkbox" data-i="${i}" ${D[i]?'checked':''}> Exercice fait</label></div>`).join('')).join(''):'<p class="note">Aucun exercice pour ce filtre.</p>';
  $('anl').querySelectorAll('input[data-i]').forEach(el=>el.onchange=()=>{const D2=LS.get('annales-done',{});D2[el.dataset.i]=el.checked;LS.set('annales-done',D2);el.closest('.ex').classList.toggle('done',el.checked)});
  tset($('anl'))};
 $('anth').onchange=()=>{th=$('anth').value;LS.set('an-th',th);draw()};
 const bs=$('anbq').querySelectorAll('button');bs.forEach(b=>b.onclick=()=>{bq=b.dataset.v;LS.set('an-bq',bq);bs.forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});draw()}

/* ---------- Écoles et oraux ---------- */
function ecoles(){const E=window.ECOLES||[];
 X.view.innerHTML=hero(crumbOf('ecoles')+' · Écoles et oraux','Guide des écoles et des oraux','Les grandes banques de concours, les écoles qu\'elles ouvrent, la forme des épreuves de maths, ce que les examinateurs attendent et comment s\'y préparer avec le site.')+
 `<div class="band"><div class="wrap">${subnav('ecoles')}</div><div class="layout" style="margin-top:14px"><aside class="side"><p>Sommaire</p>${E.map(e=>`<a href="#ecoles--${e.id}" data-to="ecoles--${e.id}">${e.nom}</a>`).join('')}<a href="#ecoles--cal" data-to="ecoles--cal">Calendrier</a><a href="#ecoles--oral" data-to="ecoles--oral">Réussir un oral</a><a href="#ecoles--faq" data-to="ecoles--faq">Questions fréquentes</a></aside><article class="doc">
 <p class="note" style="margin-top:0">Les formats changent d'une année à l'autre : les durées, coefficients et listes d'écoles ci-dessous sont indicatifs. La référence est la notice officielle de chaque concours de l'année.</p>
 ${E.map(e=>`<section id="ecoles--${e.id}" class="ecole"><h2>${e.nom}</h2><p class="note" style="margin-top:0">${e.sub} · ${e.fil}</p>
  <p class="thms">${e.ecoles.map(s=>`<span class="chip">${esc(s)}</span>`).join(' ')}</p>
  <div class="grid2e"><div class="box"><b class="k">Écrits de maths</b><p>${e.ecrit}</p></div><div class="box"><b class="k">Oraux de maths</b><p>${e.oral}</p></div></div>
  <div class="box thm"><b class="k">Ce que le jury attend</b><ul>${e.attend.map(x=>`<li>${x}</li>`).join('')}</ul></div>
  <div class="box met"><b class="k">S'y préparer avec le site</b><ul>${e.prep.map(x=>`<li>${x}</li>`).join('')}</ul></div></section>`).join('')}
 <section id="ecoles--cal"><h2>Calendrier type de l'année de concours</h2><ol class="cal">${(window.ECOLES_CAL||[]).map(([d,t])=>`<li><b>${d}</b><span>${t}</span></li>`).join('')}</ol></section>
 <section id="ecoles--oral"><h2>Réussir un oral de maths</h2>${(window.ECOLES_ORAL||[]).map(([t,x])=>`<h3>${t}</h3><p>${x}</p>`).join('')}<p>Pour t'entraîner : la rubrique <a href="#oraux">Oraux</a> détaille le déroulement de chaque banque, avec des exercices corrigés.</p></section>
 <section id="ecoles--faq"><h2>Questions fréquentes</h2>${(window.ECOLES_FAQ||[]).map(([q,a])=>`<details><summary>${q}</summary><div>${a}</div></details>`).join('')}</section>
 </article></div></div>`;
 const T=E.map(e=>$('ecoles--'+e.id)).concat(['cal','oral','faq'].map(k=>$('ecoles--'+k)));X.UI.spy([...X.view.querySelectorAll('.side a')],T)}

/* ---------- Problème de la semaine ---------- */
const SM={db:null,user:null,uid:null,write:false,docs:[],loaded:false,err:'',names:{},unsub:null,timer:null,busy:false};
const hash=s=>{let h=2166136261;for(const c of 'pds|'+s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
const normAns=s=>{s=String(s).trim().replace(/\s/g,'').replace(',','.').replace(/^\+/,'');if(!s)return null;
 let m=s.match(/^(-?\d+)\/(-?\d+)$/);if(m){if(+m[2]===0)return null;return new Q(+m[1],+m[2]).str()}
 m=s.match(/^-?\d+(\.\d+)?$/);if(m){const p=s.split('.');if(!p[1])return new Q(+s).str();const d=10**p[1].length;return new Q(Math.round(+s*d),d).str()}return null};
let HASHED=null;const answers=()=>{if(!HASHED){HASHED=(window.SEMAINE||[]).map(p=>hash(normAns(p.r)));(window.SEMAINE||[]).forEach(p=>delete p.r)}return HASHED};
const W0=()=>dayN(window.SEMAINE_DEBUT||'2026-11-30');
const curWeek=()=>Math.floor((dayN(today())-W0())/7);
const weekStart=k=>new Date((W0()+7*k)*864e5).toISOString().slice(0,10);
const myLocal=()=>LS.get('semaine-v1',{});// {k:{at,h,late,t}}
const ptsOf=(sol,k,rank)=>{const s=sol[k];if(!s||!s.at)return 0;let p=s.late?30:100;if(s.h)p=Math.round(p*.7);p-=Math.min(30,5*(s.t||0));if(!s.late&&rank<3)p+=[30,20,10][rank];return Math.max(10,p)};
function ranking(){const N=(window.SEMAINE||[]).length;const docs=SM.docs.slice();
 const ranks={};for(let k=0;k<N;k++){const L=docs.filter(d=>d.s&&d.s[k]&&d.s[k].at&&!d.s[k].late).sort((a,b)=>a.s[k].at-b.s[k].at);L.forEach((d,i)=>{ranks[d.id+':'+k]=i})}
 return docs.map(d=>{let p=0,n=0;for(let k=0;k<N;k++)if(d.s&&d.s[k]&&d.s[k].at){p+=ptsOf(d.s,k,ranks[d.id+':'+k]??9);n++}return{id:d.id,p,n}}).filter(r=>r.n).sort((a,b)=>b.p-a.p||b.n-a.n)}
function semaine(){const L=window.SEMAINE||[];answers();const cw=curWeek(),k=Math.max(0,Math.min(cw,L.length-1)),ended=cw>=L.length;
 const me=myLocal(),solved=Object.values(me).filter(s=>s.at).length;
 X.view.innerHTML=hero(' · Problème de la semaine','Problème de la semaine',`Un nouveau problème chaque lundi. Trouve la réponse (un entier ou une fraction) avant dimanche soir : 100 points, plus un bonus pour les trois premiers à le résoudre. Un indice coûte 30 % des points, chaque mauvaise réponse 5 points. Les semaines passées restent jouables (30 points) et leurs solutions sont publiées.`,[[Math.min(cw+1,L.length),'problèmes publiés'],[solved,'résolus par toi']])+
 `<section class="band"><div class="wrap"><div class="grid2"><div id="spb"></div><div class="panel" data-rise><h3>Classement</h3><div id="slb"><p class="empty">Chargement du classement…</p></div><p class="note" id="snote"></p></div></div>
 <h2 style="margin-top:34px">Les semaines précédentes</h2><div id="sarch" class="doc" style="max-width:900px"></div></div></section>`;
 drawProblem(k,!ended);drawArchive(Math.min(cw,L.length));connectSem()}
function probCard(k,live){const p=window.SEMAINE[k],me=myLocal()[k]||{},end=new Date((W0()+7*k+7)*864e5);
 const left=Math.max(0,end-Date.now()),dd=Math.floor(left/864e5),hh=Math.floor(left%864e5/36e5);
 return `<div class="panel sprob${me.at?' ok':''}" data-k="${k}" ${live?'data-rise':''}><div class="ghead"><span class="chip">Semaine ${k+1} · du ${fmtD(weekStart(k))}</span><span class="chip">${p.th}</span>${live?`<span class="chip">${left?`encore ${dd} j ${hh} h`:'dernières minutes'}</span>`:''}</div>
 <h3>${p.t}</h3><div class="genq">${p.e}</div>
 ${me.at?`<p class="note ok">Résolu ${me.late?'après la semaine':'pendant la semaine'}${me.h?', avec indice':''}${me.t?`, après ${me.t} essai${me.t>1?'s':''} faux`:''}. Bravo !</p>`:
 `<div class="sans"><input type="text" inputmode="decimal" placeholder="Ta réponse, ex. 42 ou 3/7" aria-label="Ta réponse" class="sin"><button class="btn pri sgo">Valider</button></div><p class="note smsg"></p>`}
 <details class="shint" ${me.h?'open':''}><summary>Indice${me.at||me.h?'':' (−30 %)'}</summary><div>${p.h}</div></details>
 ${!live||me.at?`<details class="cor"><summary>Solution</summary><div>${p.c}</div></details>`:''}</div>`}
function bindProb(el,k,live){const box=el.querySelector('.sprob');if(!box)return;
 const hint=box.querySelector('.shint');hint.ontoggle=()=>{if(hint.open){const S=myLocal();S[k]=S[k]||{};if(!S[k].at&&!S[k].h){S[k].h=1;LS.set('semaine-v1',S);pushSem()}}};
 const go=box.querySelector('.sgo');if(!go)return;const inp=box.querySelector('.sin'),msg=box.querySelector('.smsg');
 const check=()=>{const v=normAns(inp.value);if(v==null){msg.textContent='Écris un entier, un décimal ou une fraction comme 3/7.';msg.className='note smsg';return}
  const S=myLocal();S[k]=S[k]||{};
  if(hash(v)===answers()[k]){S[k].at=Date.now();S[k].late=curWeek()>k?1:0;LS.set('semaine-v1',S);pushSem();
   el.innerHTML=probCard(k,live);bindProb(el,k,live);tset(el);drawLB()}
  else{S[k].t=(S[k].t||0)+1;LS.set('semaine-v1',S);pushSem();const it=/int[ée]gr/i.test((window.SEMAINE[k]||{}).th||'');msg.innerHTML=(it?'<b class="large">T\'es l<span class="aa">aaa</span>rge</b> ':'')+'Ce n\'est pas la bonne réponse. Vérifie ton calcul et réessaie.';msg.className='note smsg err';if(it){msg.classList.remove('nope');void msg.offsetWidth;msg.classList.add('nope')}}};
 go.onclick=check;inp.onkeydown=e=>{if(e.key==='Enter')check()}}
function drawProblem(k,live){const el=$('spb');el.innerHTML=probCard(k,live);bindProb(el,k,live);tset(el)}
function drawArchive(n){const el=$('sarch');const ks=[];for(let k=n-1;k>=0;k--)if(k!==Math.min(curWeek(),(window.SEMAINE||[]).length-1)||curWeek()>=(window.SEMAINE||[]).length)ks.push(k);
 if(!ks.length){el.innerHTML='<p class="note">Le premier problème est en cours : les semaines terminées apparaîtront ici avec leur solution.</p>';return}
 el.innerHTML=ks.map(k=>`<div class="sarc" id="semaine--${k}"></div>`).join('');ks.forEach(k=>{const d=$('semaine--'+k);d.innerHTML=probCard(k,false);bindProb(d,k,false)});tset(el)}
async function connectSem(){drawLB();if(SM.db||SM.err==='nodb'){drawLB();return}
 try{if(!window.claude||!claude.use){SM.err='nodb';drawLB();return}
  const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db){SM.err='nodb';drawLB();return}
  SM.db=db;SM.user=user;if(user){try{SM.uid=await user.id()}catch(e){}}
  SM.timer=setTimeout(()=>{if(!SM.loaded){SM.err='slow';drawLB()}},10000);
  SM.unsub=db.collection('semaine').onSnapshot(s=>{clearTimeout(SM.timer);SM.docs=s.docs.filter(d=>d.exists).map(d=>{const v=d.data()||{};let sol={};try{sol=typeof v.s==='string'?JSON.parse(v.s):(v.s||{})}catch(e){}return{id:d.id,s:sol}});SM.loaded=true;if(SM.err==='slow')SM.err='';mergeRemote();drawLB()},e=>{clearTimeout(SM.timer);SM.err='err';drawLB()});
  const w=user&&user.can?await user.can('data.write'):null;SM.write=!!SM.uid&&w!==false;if(SM.uid&&w===false)SM.err='ro';pushSem();drawLB()}catch(e){SM.err='err';drawLB()}}
function mergeRemote(){if(!SM.uid)return;const mine=SM.docs.find(d=>d.id===SM.uid);if(!mine)return;const S=myLocal();let ch=false;
 for(const [k,v] of Object.entries(mine.s||{})){const l=S[k]||{};if(v.at&&(!l.at||v.at<l.at)){S[k]=Object.assign({},l,v);ch=true}else if(!l.at&&((v.h&&!l.h)||(v.t||0)>(l.t||0))){S[k]=Object.assign({},l,{h:l.h||v.h,t:Math.max(l.t||0,v.t||0)});ch=true}}
 if(ch){LS.set('semaine-v1',S);const el=$('spb');if(el&&!el.querySelector('.sin:focus')){const k=+el.querySelector('.sprob').dataset.k;el.innerHTML=probCard(k,curWeek()<=k);bindProb(el,k,curWeek()<=k);tset(el)}}}
let pushT;function pushSem(){if(!SM.db||!SM.write||!SM.uid)return;clearTimeout(pushT);pushT=setTimeout(async()=>{if(SM.busy){pushSem();return}SM.busy=true;
 try{await SM.db.doc('semaine/'+SM.uid).set({s:JSON.stringify(myLocal()),at:Date.now()})}catch(e){if(e&&/grant|perm|denied|invalid/i.test(String(e.code||e.message||''))){SM.write=false;SM.err='ro';drawLB()}}SM.busy=false},600)}
async function drawLB(){const el=$('slb');if(!el)return;const note=$('snote');
 if(SM.err==='nodb'){const me=myLocal(),N=(window.SEMAINE||[]).length;let p=0,n=0;for(let k=0;k<N;k++)if(me[k]&&me[k].at){p+=ptsOf(me,k,9);n++}
  el.innerHTML=`<ol class="plb"><li class="me"><span class="rk">★</span><span class="nm">Toi</span><span class="sc">${p} pts</span><small>${n} résolu${n>1?'s':''}</small></li></ol>`;
  note.textContent='Le classement entre joueurs n\'existe que sur la version en ligne liée à un compte. Ici, tes réponses et tes points sont enregistrés dans ce navigateur (sans les bonus de rapidité).';return}
 if(!SM.loaded){el.innerHTML=`<p class="empty">${SM.err==='slow'||SM.err==='err'?'Le classement ne répond pas pour l\'instant. Tes réponses sont gardées dans ce navigateur.':'Chargement du classement…'}</p>`;return}
 const R=ranking();if(SM.uid&&SM.user&&SM.user.profiles){const miss=R.map(r=>r.id).filter(id=>!(id in SM.names));if(miss.length){try{const ps=await SM.user.profiles(miss);miss.forEach(id=>SM.names[id]=(ps[id]&&ps[id].name)||'')}catch(e){miss.forEach(id=>SM.names[id]='')}}}
 el.innerHTML=R.length?`<ol class="plb">${R.slice(0,20).map((r,i)=>`<li class="${r.id===SM.uid?'me':''}"><span class="rk">${i+1}</span><span class="nm"></span><span class="sc">${r.p} pts</span><small>${r.n} résolu${r.n>1?'s':''}</small></li>`).join('')}</ol>`:'<p class="empty">Personne n\'a encore résolu de problème. À toi de jouer !</p>';
 el.querySelectorAll('.nm').forEach((n,i)=>n.textContent=(R[i].id===SM.uid?'Toi':SM.names[R[i].id])||'Joueur '+(i+1));
 const myR=R.findIndex(r=>r.id===SM.uid);
 note.textContent=SM.err==='ro'?'Ton accès actuel permet de voir le classement, pas d\'y figurer : tes réponses restent dans ce navigateur.':!SM.uid?'Connecte-toi à claude.ai pour apparaître dans le classement.':myR>=0?`Tu es ${myR+1}${myR?'e':'er'} sur ${R.length}.`:'Résous un problème pour entrer dans le classement.'}

/* ---------- Badges ---------- */
P.counts=()=>{const g=k=>LS.get(k,null);const cnt=o=>Object.values(o||{}).filter(Boolean).length;const deep=o=>Object.values(o||{}).reduce((a,x)=>a+(typeof x==='object'&&x?Object.values(x).filter(Boolean).length:x?1:0),0);
 const hub=k=>{const s=g('hub-'+k);return s?s.d:0};const srs_=g('flash-srs')||{};const gs=g('gen-stats')||{};const sem=g('semaine-v1')||{};
 let chrono=0;try{for(let i=0;i<localStorage.length;i++)if(/^ds-chrono-/.test(localStorage.key(i)))chrono++}catch(e){}
 return{cours:cnt(g('mp-done')),colles:cnt(g('colle-done')),oraux:cnt(g('oral-done')),olymp:hub('olymp'),quant:hub('quant'),riemann:hub('riemann'),
  flash:Object.values(srs_).filter(s=>s.b>=4).length,flashSeen:Object.keys(srs_).length,flashDays:Object.keys(g('flash-days')||{}).length,
  gen:Object.values(gs).reduce((a,s)=>a+(s.ok||0),0),genT:Object.values(gs).filter(s=>s.ok).length,
  sem:Object.values(sem).filter(s=>s&&s.at).length,semOn:Object.values(sem).filter(s=>s&&s.at&&!s.late&&!s.h).length,
  plan:g('plan-v1')?1:0,viz:nSeen('viz'),bio:nSeen('bio'),cx:nSeen('cx'),meth:nSeen('meth'),annales:cnt(g('annales-done')),ds:chrono}};
const BADGES=[
 ['∑','Premier pas','Faire un premier exercice de cours','cours',1],['∑','Régulier','25 exercices de cours','cours',25],['∑','Centurion','100 exercices de cours','cours',100],
 ['κ','Au tableau','10 exercices de colle','colles',10],['κ','Colleur aguerri','50 exercices de colle','colles',50],['◎','Prêt pour l\'oral','5 exercices d\'oral','oraux',5],
 ['DS','Chrono lancé','Composer un DS chronométré','ds',1],['✦','Annaliste','10 exercices d\'annales','annales',10],
 ['⟲','Mémoire','20 flashcards acquises','flash',20],['⟲','Mémoire d\'éléphant','100 flashcards acquises','flash',100],['⟲','Rituel','Réviser ses flashcards 7 jours différents','flashDays',7],
 ['⚄','Calculateur','10 exercices générés réussis','gen',10],['⚄','Machine à calcul','50 exercices générés réussis','gen',50],['⚄','Touche-à-tout','Réussir les 11 types d\'exercices générés','genT',11],
 ['★','Défi relevé','Résoudre un problème de la semaine','sem',1],['★','Fidèle','5 problèmes de la semaine','sem',5],['★','Sans filet','3 problèmes résolus dans la semaine, sans indice','semOn',3],
 ['▦','Stratège','Créer son plan de révision','plan',1],['◐','Curieux','Ouvrir 5 visualisations','viz',5],['✎','Méthodique','Lire 10 fiches méthodes','meth',10],
 ['✗','Démineur','Retourner 20 contre-exemples','cx',20],['⌛','Historien','Lire 10 portraits','bio',10],
 ['Ω','Olympien','10 problèmes d\'olympiades','olymp',10],['σ','Quant','10 problèmes quant','quant',10],['ζ','Riemannien','10 problèmes sur Riemann','riemann',10],
];
P.badgeList=()=>{const C=P.counts();return BADGES.map(([ico,t,d,k,n])=>({ico,t,d,v:C[k]||0,n,ok:(C[k]||0)>=n}))};
function badges(){const B=P.badgeList(),ok=B.filter(b=>b.ok).length;
 X.view.innerHTML=`<section class="hero band"><div class="wrap"><div class="crumb" data-rise><a href="#accueil">Accueil</a> · <a href="#progression">Progression</a> · Badges</div>
 <h1 class="holo" id="h1" style="margin-top:10px" data-rise>Badges</h1><p class="lead" data-rise>Des récompenses pour ton travail sur tout le site : cours, colles, flashcards, exercices générés, problème de la semaine, lectures. Elles sont calculées à partir de ta progression, enregistrée dans ce navigateur.</p>
 <div class="stats" data-rise><div><b data-count="${ok}">0</b><span>badges obtenus</span></div><div><b data-count="${B.length}">0</b><span>badges en tout</span></div></div></div></section>
 <section class="band"><div class="wrap"><div class="bgrid">${B.map(b=>`<div class="pbadge${b.ok?' ok':''}" data-rise><span class="bico">${b.ico}</span><b>${b.t}</b><small>${b.d}</small><div class="meter"><i data-w="${Math.min(100,Math.round(100*b.v/b.n))}"></i></div><small class="bv">${b.ok?'Obtenu':Math.min(b.v,b.n)+' / '+b.n}</small></div>`).join('')}</div>
 <p class="note"><a href="#progression">← Retour à la progression</a></p></div></section>`;
 X.UI.meters(X.view)}
P.badgePanel=()=>{const B=P.badgeList(),ok=B.filter(b=>b.ok);return `<div class="panel" data-rise><div class="dashhead"><div class="dial" style="--p:${Math.round(100*ok.length/B.length)}"><b>${ok.length}</b></div><div><h3>Badges</h3><p>${ok.length} sur ${B.length} obtenus</p><p><a href="#badges">Voir tous les badges →</a></p></div></div>${ok.length?`<p class="thms">${ok.slice(-8).map(b=>`<span class="chip">${b.ico} ${b.t}</span>`).join(' ')}</p>`:''}</div>
 <div class="panel" data-rise><div class="dashhead"><div class="dial" style="--p:${Math.min(100,P.counts().flash)}"><b>⟲</b></div><div><h3>Réviser et comprendre</h3><p>${P.counts().flash} flashcards acquises · ${P.counts().gen} exercices générés réussis · ${P.counts().sem} problème${P.counts().sem>1?'s':''} de la semaine</p><p><a href="#reviser">Réviser →</a> · <a href="#semaine">Problème de la semaine →</a></p></div></div></div>`};
})();
