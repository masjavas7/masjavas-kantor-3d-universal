import * as THREE from 'three';

// ---------- Preset ----------
export const PRESETS = {
  umum: { label:'Kantor Umum', name:'Kantor Kita', theme:'#2563eb', props:'umum',
    rooms:['Ruang Kerja','Ruang Rapat','Resepsionis'],
    people:[['Andi','Manajer',0,'#2563eb'],['Bina','Admin',0,'#db2777'],['Citra','Keuangan',0,'#059669'],['Dodi','Resepsionis',2,'#d97706']] },
  furniture: { label:'Bisnis Furniture', name:'Furniture Kayu Jati', theme:'#92400e', props:'furniture',
    rooms:['Showroom','Bengkel Produksi','Gudang','Kasir'],
    people:[['Eko','Pemilik',0,'#92400e'],['Fani','Penjual',0,'#db2777'],['Gilang','Tukang Kayu',1,'#059669'],['Hadi','Gudang',2,'#475569'],['Intan','Kasir',3,'#d97706']] },
  fashion: { label:'Toko Fashion', name:'Butik Senja', theme:'#db2777', props:'fashion',
    rooms:['Area Display','Kamar Pas','Kasir','Gudang Stok'],
    people:[['Jihan','Pemilik',0,'#db2777'],['Kiki','Pramuniaga',0,'#7c3aed'],['Lala','Kasir',2,'#d97706'],['Mira','Stok',3,'#059669']] },
  kuliner: { label:'Kuliner / Restoran', name:'Warung Rasa Nusantara', theme:'#dc2626', props:'kuliner',
    rooms:['Area Makan','Dapur','Kasir'],
    people:[['Nina','Pemilik',2,'#dc2626'],['Omar','Koki',1,'#f8fafc'],['Putri','Pelayan',0,'#059669'],['Rian','Pelayan',0,'#2563eb']] },
  agensi: { label:'Jasa / Agensi', name:'Agensi Kreatif Kita', theme:'#7c3aed', props:'agensi',
    rooms:['Studio Kreatif','Ruang Klien','Ruang Fokus'],
    people:[['Sari','Direktur Kreatif',0,'#7c3aed'],['Tono','Desainer',0,'#2563eb'],['Umi','Account Manager',1,'#db2777'],['Vino','Programmer',2,'#059669']] },
  online: { label:'Toko Online', name:'Toko Online Berkah', theme:'#059669', props:'online',
    rooms:['Admin & CS','Packing','Gudang','Studio Foto Produk'],
    people:[['Wati','Pemilik',0,'#059669'],['Xena','Customer Service',0,'#db2777'],['Yusuf','Packing',1,'#d97706'],['Zahra','Fotografer Produk',3,'#7c3aed']] },
};

function presetConfig(key){
  const p = PRESETS[key] || PRESETS.umum;
  return { version:1, preset:key, businessName:p.name, theme:p.theme,
    rooms:p.rooms.map(n=>({name:n})),
    people:p.people.map(([name,role,room,color])=>({name,role,room,color})) };
}

// ---------- State ----------
const LS_KEY = 'kantor3d-universal-config';
let config;
try { config = JSON.parse(localStorage.getItem(LS_KEY)) || presetConfig('umum'); }
catch { config = presetConfig('umum'); }
if (!config.rooms?.length) config = presetConfig('umum');

const $ = id => document.getElementById(id);
function toast(msg){ const t=$('toast'); t.textContent=msg; t.style.opacity=1; setTimeout(()=>t.style.opacity=0,1800); }
function save(){ localStorage.setItem(LS_KEY, JSON.stringify(config)); }

// ---------- Three.js scene ----------
const container = $('scene');
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#bae6fd');
scene.fog = new THREE.Fog('#bae6fd', 60, 140);
const camera = new THREE.PerspectiveCamera(50, innerWidth/innerHeight, .1, 300);

// Orbit kamera sederhana: seret = putar, roda = zoom, seret kanan/dua jari = geser
const cam = { theta:.7, phi:.95, radius:27, target:new THREE.Vector3(0,1,0) };
function applyCam(){
  camera.position.set(
    cam.target.x + cam.radius*Math.sin(cam.phi)*Math.sin(cam.theta),
    cam.target.y + cam.radius*Math.cos(cam.phi),
    cam.target.z + cam.radius*Math.sin(cam.phi)*Math.cos(cam.theta));
  camera.lookAt(cam.target);
}
let drag=null;
renderer.domElement.addEventListener('pointerdown', e=>{ drag={x:e.clientX,y:e.clientY,pan:e.button===2||e.shiftKey}; });
addEventListener('pointerup', ()=>drag=null);
addEventListener('pointermove', e=>{
  if(!drag) return;
  const dx=e.clientX-drag.x, dy=e.clientY-drag.y; drag.x=e.clientX; drag.y=e.clientY;
  if(drag.pan){
    const right=new THREE.Vector3().setFromMatrixColumn(camera.matrix,0);
    const up=new THREE.Vector3().setFromMatrixColumn(camera.matrix,1);
    cam.target.addScaledVector(right,-dx*.03).addScaledVector(up,dy*.03);
  } else {
    cam.theta-=dx*.005; cam.phi=Math.min(1.45,Math.max(.15,cam.phi-dy*.005));
  }
  applyCam();
});
renderer.domElement.addEventListener('wheel', e=>{ e.preventDefault(); cam.radius=Math.min(80,Math.max(8,cam.radius*(1+Math.sign(e.deltaY)*.08))); applyCam(); }, {passive:false});
renderer.domElement.addEventListener('contextmenu', e=>e.preventDefault());
addEventListener('resize', ()=>{ camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth,innerHeight); });

scene.add(new THREE.HemisphereLight('#ffffff','#94a3b8',.95));
const sun = new THREE.DirectionalLight('#ffffff',1.6);
sun.position.set(18,26,12); sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);
sun.shadow.camera.left=-30; sun.shadow.camera.right=30; sun.shadow.camera.top=30; sun.shadow.camera.bottom=-30;
scene.add(sun);

const mat = (c,r=.85)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
function box(w,h,d,c,x=0,y=0,z=0){
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d), mat(c));
  m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true; return m;
}
function cyl(rt,rb,h,c,x=0,y=0,z=0,seg=20){
  const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg), mat(c));
  m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true; return m;
}
function labelSprite(text, {size=44, bg='rgba(15,23,42,.82)', fg='#fff', scale=1}={}){
  const pad=18, cv=document.createElement('canvas'), ctx=cv.getContext('2d');
  ctx.font=`bold ${size}px system-ui,sans-serif`;
  cv.width=Math.ceil(ctx.measureText(text).width)+pad*2; cv.height=size+pad*2;
  const c=cv.getContext('2d');
  c.fillStyle=bg; c.beginPath(); c.roundRect(0,0,cv.width,cv.height,16); c.fill();
  c.font=`bold ${size}px system-ui,sans-serif`; c.fillStyle=fg; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(text, cv.width/2, cv.height/2+2);
  const tex=new THREE.CanvasTexture(cv); tex.anisotropy=4;
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false}));
  const h=.62*scale; sp.scale.set(h*cv.width/cv.height, h, 1); sp.renderOrder=10;
  return sp;
}

const SKIN=['#f1c27d','#e0ac69','#c68642','#8d5524','#ffdbac'];
const animated=[];
let world=null;

function makePerson(p, i){
  const g=new THREE.Group();
  const body=cyl(.26,.34,.95,p.color,0,.95,0); g.add(body);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.27,24,18), mat(SKIN[i%SKIN.length],.6));
  head.position.y=1.72; head.castShadow=true; g.add(head);
  const hair=new THREE.Mesh(new THREE.SphereGeometry(.285,24,12,0,Math.PI*2,0,Math.PI*.55), mat('#1f2937',.95));
  hair.position.y=1.76; g.add(hair);
  for(const s of [-1,1]){
    const arm=cyl(.07,.07,.7,p.color,s*.38,1.05,0,10);
    arm.rotation.z=s*.25; g.add(arm);
    const leg=cyl(.09,.09,.55,'#334155',s*.14,.28,0,10); g.add(leg);
  }
  const tag=labelSprite(p.name,{size:40,scale:.85}); tag.position.y=2.35; g.add(tag);
  const role=labelSprite(p.role,{size:30,bg:'rgba(255,255,255,.88)',fg:'#1e293b',scale:.62}); role.position.y=2.02; g.add(role);
  animated.push({g,phase:i*1.37,baseY:0});
  return g;
}
function makeDesk(theme){
  const g=new THREE.Group();
  g.add(box(1.7,.08,.85,'#b45309',0,.74,0));
  for(const [x,z] of [[-.78,-.35],[.78,-.35],[-.78,.35],[.78,.35]]) g.add(box(.07,.74,.07,'#78350f',x,.37,z));
  g.add(box(.62,.4,.04,'#111827',0,1.05,-.18));           // monitor
  g.add(box(.55,.34,.02,theme,0,1.05,-.155));
  g.add(box(.5,.45,.08,'#1e293b',0,.48,.72));             // sandaran kursi
  g.add(box(.5,.07,.48,'#334155',0,.46,.55));
  return g;
}
function makePlant(){
  const g=new THREE.Group();
  g.add(cyl(.22,.17,.4,'#b45309',0,.2,0));
  g.add(cyl(.04,.05,.6,'#166534',0,.65,0,8));
  for(let i=0;i<5;i++){
    const leaf=new THREE.Mesh(new THREE.SphereGeometry(.3,10,8), mat('#22c55e',.9));
    leaf.position.set(Math.cos(i*1.26)*.28,1.05+ (i%2)*.18,Math.sin(i*1.26)*.28);
    leaf.scale.y=.65; leaf.castShadow=true; g.add(leaf);
  }
  return g;
}
function makeProps(kind, theme){
  const g=new THREE.Group();
  if(kind==='furniture'){
    g.add(box(2.2,.55,.95,'#0ea5e9',0,.45,0)); g.add(box(2.2,.7,.22,'#0284c7',0,.95,-.4));
    g.add(box(.22,.75,.95,'#0284c7',-1.05,.7,0)); g.add(box(.22,.75,.95,'#0284c7',1.05,.7,0));
    const shelf=new THREE.Group();
    for(let i=0;i<4;i++) shelf.add(box(1.6,.06,.4,'#92400e',0,.3+i*.55,0));
    for(const s of [-1,1]) shelf.add(box(.06,2,.4,'#78350f',s*.78,1,0));
    shelf.position.set(2.2,0,-.4); g.add(shelf);
  } else if(kind==='fashion'){
    for(const s of [-1,1]) g.add(cyl(.04,.04,1.7,'#64748b',s*1.1,.85,0,8));
    const bar=cyl(.035,.035,2.2,'#64748b',0,1.68,0,8); bar.rotation.z=Math.PI/2; g.add(bar);
    const cols=['#ef4444','#f59e0b','#22c55e','#3b82f6','#a855f7','#ec4899'];
    cols.forEach((c,i)=>g.add(box(.3,.85,.08,c,-.9+i*.36,1.2,0)));
    const man=new THREE.Group();
    man.add(cyl(.05,.05,1,'#475569',0,.5,0,8));
    man.add(cyl(.22,.3,.85,'#f8fafc',0,1.45,0));
    const mh=new THREE.Mesh(new THREE.SphereGeometry(.19,18,14),mat('#e2e8f0')); mh.position.y=2.1; man.add(mh);
    man.position.set(2,0,.3); g.add(man);
  } else if(kind==='kuliner'){
    for(const dx of [-1.4,0,1.4]){
      g.add(cyl(.55,.55,.07,'#f8fafc',dx,.76,0,24));
      g.add(cyl(.06,.06,.74,'#475569',dx,.38,0,8));
      for(const a of [0,Math.PI]) g.add(box(.42,.5,.06,'#dc2626',dx+Math.sin(a)*.85,.55,Math.cos(a)*.85));
    }
  } else if(kind==='agensi'){
    g.add(box(2.6,1.5,.08,'#f8fafc',0,1.35,0));
    g.add(box(2.3,.12,.03,theme,0,1.75,.06));
    g.add(box(1.4,.1,.03,'#f59e0b',-.4,1.4,.06));
    g.add(box(1.8,.1,.03,'#22c55e',-.2,1.08,.06));
    for(const s of [-1,1]) g.add(box(.07,1.1,.07,'#475569',s*1.1,.55,0));
  } else if(kind==='online'){
    const cols=['#d6a35c','#c68b4e','#e2b877'];
    [[0,.35,0,.9],[1,.3,.2,.75],[.4,1.05,-.1,.7],[-1,.28,.3,.65],[1.8,.4,-.3,.95]].forEach(([x,y,z,s],i)=>{
      g.add(box(s,s*.78,s,cols[i%3],x,y,z));
      g.add(box(s+.02,.05,s*.3,'#92400e',x,y+s*.4,z));
    });
  } else {
    g.add(box(2.4,.08,1.1,'#b45309',0,.74,0));
    for(const [x,z] of [[-1.1,-.45],[1.1,-.45],[-1.1,.45],[1.1,.45]]) g.add(box(.07,.74,.07,'#78350f',x,.37,z));
    for(let i=-2;i<=2;i++) g.add(box(.45,.5,.07,'#334155',i*.55,.5,.85));
  }
  return g;
}

function rebuild(){
  if(world){ scene.remove(world); world.traverse(o=>{o.geometry?.dispose?.(); if(o.material?.map) o.material.map.dispose();}); }
  animated.length=0;
  world=new THREE.Group(); scene.add(world);
  const theme=config.theme||'#2563eb';
  const rooms=config.rooms, cols=Math.ceil(Math.sqrt(rooms.length)), rows=Math.ceil(rooms.length/cols);
  const RW=11, RD=9, W=cols*RW, D=rows*RD;

  const ground=new THREE.Mesh(new THREE.PlaneGeometry(220,220), mat('#86efac',1));
  ground.rotation.x=-Math.PI/2; ground.position.y=-.06; ground.receiveShadow=true; world.add(ground);
  const slab=box(W+.8,.18,D+.8,'#e7e5e4',0,-.02,0); slab.receiveShadow=true; world.add(slab);

  // Dinding belakang + kiri dengan jendela
  const wallH=3.4;
  world.add(box(W,wallH,.25,'#f1f5f9',0,wallH/2,-D/2));
  world.add(box(.25,wallH,D,'#e2e8f0',-W/2,wallH/2,0));
  for(let i=0;i<cols*2;i++) world.add(box(2.6,1.5,.06,'#7dd3fc',-W/2+3+i*(W-6)/Math.max(1,cols*2-1),2,-D/2+.16));
  world.add(box(W,.35,.3,theme,0,wallH+.1,-D/2));

  // Papan nama bisnis
  const sign=labelSprite(config.businessName||'Bisnis Saya',{size:64,bg:theme,scale:2.1});
  sign.position.set(0,wallH+1.15,-D/2+.4); world.add(sign);

  const zoneCols=['#dbeafe','#fef3c7','#dcfce7','#fce7f3','#e0e7ff','#ffedd5','#ccfbf1','#f3e8ff'];
  rooms.forEach((room,ri)=>{
    const cx=-W/2+RW*(ri%cols)+RW/2, cz=-D/2+RD*Math.floor(ri/cols)+RD/2;
    const zone=new THREE.Mesh(new THREE.PlaneGeometry(RW-.35,RD-.35), mat(zoneCols[ri%zoneCols.length],1));
    zone.rotation.x=-Math.PI/2; zone.position.set(cx,.08,cz); zone.receiveShadow=true; world.add(zone);
    const rl=labelSprite(room.name,{size:42,bg:'rgba(255,255,255,.92)',fg:'#0f172a',scale:1.15});
    rl.position.set(cx,3.15,cz-RD/2+1.1); world.add(rl);
    // sekat rendah antar zona
    world.add(box(RW-.3,.5,.08,'#cbd5e1',cx,.33,cz+RD/2-.2));

    const props=makeProps(PRESETS[config.preset]?.props||'umum', theme);
    props.position.set(cx-RW/2+2.6,0,cz-RD/2+2.1); world.add(props);
    const plant=makePlant(); plant.position.set(cx+RW/2-1,0,cz-RD/2+1); world.add(plant);

    const members=config.people.map((p,i)=>({...p,i})).filter(p=>p.room===ri);
    members.forEach((p,mi)=>{
      const perRow=3, dx=cx-2.6+(mi%perRow)*2.6, dz=cz+.6+Math.floor(mi/perRow)*2.5;
      const desk=makeDesk(theme); desk.position.set(dx,0,dz); world.add(desk);
      const person=makePerson(p,p.i); person.position.set(dx,0,dz+1.25); person.rotation.y=Math.PI; world.add(person);
    });
  });
  $('hudName').textContent=config.businessName||'Kantor 3D Universal';
  document.title=(config.businessName||'Kantor 3D')+' — Kantor 3D Universal by MasJavas';
}

// ---------- Panel ----------
function renderPanel(){
  $('bizName').value=config.businessName;
  $('preset').value=config.preset;
  $('theme').value=config.theme;
  const roomsEl=$('rooms'); roomsEl.innerHTML='';
  config.rooms.forEach((room,i)=>{
    const row=document.createElement('div'); row.className='row';
    row.innerHTML=`<input value="" maxlength="40" aria-label="Nama ruang"><button class="danger" title="Hapus ruang">✕</button>`;
    const input=row.querySelector('input'); input.value=room.name;
    input.oninput=()=>{ room.name=input.value; save(); rebuild(); renderPeopleOnly(); };
    row.querySelector('button').onclick=()=>{
      if(config.rooms.length<=1) return toast('Minimal satu ruang');
      config.rooms.splice(i,1);
      config.people.forEach(p=>{ if(p.room===i)p.room=0; else if(p.room>i)p.room--; });
      save(); rebuild(); renderPanel();
    };
    roomsEl.appendChild(row);
  });
  renderPeopleOnly();
}
function renderPeopleOnly(){
  const el=$('people'); el.innerHTML='';
  config.people.forEach((p,i)=>{
    const card=document.createElement('div'); card.className='card';
    card.innerHTML=`
      <div class="row"><input data-k="name" maxlength="30" placeholder="Nama"><input data-k="color" type="color" style="flex:0 0 52px"><button class="danger" title="Hapus orang">✕</button></div>
      <div class="row"><input data-k="role" maxlength="40" placeholder="Peran"><select data-k="room"></select></div>`;
    const sel=card.querySelector('select');
    config.rooms.forEach((r,ri)=>{ const o=document.createElement('option'); o.value=ri; o.textContent=r.name; sel.appendChild(o); });
    card.querySelector('[data-k=name]').value=p.name;
    card.querySelector('[data-k=role]').value=p.role;
    card.querySelector('[data-k=color]').value=p.color;
    sel.value=p.room;
    card.querySelectorAll('input,select').forEach(inp=>{
      inp.oninput=()=>{ p[inp.dataset.k]=inp.dataset.k==='room'?Number(inp.value):inp.value; save(); rebuild(); };
    });
    card.querySelector('button').onclick=()=>{ config.people.splice(i,1); save(); rebuild(); renderPeopleOnly(); };
    el.appendChild(card);
  });
}

const presetSel=$('preset');
Object.entries(PRESETS).forEach(([k,p])=>{ const o=document.createElement('option'); o.value=k; o.textContent=p.label; presetSel.appendChild(o); });
presetSel.onchange=()=>{ config=presetConfig(presetSel.value); save(); rebuild(); renderPanel(); toast('Preset '+PRESETS[config.preset].label+' diterapkan'); };
$('bizName').oninput=e=>{ config.businessName=e.target.value; save(); rebuild(); };
$('theme').oninput=e=>{ config.theme=e.target.value; save(); rebuild(); };
$('addRoom').onclick=()=>{ config.rooms.push({name:'Ruang Baru '+(config.rooms.length+1)}); save(); rebuild(); renderPanel(); };
$('addPerson').onclick=()=>{ config.people.push({name:'Nama Baru',role:'Tim',room:0,color:'#2563eb'}); save(); rebuild(); renderPeopleOnly(); };
$('toggle').onclick=()=>$('panel').classList.toggle('hidden');
if(innerWidth<720) $('panel').classList.add('hidden');

$('exportBtn').onclick=()=>{
  const blob=new Blob([JSON.stringify(config,null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob);
  a.download='kantor-3d-'+(config.businessName||'saya').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.json';
  a.click(); URL.revokeObjectURL(a.href); toast('Konfigurasi diekspor');
};
$('importBtn').onclick=()=>$('importFile').click();
$('importFile').onchange=async e=>{
  const f=e.target.files[0]; if(!f) return;
  try{
    const data=JSON.parse(await f.text());
    if(!Array.isArray(data.rooms)||!Array.isArray(data.people)) throw new Error('format');
    config={version:1,preset:PRESETS[data.preset]?data.preset:'umum',
      businessName:String(data.businessName||'Bisnis Saya'),theme:data.theme||'#2563eb',
      rooms:data.rooms.map(r=>({name:String(r.name||'Ruang')})),
      people:data.people.map(p=>({name:String(p.name||'Nama'),role:String(p.role||'Tim'),
        room:Math.min(Math.max(0,Number(p.room)||0),data.rooms.length-1),color:p.color||'#2563eb'}))};
    save(); rebuild(); renderPanel(); toast('Konfigurasi diimpor');
  }catch{ toast('File JSON tidak valid'); }
  e.target.value='';
};
$('resetBtn').onclick=()=>{ config=presetConfig(config.preset); save(); rebuild(); renderPanel(); toast('Direset ke contoh preset'); };

// ---------- Loop ----------
const clock=new THREE.Clock();
function tick(){
  requestAnimationFrame(tick);
  const t=clock.getElapsedTime();
  for(const a of animated){
    a.g.position.y=a.baseY+Math.abs(Math.sin(t*2.2+a.phase))*.05;
    a.g.rotation.z=Math.sin(t*1.6+a.phase)*.035;
  }
  renderer.render(scene,camera);
}
applyCam(); rebuild(); renderPanel(); tick();
window.__kantor3d={get config(){return config}, renderer, scene};
