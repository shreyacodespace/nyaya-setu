const $=s=>document.querySelector(s),el=(t,x,c)=>{const e=document.createElement(t);e.textContent=x||'';if(c)e.className=c;return e};
const route=()=>{let id=location.hash.slice(1)||'home';if(id==='chat'){$('#chatbox').classList.add('open');if(document.querySelector('section.on'))return;id='home'}document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id===id));scrollTo(0,0);dispatchEvent(new Event('resize'))};
onhashchange=route;route();
$('#lang').onchange=e=>document.querySelectorAll('[data-hi]').forEach(n=>{n.dataset.en??=n.textContent;n.textContent=n.dataset[e.target.value]||n.dataset.en});
async function api(body){const r=await fetch('/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({lang:$('#lang').value,...body})}),d=await r.json();if(!r.ok)throw Error(typeof d.detail==='string'?d.detail:'Request was too long or invalid.');return d}
const cite=d=>d.sources.length?'\n\nReference material:\n'+d.sources.map(s=>s.name+' '+s.url).join('\n'):'\n\nNo verified source matched; please confirm with legal aid.';
$('#file').onchange=e=>{const f=e.target.files[0];if(!f)return;$('#preview').src=URL.createObjectURL(f);$('#text').value='';
const x=new XMLHttpRequest,fd=new FormData;fd.append('file',f);x.open('POST','/api/extract');x.upload.onprogress=p=>$('#prog').value=p.loaded/p.total*100;$('#summary').textContent='Reading file…';
x.onload=()=>{let d={};try{d=JSON.parse(x.response)}catch{}if(x.status!==200)return $('#summary').textContent=d.detail||'Upload failed.';$('#text').value=d.text;$('#summary').textContent=d.truncated?'Ready. Only the first 30,000 characters are used.':'Ready to explain.'};x.onerror=()=>$('#summary').textContent='Server unreachable.';x.send(fd)};
let steps=JSON.parse(localStorage.steps||'[]');
function drawSteps(){$('#steps').replaceChildren(...steps.map(s=>{const l=el('label','','step'),c=el('input');c.type='checkbox';c.checked=s.done;c.onchange=()=>{s.done=c.checked;localStorage.steps=JSON.stringify(steps)};l.append(c,' '+s.t);return l}))}drawSteps();
document.querySelectorAll('[data-run]').forEach(b=>b.onclick=async()=>{const mode=b.dataset.run,doc=$('#text').value,concern=mode==='path'?$('#concern').value:'';
const out=$({summary:'#summary',clauses:'#clauseout',path:'#steps'}[mode]);if(!doc&&!concern)return out.textContent='Add a document in Documents, or describe your concern.';
b.disabled=true;out.textContent='Working…';try{const d=await api({mode,document:doc,messages:[{role:'user',content:concern||'Please analyse my document.'}]});
if(mode==='summary')out.textContent=d.answer+cite(d);
else if(mode==='clauses')out.replaceChildren(...d.answer.split(/^##\s*/m).filter(s=>s.trim()).map(s=>{const[h,...r]=s.split('\n'),x=el('details');x.append(el('summary','⚑ '+h),el('div',r.join('\n'),'out'));return x}),el('p',cite(d),'out'));
else{steps=d.answer.split('\n').filter(l=>l.trim()).map(l=>({t:l.replace(/^[-*]\s*/,'')}));localStorage.steps=JSON.stringify(steps);drawSteps();out.append(el('p',cite(d),'out'))}}catch(e){out.textContent=e.message}b.disabled=false});
$('#dl').onclick=()=>{if(!steps.length)return alert('Build a path first.');const a=el('a');a.href=URL.createObjectURL(new Blob([steps.map(s=>(s.done?'[x] ':'[ ] ')+s.t).join('\n')]));a.download='actionpath.txt';a.click()};
let chat=JSON.parse(localStorage.chat||'[]');const log=()=>{$('#log').replaceChildren(...(chat.length?chat:[{role:'assistant',content:'Namaste! Apna legal sawaal poochhiye.'}]).map(m=>el('p',m.content,'msg '+m.role)));$('#log').scrollTop=1e6};log();
$('#send').onclick=async()=>{const q=$('#q').value.trim(),b=$('#send');if(!q)return;b.disabled=true;chat.push({role:'user',content:q});log();
try{const d=await api({messages:chat.slice(-10),document:$('#usedoc').checked?$('#text').value:''});chat.push({role:'assistant',content:d.answer+cite(d)});localStorage.chat=JSON.stringify(chat);$('#q').value='';log()}catch(e){chat.pop();log();$('#log').append('\n\n'+e.message)}b.disabled=false};
$('#close').onclick=()=>{$('#chatbox').classList.remove('open');history.replaceState(null,'','#'+document.querySelector('section.on').id)};
$('#clear').onclick=()=>{chat=[];delete localStorage.chat;log()};
fetch('/api/library').then(r=>r.json()).then(({rights,aid})=>{
const R=()=>$('#rlist').replaceChildren(...rights.filter(k=>k.join(' ').toLowerCase().includes($('#rq').value.toLowerCase())).map(k=>{const d=el('details'),a=el('a',k[4]);a.href=k[5];a.target='_blank';d.append(el('summary',k[0]+': '+k[1]),el('p',k[2]),el('p','Example: '+k[3]),a);return d}));
const A=()=>$('#alist').replaceChildren(...aid.filter(k=>k.join(' ').toLowerCase().includes($('#aq').value.toLowerCase())).map(k=>{const a=el('a',k[0]+': '+k[1]);a.href=k[2];a.target='_blank';return a}));
$('#rq').oninput=R;$('#aq').oninput=A;R();A()});
if(window.THREE){const box=$('#scale'),S=new THREE.Scene,C=new THREE.PerspectiveCamera(45,2,.1,100),G=new THREE.WebGLRenderer({antialias:true,alpha:true});C.position.set(0,1,10);box.append(G.domElement);
const mat=c=>new THREE.MeshStandardMaterial({color:c,metalness:.6,roughness:.35}),mesh=(g,c,p,x=0,y=0)=>{const m=new THREE.Mesh(g,mat(c));m.position.set(x,y,0);p.add(m);return m};
const W=new THREE.Group;S.add(W,new THREE.AmbientLight(0xffffff,.6));const L=new THREE.DirectionalLight(0xffffff,.9);L.position.set(3,5,6);S.add(L);
mesh(new THREE.CylinderGeometry(.12,.2,4,16),0xC4A66B,W);mesh(new THREE.CylinderGeometry(1,1.2,.3,32),0xC4A66B,W,0,-2);
const beam=mesh(new THREE.BoxGeometry(5,.12,.12),0xC4A66B,W,0,2),pans=[-2.5,2.5].map(x=>{const p=new THREE.Group;W.add(p);mesh(new THREE.CylinderGeometry(.9,.6,.15,32),0xC4A66B,p,0,-2);mesh(new THREE.CylinderGeometry(.02,.02,2),0xF6F1E8,p,0,-1);p.userData={x,n:0,papers:[]};return p});
document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{if(b.dataset.w==='0')return pans.forEach(p=>{p.userData.papers.forEach(m=>p.remove(m));p.userData.papers=[];p.userData.n=0});
const p=pans[b.dataset.w==='L'?0:1],u=p.userData;if(u.n>7)return;const m=mesh(new THREE.BoxGeometry(.8,.12,.6),b.dataset.w==='L'?0xF6F1E8:0x963F38,p,0,2);m.userData.y=-1.85+u.n++*.14;u.papers.push(m)});
let a=0,drag=null;box.onpointerdown=e=>drag=e.clientX;onpointerup=()=>drag=null;onpointermove=e=>{if(drag!==null){W.rotation.y+=(e.clientX-drag)/150;drag=e.clientX}};
const size=()=>{const w=box.clientWidth;if(!w)return;G.setSize(w,380);C.aspect=w/380;C.updateProjectionMatrix()};addEventListener('resize',size);size();
(function loop(){requestAnimationFrame(loop);a+=(Math.max(-.35,Math.min(.35,(pans[0].userData.n-pans[1].userData.n)*.08))-a)*.05;beam.rotation.z=a;
pans.forEach(p=>{p.position.set(Math.cos(a)*p.userData.x,2+Math.sin(a)*p.userData.x,0);p.userData.papers.forEach(m=>m.position.y+=(m.userData.y-m.position.y)*.12)});G.render(S,C)})()}
