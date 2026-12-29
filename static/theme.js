(()=>{const pages={doc:['Feed the machine','Drop papers in and watch them get sorted.'],clauses:['Untangle the fine print','Duties, dates and vague terms, one card each.'],rights:['Know where you stand','Search plain explanations with their sources.'],path:['Walk your ActionPath','Turn a worry into a checklist.'],aid:['Find a helping hand','Official services and helplines.']};
const card=(c,u,t,x)=>`<a class="promo ${c}" href="#${u}"><b>${t}</b><span>${x}</span></a>`;
for(const[id,[t,x]]of Object.entries(pages)){const s=document.getElementById(id),h=s.querySelector('h2');
s.insertAdjacentHTML('afterbegin','<div class="promos">'+card('pink','path','ActionPath','Your next steps as a clear checklist ☑')+card('blue','aid','Legal Aid Connect','Official help and helplines ☎')+'</div>');
h.insertAdjacentHTML('afterend',`<p class="c"><strong>${t}.</strong> ${x}</p>`+(['doc','clauses','path'].includes(id)?'<div class="slot"></div>':''));
const p=document.createElement('div');p.className='panel';let n=s.querySelector('.slot')||h.nextSibling;n=s.querySelector('.slot')?n.nextSibling:n.nextSibling;while(n){const m=n.nextSibling;p.append(n);n=m}s.append(p)}
let stage,feed=()=>{};
if(window.THREE){stage=document.createElement('div');stage.className='stage';stage.innerHTML='<div class="view"></div><p class="c"><button>+ Add documents</button> <span></span></p><small>Animation only. It does not read your file.</small>';
const view=stage.firstChild,count=stage.querySelector('span'),S=new THREE.Scene,C=new THREE.PerspectiveCamera(40,2,.1,100),G=new THREE.WebGLRenderer({antialias:true,alpha:true});view.append(G.domElement);
S.add(new THREE.AmbientLight(0xffffff,.65));const L=new THREE.DirectionalLight(0xffffff,.8);L.position.set(3,8,6);S.add(L);
const box=(w,h,d,c,x,y,z=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:c,roughness:.45,metalness:.3}));m.position.set(x,y,z);S.add(m);return m};
const label=(text,x,y,z,w=2)=>{const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');g.fillStyle='#F6F1E8';g.fillRect(0,0,512,96);g.fillStyle='#17283C';g.font='600 46px Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,256,50);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w*.1875),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));m.position.set(x,y,z);S.add(m)};
box(4.4,.2,1.6,0x0e1a2a,-3.4,-1);const machine=box(2.6,2.8,2,0xC4A66B,0,0);box(1.8,.5,.1,0x17283C,-.02,-.4,1.02);label('NYAYA SETU AI',0,.6,1.02,2.3);
const lamp=box(.3,.3,.3,0x963F38,0,1.6);const gears=[-.45,.45].map(x=>{const g=new THREE.Mesh(new THREE.TorusGeometry(.3,.1,6,9),new THREE.MeshStandardMaterial({color:0xF6F1E8}));g.position.set(x,-.4,1.12);S.add(g);return g});
const bins=[['Obligations',0xf6cfd6],['Deadlines',0xfbe7a8],['Review',0xcfdcf3],['Rights',0xcfe8cf]].map(([t,c],i)=>{const x=2.6+(i%2)*2.2,y=i<2?.5:-1.7;box(1.8,.15,1.4,c,x,y);label(t,x,y-.3,.72,1.8);return{x,y,c,n:0}});
let papers=[],queue=0,clock=0,sorted=0;
const clear=()=>{papers.forEach(p=>S.remove(p));papers=[];bins.forEach(b=>b.n=0)};
feed=()=>{if(papers.length>50)clear();for(let i=0;i<12;i++){const p=box(.9,.06,.7,0xfffaf0,-4.6+Math.random()*.5,4+i*.6);p.rotation.y=Math.random()-.5;p.u={s:0,y:-.86+queue++*.07};papers.push(p)}};
stage.querySelector('button').onclick=feed;
const size=()=>{const w=view.clientWidth;if(!w)return;G.setSize(w,380);C.aspect=w/380;C.position.set(0,1.5,Math.max(11,19/C.aspect));C.lookAt(0,0,0);C.updateProjectionMatrix()};addEventListener('resize',size);
const move=(p,x,y,k)=>{p.position.x+=(x-p.position.x)*k;p.position.y+=(y-p.position.y)*k;return Math.hypot(x-p.position.x,y-p.position.y)<.08};
(function loop(){requestAnimationFrame(loop);if(!view.offsetParent)return;if(G.domElement.clientWidth!==view.clientWidth)size();
let busy=papers.some(p=>p.u.s===1);
for(const p of papers){const u=p.u;if(u.s===0){u.fall=move(p,p.position.x,u.y,.08)}
else if(u.s===1){if(move(p,0,-.4,.09)){u.s=2;u.b=bins[sorted%4];p.material.color.set(u.b.c);u.ty=u.b.y+.12+u.b.n++*.07;sorted++}}
else{move(p,u.b.x,u.ty,.07);p.rotation.y*=.9}}
if(++clock%22===0){const n=[...papers].reverse().find(p=>p.u.s===0&&p.u.fall);if(n){n.u.s=1;queue--;busy=true}}
machine.rotation.z=busy?Math.sin(clock)*.012:0;gears.forEach((g,i)=>g.rotation.z+=busy?(i?-.12:.12):.005);lamp.material.color.set(busy?0x5fbf6f:0x963F38);
count.textContent=sorted+' sorted';G.render(S,C)})();feed();
document.getElementById('file').addEventListener('change',feed)}
const place=()=>{const s=document.querySelector('section.on');document.body.classList.toggle('inner',s.id!=='home');const slot=s.querySelector('.slot');if(slot&&stage){slot.append(stage);dispatchEvent(new Event('resize'))}};
addEventListener('hashchange',place);place()})();
