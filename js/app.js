import * as THREE from 'three';
import { GLTFLoader } from '../vendor/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../vendor/libs/meshopt_decoder.module.js';

// ---------- Preset: identitas bisnis terbaca dari bangunannya ----------
export const PRESETS = {
  umum: { label:'🏢 Kantor Umum', name:'Kantor Kita', theme:'#2563eb', props:'umum',
    rooms:[['Resepsionis',1],['Ruang Rapat',1],['Operasional & SDM',2],['Keuangan & Direksi',3],['Ruang Terbuka & Coffee Shop',1]],
    people:[['Andi','Direktur',3,'#2563eb'],['Bina','Keuangan',3,'#db2777'],['Citra','Operasional',2,'#059669'],['Dodi','Resepsionis',0,'#d97706'],['Joko','Satpam',0,'#1e3a5f'],['Eka','SDM',2,'#7c3aed'],['Dimas','Barista',4,'#6b4a2f'],['Sari','Pelanggan Ngopi',4,'#8a6d5a'],['Bimo','Pelanggan Ngopi',4,'#54606e']] },
  furniture: { label:'🪑 Bisnis Furniture', name:'Furniture Kayu Jati', theme:'#b45309', props:'furniture',
    rooms:[['Showroom & Penjualan',1],['Kasir & Admin',1],['Desain & Pemasaran',2],['Bengkel Tukang & Finishing',3],['Gudang & Pengiriman',3],['Ruang Terbuka & Coffee Shop',1]],
    people:[['Eko','Pemilik',2,'#92400e'],['Fani','Penjual',0,'#db2777'],['Bambang','Satpam',0,'#1e3a5f'],['Intan','Kasir',1,'#d97706'],['Raka','Desainer Produk',2,'#2563eb'],['Sinta','Pemasaran Online',2,'#7c3aed'],['Gilang','Tukang Kayu',3,'#059669'],['Joko','Tukang Ukir & Finishing',3,'#b45309'],['Hadi','Gudang & Pengiriman',4,'#475569'],['Dimas','Barista',5,'#6b4a2f'],['Sari','Pelanggan Ngopi',5,'#8a6d5a'],['Bimo','Pelanggan Ngopi',5,'#54606e']] },
  fashion: { label:'👗 Toko Fashion', name:'Butik Senja', theme:'#db2777', props:'fashion',
    rooms:[['Area Display & Pramuniaga',1],['Kasir',1],['Desain Koleksi & Pemasaran',2],['Produksi Jahit & QC',3],['Gudang Stok',3],['Ruang Terbuka & Coffee Shop',1]],
    people:[['Jihan','Pemilik',2,'#db2777'],['Kiki','Pramuniaga',0,'#7c3aed'],['Joko','Satpam',0,'#1e3a5f'],['Lala','Kasir',1,'#d97706'],['Nadia','Desainer Koleksi',2,'#ec4899'],['Rani','Konten & Sosmed',2,'#2563eb'],['Sari','Penjahit',3,'#059669'],['Mira','QC & Gudang Stok',4,'#475569'],['Dimas','Barista',5,'#6b4a2f'],['Sari','Pelanggan Ngopi',5,'#8a6d5a'],['Bimo','Pelanggan Ngopi',5,'#54606e']] },
  kuliner: { label:'🍽️ Kuliner / Restoran', name:'Warung Rasa Nusantara', theme:'#dc2626', props:'kuliner',
    rooms:[['Area Makan',1],['Kasir',1],['Dapur & Koki',2],['Pemasaran & Delivery Order',2],['Gudang Bahan & Kantor',3],['Ruang Terbuka & Coffee Shop',1]],
    people:[['Nina','Pemilik',4,'#dc2626'],['Omar','Koki',2,'#f8fafc'],['Putri','Pelayan',0,'#059669'],['Joko','Satpam',0,'#1e3a5f'],['Rian','Kasir',1,'#2563eb'],['Dewi','Delivery Order',3,'#d97706'],['Budi','Gudang Bahan',4,'#475569'],['Dimas','Barista',5,'#6b4a2f'],['Sari','Pelanggan Ngopi',5,'#8a6d5a'],['Bimo','Pelanggan Ngopi',5,'#54606e']] },
  agensi: { label:'💡 Jasa / Agensi', name:'Agensi Kreatif Kita', theme:'#7c3aed', props:'agensi',
    rooms:[['Resepsionis & Ruang Klien',1],['Studio Kreatif',2],['Produksi Digital & Pemasaran',3],['Ruang Terbuka & Coffee Shop',1]],
    people:[['Sari','Direktur Kreatif',1,'#7c3aed'],['Joko','Satpam',0,'#1e3a5f'],['Tono','Desainer',1,'#2563eb'],['Laras','Penulis Konten',1,'#db2777'],['Umi','Account Manager',0,'#d97706'],['Vino','Programmer',2,'#059669'],['Rafi','Editor Video',2,'#0ea5e9'],['Maya','Pemasaran',2,'#ec4899'],['Dimas','Barista',3,'#6b4a2f'],['Nina','Pelanggan Ngopi',3,'#8a6d5a'],['Bimo','Pelanggan Ngopi',3,'#54606e']] },
  online: { label:'📦 Toko Online', name:'Toko Online Berkah', theme:'#059669', props:'online',
    rooms:[['Admin & Customer Service',1],['Kasir & Keuangan',1],['Studio Foto & Pemasaran Marketplace',2],['Packing & Gudang Pengiriman',3],['Ruang Terbuka & Coffee Shop',1]],
    people:[['Wati','Pemilik',0,'#059669'],['Joko','Satpam',0,'#1e3a5f'],['Xena','Customer Service',0,'#db2777'],['Fajar','Keuangan',1,'#2563eb'],['Zahra','Fotografer Produk',2,'#7c3aed'],['Dimas','Pemasaran Marketplace',2,'#d97706'],['Yusuf','Packing',3,'#475569'],['Andra','Gudang Pengiriman',3,'#0ea5e9'],['Raka','Barista',4,'#6b4a2f'],['Sari','Pelanggan Ngopi',4,'#8a6d5a'],['Bimo','Pelanggan Ngopi',4,'#54606e']] },
};
const clampFloor = f => Math.min(3, Math.max(1, Number(f)||1));
function presetConfig(key){
  const p = PRESETS[key] || PRESETS.umum;
  return { version:1, preset:key, businessName:p.name, theme:p.theme,
    rooms:p.rooms.map(([name,floor])=>({name,floor})),
    people:p.people.map(([name,role,room,color])=>({name,role,room,color})) };
}

// ---------- State (kompatibel konfigurasi lama tanpa floor) ----------
const LS_KEY = 'kantor3d-universal-config';
let config;
try { config = JSON.parse(localStorage.getItem(LS_KEY)) || presetConfig('umum'); }
catch { config = presetConfig('umum'); }
if (!config.rooms?.length) config = presetConfig('umum');
config.rooms.forEach(r=>r.floor=clampFloor(r.floor));
let floorMode = 0;          // 0=semua, 1..3 cutaway
let lightMode = 'siang';    // siang | senja
let tour = false;

const $ = id => document.getElementById(id);
function toast(msg){ const t=$('toast'); t.textContent=msg; t.style.opacity=1; setTimeout(()=>t.style.opacity=0,1800); }
function save(){ localStorage.setItem(LS_KEY, JSON.stringify(config)); }
let rebuildTimer=null;
function rebuildSoon(){ clearTimeout(rebuildTimer); rebuildTimer=setTimeout(rebuild,380); }

// ---------- Renderer / scene ----------
const container = $('scene');
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false; // bayangan pekerja beranimasi diperbarui berkala di tick (hemat GPU)
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.outputColorSpace = THREE.SRGBColorSpace;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(46, innerWidth/innerHeight, .1, 400);
const cam = { theta:.58, phi:1.24, radius:35, target:new THREE.Vector3(0,5.1,0) };
let camGoal = null;
function applyCam(){
  camera.position.set(
    cam.target.x + cam.radius*Math.sin(cam.phi)*Math.sin(cam.theta),
    cam.target.y + cam.radius*Math.cos(cam.phi),
    cam.target.z + cam.radius*Math.sin(cam.phi)*Math.cos(cam.theta));
  camera.lookAt(cam.target);
}
let drag=null;
renderer.domElement.addEventListener('pointerdown', e=>{ drag={x:e.clientX,y:e.clientY,pan:e.button===2||e.shiftKey}; tour=false; syncToolbar(); });
addEventListener('pointerup', ()=>drag=null);
addEventListener('pointermove', e=>{
  if(!drag) return;
  const dx=e.clientX-drag.x, dy=e.clientY-drag.y; drag.x=e.clientX; drag.y=e.clientY;
  if(drag.pan){
    const right=new THREE.Vector3().setFromMatrixColumn(camera.matrix,0);
    const up=new THREE.Vector3().setFromMatrixColumn(camera.matrix,1);
    cam.target.addScaledVector(right,-dx*.04).addScaledVector(up,dy*.04);
  } else { cam.theta-=dx*.005; cam.phi=Math.min(1.48,Math.max(.12,cam.phi-dy*.005)); }
  camGoal=null; applyCam();
});
renderer.domElement.addEventListener('wheel', e=>{ e.preventDefault(); cam.radius=Math.min(95,Math.max(9,cam.radius*(1+Math.sign(e.deltaY)*.08))); camGoal=null; applyCam(); }, {passive:false});
renderer.domElement.addEventListener('contextmenu', e=>e.preventDefault());
addEventListener('resize', ()=>{ camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth,innerHeight); });

const hemi = new THREE.HemisphereLight('#e0f2fe','#8a6a4a',.85); scene.add(hemi);
const sun = new THREE.DirectionalLight('#fff3e0',2.4);
sun.position.set(24,34,18); sun.castShadow=true;
sun.shadow.mapSize.set(1536,1536);
sun.shadow.camera.left=-32; sun.shadow.camera.right=32; sun.shadow.camera.top=32; sun.shadow.camera.bottom=-32;
sun.shadow.camera.far=110; sun.shadow.bias=-0.0004; sun.shadow.radius=4;
scene.add(sun);
const warm = new THREE.PointLight('#ffb066',0,70,1.6); warm.position.set(0,9,14); scene.add(warm);

// ---------- Tekstur prosedural (offline, tanpa aset eksternal) ----------
function canvasTex(w,h,draw,rx=1,ry=1){
  const cv=document.createElement('canvas'); cv.width=w; cv.height=h;
  draw(cv.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(cv);
  t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(rx,ry);
  t.anisotropy=8; t.colorSpace=THREE.SRGBColorSpace;
  return t;
}
// Serat kayu jati alami: papan parket + garis serat bergelombang + mata kayu
function teakDraw(base,dark,light,planks=6){ return (c,w,h)=>{
  c.fillStyle=base; c.fillRect(0,0,w,h);
  const ph=h/planks;
  for(let p=0;p<planks;p++){
    const y0=p*ph, tone=(p%3-1)*10;
    c.fillStyle=`rgba(${tone>0?255:60},${tone>0?210:30},${tone>0?140:10},${Math.abs(tone)/160})`;
    c.fillRect(0,y0,w,ph);
    for(let i=0;i<26;i++){
      const yy=y0+((i*37+p*13)%Math.max(2,ph-4))+2;
      c.strokeStyle=i%4?dark:light; c.globalAlpha=.16+((i*7)%10)/38; c.lineWidth=i%5?1.4:2.6;
      c.beginPath(); c.moveTo(0,yy);
      for(let x=0;x<=w;x+=32) c.lineTo(x,yy+Math.sin(x*.02+i*1.7+p)*2.4);
      c.stroke();
    }
    c.globalAlpha=1; c.fillStyle='rgba(46,24,6,.75)'; c.fillRect(0,y0,w,2);
    c.fillRect(((p*197)%w),y0,2,ph);
    const kx=(p*263+90)%w, ky=y0+ph*.55;
    const g=c.createRadialGradient(kx,ky,1,kx,ky,13);
    g.addColorStop(0,'rgba(52,28,8,.85)'); g.addColorStop(.55,'rgba(110,64,24,.45)'); g.addColorStop(1,'rgba(110,64,24,0)');
    c.fillStyle=g; c.beginPath(); c.ellipse(kx,ky,17,8,0,0,7); c.fill();
  }
};}
const teakFloorTex = canvasTex(512,512,teakDraw('#a9713a','#6e421c','#d99e58',6),7,4.5);
const teakTex      = canvasTex(512,512,teakDraw('#9c652f','#5f3a16','#cf9250',4),1.6,1.6);
const teakDarkTex  = canvasTex(512,512,teakDraw('#7c4d20','#472a0e','#a8743a',4),1.4,1.4);
const marbleTex = canvasTex(512,512,(c,w,h)=>{
  c.fillStyle='#f4f1ec'; c.fillRect(0,0,w,h);
  for(let i=0;i<26;i++){ c.strokeStyle=i%3?'rgba(190,170,160,.4)':'rgba(219,160,175,.45)'; c.lineWidth=1+((i*3)%3);
    c.beginPath(); let x=(i*83)%w,y=0; c.moveTo(x,y);
    while(y<h){ y+=42; x+=Math.sin(i+y*.02)*26; c.lineTo(x,y);} c.stroke(); }
  c.strokeStyle='rgba(160,150,140,.55)'; c.lineWidth=3;
  c.strokeRect(0,0,w/2,h/2); c.strokeRect(w/2,h/2,w/2,h/2); c.strokeRect(w/2,0,w/2,h/2); c.strokeRect(0,h/2,w/2,h/2);
},6,4);
const concreteTex = canvasTex(512,512,(c,w,h)=>{
  c.fillStyle='#c9ccd1'; c.fillRect(0,0,w,h);
  for(let i=0;i<2600;i++){ c.fillStyle=`rgba(${90+((i*13)%70)},${95+((i*7)%70)},${105+((i*11)%70)},.25)`;
    c.fillRect((i*197)%w,(i*311)%h,2.4,2.4); }
  c.strokeStyle='rgba(110,115,125,.6)'; c.lineWidth=3; c.strokeRect(0,0,w/2,h/2); c.strokeRect(w/2,h/2,w/2,h/2);
},6,4);
const solarTex = canvasTex(256,256,(c,w,h)=>{
  c.fillStyle='#12294d'; c.fillRect(0,0,w,h);
  c.strokeStyle='rgba(125,211,252,.75)'; c.lineWidth=2;
  for(let i=0;i<=4;i++){ c.beginPath();c.moveTo(i*w/4,0);c.lineTo(i*w/4,h);c.stroke();
    c.beginPath();c.moveTo(0,i*h/4);c.lineTo(w,i*h/4);c.stroke(); }
  const g=c.createLinearGradient(0,0,w,h); g.addColorStop(0,'rgba(255,255,255,.28)'); g.addColorStop(.5,'rgba(255,255,255,0)');
  c.fillStyle=g; c.fillRect(0,0,w,h);
},2,1.4);
function signTexture(name, kind, theme){
  return canvasTex(1024,192,(c,w,h)=>{
    if(kind==='furniture'){ teakDraw('#8a5626','#4c2c0e','#c98d4a',2)(c,w,h);
      c.strokeStyle='rgba(255,214,150,.85)'; c.lineWidth=5; c.strokeRect(14,14,w-28,h-28);
      c.strokeStyle='rgba(70,40,12,.9)'; c.lineWidth=3; c.strokeRect(26,26,w-52,h-52);
      // ukiran Jepara sederhana: sulur daun di sudut
      c.strokeStyle='rgba(255,205,130,.9)'; c.lineWidth=4;
      for(const sx of [52,w-52]) for(const sy of [52,h-52]){
        c.beginPath(); c.arc(sx,sy,22,sx<w/2?0:Math.PI,sx<w/2?Math.PI*1.5:Math.PI*2.5); c.stroke();
        c.beginPath(); c.ellipse(sx+(sx<w/2?26:-26),sy,13,6,sx<w/2?.6:-.6,0,7); c.stroke();
      }
      c.font='700 74px "Segoe UI","Segoe UI",system-ui,sans-serif'; c.textAlign='center'; c.textBaseline='middle';
      c.fillStyle='rgba(40,20,4,.9)'; c.fillText(name,w/2+3,h/2+4);
      c.fillStyle='#ffd98f'; c.fillText(name,w/2,h/2);
    } else if(kind==='fashion'){
      const g=c.createLinearGradient(0,0,w,0); g.addColorStop(0,'#fdf2f8'); g.addColorStop(.5,'#fce7f3'); g.addColorStop(1,'#fdf2f8');
      c.fillStyle=g; c.fillRect(0,0,w,h);
      c.font='700 82px "Segoe UI","Segoe UI",system-ui,sans-serif'; c.textAlign='center'; c.textBaseline='middle';
      c.shadowColor='#ec4899'; c.shadowBlur=26; c.fillStyle='#db2777'; c.fillText(name,w/2,h/2);
      c.shadowBlur=0; c.font='600 30px "Segoe UI",system-ui,sans-serif'; c.fillStyle='#9d4e6e';
      c.fillText('· B O U T I Q U E ·',w/2,h-34);
    } else {
      c.fillStyle='#0d1526'; c.fillRect(0,0,w,h);
      c.fillStyle=theme; c.fillRect(0,h-12,w,12);
      c.font='700 76px "Segoe UI",system-ui,sans-serif'; c.textAlign='center'; c.textBaseline='middle';
      c.shadowColor=theme; c.shadowBlur=22; c.fillStyle='#ffffff'; c.fillText(name,w/2,h/2-4);
    }
  });
}
function screenTexture(title, lines, accent){
  return canvasTex(512,320,(c,w,h)=>{
    c.fillStyle='#0b1220'; c.fillRect(0,0,w,h);
    c.fillStyle=accent; c.fillRect(0,0,w,54);
    c.font='700 30px "Segoe UI",system-ui,sans-serif'; c.fillStyle='#fff'; c.textBaseline='middle'; c.fillText(title,22,29);
    c.font='500 25px "Segoe UI",system-ui,sans-serif';
    lines.forEach((l,i)=>{ c.fillStyle=i%2?'#93c5fd':'#e2e8f0'; c.fillText(l,24,92+i*40); });
    c.strokeStyle=accent; c.lineWidth=3; c.beginPath();
    for(let x=0;x<w-40;x+=16){ const y=h-34-Math.abs(Math.sin(x*.03))*44; x?c.lineTo(20+x,y):c.moveTo(20+x,y);} c.stroke();
  });
}
const stickyTex = canvasTex(512,320,(c,w,h)=>{
  c.fillStyle='#f8fafc'; c.fillRect(0,0,w,h);
  const cols=['#fde68a','#fbcfe8','#bbf7d0','#bfdbfe','#ddd6fe','#fed7aa'];
  for(let r=0;r<4;r++) for(let i=0;i<7;i++){
    c.save(); c.translate(34+i*68,30+r*74); c.rotate(((i+r)%3-1)*.06);
    c.fillStyle=cols[(i+r*2)%6]; c.fillRect(-27,-27,54,54);
    c.fillStyle='rgba(30,41,59,.55)';
    for(let l=0;l<3;l++) c.fillRect(-19,-13+l*13,38-((i+l)%3)*8,4);
    c.restore();
  }
});

// ---------- Material & primitif ----------
const M = {
  teak:      new THREE.MeshStandardMaterial({map:teakTex,roughness:.62}),
  teakDark:  new THREE.MeshStandardMaterial({map:teakDarkTex,roughness:.68}),
  teakFloor: new THREE.MeshStandardMaterial({map:teakFloorTex,roughness:.48}),
  marble:    new THREE.MeshStandardMaterial({map:marbleTex,roughness:.32}),
  concrete:  new THREE.MeshStandardMaterial({map:concreteTex,roughness:.8}),
  blackMetal:new THREE.MeshStandardMaterial({color:'#171a1f',roughness:.42,metalness:.72}),
  chrome:    new THREE.MeshStandardMaterial({color:'#c7ccd4',roughness:.22,metalness:.9}),
  white:     new THREE.MeshStandardMaterial({color:'#f5f2ec',roughness:.55}),
  glass:     new THREE.MeshPhysicalMaterial({color:'#a8d8ea',roughness:.06,metalness:0,transparent:true,opacity:.055,side:THREE.DoubleSide,depthWrite:false}),
  glassDark: new THREE.MeshPhysicalMaterial({color:'#5b7d94',roughness:.08,transparent:true,opacity:.15,side:THREE.DoubleSide,depthWrite:false}),
  mirror:    new THREE.MeshStandardMaterial({color:'#dbeafe',roughness:.05,metalness:.95}),
  ledWarm:   new THREE.MeshStandardMaterial({color:'#fff2d9',emissive:'#ffb45e',emissiveIntensity:2.4}),
  ledCyan:   new THREE.MeshStandardMaterial({color:'#e0fbff',emissive:'#22d3ee',emissiveIntensity:2.2}),
  leaf:      new THREE.MeshStandardMaterial({color:'#3d7a4a',roughness:.9}),
  leafDark:  new THREE.MeshStandardMaterial({color:'#2c5f3a',roughness:.9}),
};
const mat = (c,r=.8)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
function mesh(geo,material,x=0,y=0,z=0){
  const m=new THREE.Mesh(geo,material); m.position.set(x,y,z);
  m.castShadow=true; m.receiveShadow=true; return m;
}
const box=(w,h,d,material,x=0,y=0,z=0)=>mesh(new THREE.BoxGeometry(w,h,d),material,x,y,z);
const cyl=(rt,rb,h,material,x=0,y=0,z=0,seg=20)=>mesh(new THREE.CylinderGeometry(rt,rb,h,seg),material,x,y,z);
const sph=(r,material,x=0,y=0,z=0)=>mesh(new THREE.SphereGeometry(r,22,16),material,x,y,z);
function labelSprite(text,{size=42,bg='rgba(10,16,30,.85)',fg='#fff',scale=1}={}){
  const pad=18,cv=document.createElement('canvas'),ctx=cv.getContext('2d');
  ctx.font=`700 ${size}px "Segoe UI",system-ui,sans-serif`;
  cv.width=Math.ceil(ctx.measureText(text).width)+pad*2; cv.height=size+pad*2;
  const c=cv.getContext('2d');
  c.fillStyle=bg; c.beginPath(); c.roundRect(0,0,cv.width,cv.height,18); c.fill();
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=2; c.stroke();
  c.font=`700 ${size}px "Segoe UI",system-ui,sans-serif`; c.fillStyle=fg; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(text,cv.width/2,cv.height/2+2);
  const tex=new THREE.CanvasTexture(cv); tex.anisotropy=4; tex.colorSpace=THREE.SRGBColorSpace;
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:true}));
  const h=.6*scale; sp.scale.set(h*cv.width/cv.height,h,1); sp.renderOrder=20;
  return sp;
}

// ---------- Orang & furnitur detail ----------
const SKIN=['#f1c27d','#e0ac69','#c68642','#8d5524','#ffdbac'];
const HAIR=['#191410','#2b1c10','#3d2a16','#111827','#4a2f1b'];
const animated=[]; let liftCabin=null, holo=null;
function activityOf(role){
  const r=(role||'').toLowerCase();
  if(r.includes('tukang kayu')) return 'saw';
  if(r.includes('ukir')||r.includes('finishing')) return 'chisel';
  if(r.includes('satpam')||r.includes('keamanan')) return 'look';
  if(r.includes('barista')) return 'barista';
  if(r.includes('koki')) return 'cook';
  if(r.includes('penjahit')) return 'sew';
  if(r.includes('fotografer')) return 'photo';
  if(r.includes('gudang')||r.includes('packing')||r.includes('pengiriman')) return 'carry';
  if(r.includes('kasir')) return 'cashier';
  if(r.includes('penjual')||r.includes('pramuniaga')||r.includes('pelayan')||r.includes('account')) return 'serve';
  if(r.includes('pemasaran')||r.includes('sosmed')||r.includes('marketplace')||r.includes('delivery')) return 'phone';
  if(r.includes('desainer')||r.includes('penulis')||r.includes('programmer')||r.includes('editor')||
     r.includes('admin')||r.includes('customer')||r.includes('keuangan')||r.includes('sdm')||
     r.includes('operasional')||r.includes('qc')) return 'type';
  if(r.includes('pemilik')||r.includes('direktur')) return 'walk';
  if(r.includes('melihat')||r.includes('atrium')||r.includes('bawah')) return 'look';
  if(r.includes('lift')) return 'lift';
  if(r.includes('tangga')) return 'stair';
  return 'idle';
}

// ---------- Animasi pekerja halus (prinsip masjavas-animasi-cerita) ----------
// Easing + damping: pose dihitung sebagai target, lalu sendi mengejar target
// secara eksponensial per frame -> tidak ada gerakan patah/linear.
const smooth01=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const easeInOut=x=>smooth01(x);
const damp=(cur,target,rate,dt)=>cur+(target-cur)*(1-Math.exp(-rate*dt));
const dampAngle=(cur,target,rate,dt)=>{let d=(target-cur)%(Math.PI*2);
  if(d>Math.PI)d-=Math.PI*2; if(d<-Math.PI)d+=Math.PI*2;
  return cur+d*(1-Math.exp(-rate*dt));};
const hash01=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
// Pulsa halus 0..1..0 untuk sip/telepon: naik-turun ber-easing, bukan sinus kasar
const pulse=(tt,period,duty=.5)=>{const u=((tt%period)+period)%period/period;
  return u<duty?easeInOut(u/duty):easeInOut(1-(u-duty)/(1-duty));};


// ---------- Pekerja Rocketbox (Microsoft, MIT) ----------
// 17 avatar low vendored offline di assets/rocketbox/ (11 Business + 6 profesi),
// animasi bersama pria/wanita. Figur prosedural lama tetap jadi fallback:
// tampil duluan, diganti GLB begitu termuat; bila GLB gagal / ?figur=prosedural,
// prosedural tetap dipakai. Lisensi: THIRD_PARTY_NOTICES.md.
const RB_DIR = new URL('../assets/rocketbox/', import.meta.url).href;
const RB_BUSINESS = {
  female:['Business_Female_01','Business_Female_02','Business_Female_03','Business_Female_04'],
  male:['Business_Male_01','Business_Male_02','Business_Male_03','Business_Male_04',
        'Business_Male_05','Business_Male_06','Business_Male_07'],
};
const RB_FEMALE_NAMES = new Set(['Bina','Citra','Eka','Sari','Fani','Intan','Sinta','Jihan','Kiki',
  'Lala','Nadia','Rani','Mira','Nina','Putri','Dewi','Laras','Umi','Maya','Wati','Xena','Zahra','Tamu']);
const RB_CLIPS = { // aktivitas -> [klip utama, klip selingan?]
  type:['sit_table_idle'], sew:['sit_table_idle'], coffee:['sit_chair_idle'],
  saw:['work_table'], chisel:['work_table'], barista:['work_table'], cook:['work_table'],
  cashier:['talk','listen'], serve:['walk'], carry:['walk'], walk:['walk'], stair:['walk'],
  phone:['phone_talk','phone_text'], photo:['phone_text'],
  look:['idle_look_around','idle'], lift:['idle_breathe','listen'],
  idle:['idle','idle_look_around'],
};
const rbEnabled = new URLSearchParams(location.search).get('figur') !== 'prosedural';
const rbLoader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const rbAnimCache = {};
let rbGen = 0, rbCounters = {female:0, male:0};
let rbStats = {loaded:0, failed:0, pending:0, avatars:{}, clips:{}};
function rbSexOf(p,i){ return RB_FEMALE_NAMES.has(p.name) ? 'female' : (p.name==='Nama Baru' ? (i%2?'female':'male') : 'male'); }
// ---- Tint pakaian Rocketbox per orang (v37) ----
// Material *_body = pakaian (+ kulit tangan di atlas yang sama); *_head dan
// *_opacity (rambut/wajah) TIDAK disentuh. Tekstur jas nyaris hitam sehingga
// tint multiply biasa tak terlihat: shader mengganti warna netral (jas gelap
// + kemeja terang) dengan warna pakaian per orang sambil menjaga luminansi
// lipatan, kulit (r>>b) dan warna jenuh (dasi) dipertahankan. force=true
// untuk seragam satpam/barista: warna jenuh ikut diwarnai (pola tetap).
function rbTintClothes(root, hex, force) {
  const tint = new THREE.Color(hex);
  if (typeof hex === 'string') tint.offsetHSL(0, -0.28, -0.10);
  root.traverse((o) => {
    if (!o.isMesh) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    const out = mats.map((m) => {
      if (!/_body$/i.test(m.name || '')) return m;
      const c = m.clone();
      c.onBeforeCompile = (sh) => {
        sh.uniforms.uTint = { value: tint };
        sh.uniforms.uForce = { value: force ? 1 : 0 };
        sh.fragmentShader = 'uniform vec3 uTint;\nuniform float uForce;\n' +
          sh.fragmentShader.replace('#include <map_fragment>', `
#include <map_fragment>
{
  vec3 tc = diffuseColor.rgb;
  float mx = max(tc.r, max(tc.g, tc.b));
  float mn = min(tc.r, min(tc.g, tc.b));
  float lum = dot(tc, vec3(0.299, 0.587, 0.114));
  float skin = smoothstep(0.05, 0.16, tc.r - tc.b) * smoothstep(0.10, 0.28, tc.r)
    * smoothstep(0.16, 0.34, tc.g / max(tc.r, 0.001));
  float colored = smoothstep(0.08, 0.20, mx - mn) * (1.0 - skin) * (1.0 - uForce);
  vec3 suit = uTint * clamp(1.12 + 7.0 * lum, 1.12, 1.70)
    * mix(0.18, 1.0, smoothstep(0.003, 0.030, lum)); // sepatu tetap gelap
  vec3 shirt = mix(uTint, vec3(1.0), 0.62 - 0.57 * uForce) * clamp(0.72 + 0.5 * lum, 0.72, 1.12);
  vec3 cloth = mix(suit, shirt, smoothstep(0.16, 0.42, lum));
  diffuseColor.rgb = mix(cloth, tc, max(skin, colored * 0.9));
}`);
      };
      c.customProgramCacheKey = () => 'rb-tint-v37';
      return c;
    });
    o.material = Array.isArray(o.material) ? out : out[0];
  });
}

function rbAvatarFor(p,i,act){
  const r=(p.role||'').toLowerCase(), sex=rbSexOf(p,i);
  if(r.includes('satpam')||r.includes('keamanan')) return ['Pilot_Male_01','male'];
  if(r.includes('tukang kayu')) return ['Wood_Male_01','male'];
  if(r.includes('ukir')||r.includes('finishing')) return ['Construction_Male_01','male'];
  if(r.includes('koki')) return ['Chef_Female_01','female'];
  if(r.includes('delivery')||r.includes('packing')||r.includes('gudang')||r.includes('pengiriman'))
    return ['Delivery_Male_01','male'];
  if(r.includes('pemilik')||r.includes('direktur'))
    return [sex==='female'?'Pilot_Female_01':'Pilot_Male_01', sex];
  const pool=RB_BUSINESS[sex], n=rbCounters[sex]++;
  if(n<pool.length) return [pool[n], sex];
  // pool bisnis habis (banyak nama sejenis): pakai profesi lain dulu agar tetap beda orang
  const overflow=sex==='female'?['Pilot_Female_01','Chef_Female_01']
                               :['Construction_Male_01','Wood_Male_01','Delivery_Male_01'];
  const k=n-pool.length;
  return k<overflow.length ? [overflow[k],sex] : [pool[k%pool.length],sex];
}
function rbAnims(sex){
  if(!rbAnimCache[sex])
    rbAnimCache[sex]=rbLoader.loadAsync(RB_DIR+'rocketbox-anims-'+sex+'.glb')
      .then(g=>Object.fromEntries(g.animations.map(c=>[c.name,c])));
  return rbAnimCache[sex];
}
function rbInPlace(clip){ // jalan di tempat: bekukan XZ pelvis, grup yang berpindah
  const c=clip.clone();
  for(const tr of c.tracks) if(/Pelvis.*\.position$/i.test(tr.name)){
    const v=tr.values,x0=v[0],z0=v[2];
    for(let i=0;i<v.length;i+=3){ v[i]=x0; v[i+2]=z0; }
  }
  return c;
}
function rbDeskProp(themeColor){ // meja+monitor+kursi skala meter untuk pekerja duduk-mengetik
  const g=new THREE.Group();
  g.add(box(1.35,.05,.62,M.teak,0,.74,.66));
  for(const [x,z] of [[-.6,.42],[.6,.42],[-.6,.9],[.6,.9]]) g.add(box(.05,.72,.05,M.blackMetal,x,.36,z));
  g.add(box(.58,.37,.03,M.blackMetal,-.08,1.06,.84));
  const scr=mesh(new THREE.PlaneGeometry(.52,.31),
    new THREE.MeshStandardMaterial({map:screenTexture('Kerja',['Dokumen terbuka','Target hari ini ✓'],themeColor),
      emissive:'#ffffff',emissiveIntensity:.35}),-.08,1.06,.822);
  scr.rotation.y=Math.PI; g.add(scr);
  g.add(box(.06,.24,.06,M.blackMetal,-.08,.88,.86));
  g.add(box(.46,.02,.17,M.blackMetal,-.05,.775,.55));            // keyboard
  g.add(cyl(.045,.038,.09,M.white,.42,.81,.6,12));               // cangkir
  g.add(box(.48,.05,.46,mat('#2b3442',.85),0,.46,-.02));         // kursi
  const bk=box(.48,.56,.05,mat('#2b3442',.85),0,.84,-.28); bk.rotation.x=.08; g.add(bk);
  g.add(cyl(.03,.03,.44,M.chrome,0,.22,-.02,10));
  g.add(cyl(.3,.34,.04,M.blackMetal,0,.03,-.02,18));
  return g;
}
async function attachRocketbox(rec){
  if(!rbEnabled) return;
  const gen=rbGen, [avatarId,sex]=rbAvatarFor(rec.p,rec.i,rec.act);
  rbStats.pending++;
  try{
    const [anims,gltf]=await Promise.all([rbAnims(sex),
      rbLoader.loadAsync(RB_DIR+avatarId+'.low.glb')]);
    if(gen!==rbGen) return; // scene sudah dibangun ulang; buang hasil basi
    const root=gltf.scene;
    root.scale.setScalar(1.19); // grup orang diskala .84 oleh pemanggil -> tinggi akhir ~1,7 m
    const morphs=[], bones={forearm:[],hand:[],finger:[]};
    root.traverse(o=>{
      if(o.isMesh){ o.castShadow=true; o.frustumCulled=false;
        for(const m of (Array.isArray(o.material)?o.material:[o.material]))
          if(m.transparent){ m.alphaTest=.02; o.renderOrder=2; } // hair cards
        if(o.morphTargetDictionary) morphs.push(o);
      }
      if(o.isBone){
        if(/Forearm$/.test(o.name)) bones.forearm.push(o);
        else if(/Hand$/.test(o.name)) bones.hand.push(o);
        else if(/Finger\d$/.test(o.name)) bones.finger.push({bone:o,base:o.quaternion.clone()});
      }
    });
    rbTintClothes(root, rec.p.color,
      /satpam|keamanan|barista|koki/i.test(rec.p.role||''));
    rec.g.add(root);
    if(rec.act==='type'||rec.act==='sew'){
      const desk=rbDeskProp(rec.p.color); desk.scale.setScalar(1.19); rec.g.add(desk);
    }
    const clipNames=RB_CLIPS[rec.act]||RB_CLIPS.idle;
    const mixer=new THREE.AnimationMixer(root);
    rec.actions=clipNames.filter(n=>anims[n]).map(n=>{
      const clip=(n==='walk'||n==='stroll')?rbInPlace(anims[n]):anims[n];
      const a=mixer.clipAction(clip);
      a.timeScale=rec.speed*(rec.act==='walk'||rec.act==='carry'||rec.act==='serve'||rec.act==='stair'?1.12:1);
      return a;
    });
    if(!rec.actions.length) throw new Error('klip tidak ada: '+clipNames.join(','));
    rec.actionIdx=0;
    const first=rec.actions[0];
    first.time=(hash01(rec.i+7)*first.getClip().duration)%first.getClip().duration; // fase beda per orang
    first.play();
    rec.cycleEvery=8+hash01(rec.i+21)*5; rec.cycleT=hash01(rec.i+31)*rec.cycleEvery;
    rec.mixer=mixer; rec.rbRoot=root; rec.morphs=morphs; rec.bones=bones;
    rec.avatarId=avatarId; rec.clipName=clipNames[0];
    if(rec.body) rec.body.visible=false;                       // prosedural jadi fallback saja
    rec.g.traverse(o=>{ if(o.userData.rbProp) o.visible=false; });
    rbStats.loaded++; rbStats.avatars[avatarId]=(rbStats.avatars[avatarId]||0)+1;
    rbStats.clips[rec.clipName]=(rbStats.clips[rec.clipName]||0)+1;
  }catch(err){
    if(gen===rbGen){ rbStats.failed++; console.warn('Rocketbox gagal, pakai figur prosedural:',avatarId,err); }
  }finally{ if(gen===rbGen) rbStats.pending--; }
}
function rbSetMorph(rec,name,value){
  for(const o of rec.morphs){ const i=o.morphTargetDictionary[name];
    if(i!==undefined) o.morphTargetInfluences[i]=value; }
}
function rbUpdate(rec,t,dt){
  // selingan klip (bicara<->mendengar, telepon<->ketik, idle<->tengok) crossfade halus
  if(rec.actions?.length>1){
    rec.cycleT+=dt;
    if(rec.cycleT>=rec.cycleEvery){
      rec.cycleT=0;
      const from=rec.actions[rec.actionIdx];
      rec.actionIdx=(rec.actionIdx+1)%rec.actions.length;
      const to=rec.actions[rec.actionIdx];
      to.reset().setEffectiveWeight(1).play(); from.crossFadeTo(to,.7,false);
    }
  }
  rec.mixer.update(dt);
  // kedip + senyum tipis berkala, sesudah mixer agar tidak ditimpa trek wajah klip
  const cyc=(t+rec.phase*3)%(rec.blink||3.4);
  const lid=cyc<.16?Math.sin(cyc/.16*Math.PI):0;
  rbSetMorph(rec,'AK_09_EyeBlinkLeft',lid); rbSetMorph(rec,'AK_10_EyeBlinkRight',lid);
  const smile=.22+.16*Math.sin(t*.45+rec.phase);
  rbSetMorph(rec,'AK_44_MouthSmileLeft',smile); rbSetMorph(rec,'AK_45_MouthSmileRight',smile);
  if(rec.act==='talk'||rec.clipName==='talk')
    rbSetMorph(rec,'AK_25_JawOpen',Math.max(0,Math.sin(t*6.2+rec.phase*4))*.14);
  // gerakan ketik prosedural: lengan bawah + tangan + jari, ritme beda per orang
  if(rec.act==='type'||rec.act==='sew'){
    const f=(rec.act==='sew'?3.4:6.1)*rec.speed, tt=t*f+rec.phase*5;
    rec.bones.forearm.forEach((b,k)=>{ b.rotation.x+=Math.sin(tt+k*Math.PI)*.045; });
    rec.bones.hand.forEach((b,k)=>{ b.rotation.x+=Math.cos(tt*1.31+k*Math.PI)*.07; });
    rec.bones.finger.forEach(({bone,base},k)=>{
      bone.quaternion.copy(base);
      bone.rotateX(Math.max(0,Math.sin(tt*1.7+k*1.93))*.38);
    });
  }
}

function makePerson(p,i){
  const g=new THREE.Group(); const body=new THREE.Group(); g.add(body);
  const shirtC=new THREE.Color(p.color); shirtC.offsetHSL(0,-.30,-.03);
  const shirt=mat('#'+shirtC.getHexString(),.8), pants=mat(['#26303e','#3b2f2a','#1f2937','#374151'][i%4],.85);
  const skin=mat(SKIN[i%5],.55), hairM=mat(HAIR[i%5],.9);
  const vestC=new THREE.Color(p.color); vestC.offsetHSL(0,-.15,-.22);
  const vest=mat('#'+vestC.getHexString(),.85);
  const legs=[],arms=[],elbows=[],knees=[],eyes=[];
  for(const sd of [-1,1]){
    // Kaki dua segmen: paha + betis (lutut) + sepatu
    const leg=new THREE.Group(); leg.position.set(sd*.12,.86,0);
    leg.add(cyl(.082,.068,.44,pants,0,-.22,0,10));
    const knee=new THREE.Group(); knee.position.y=-.44; leg.add(knee);
    knee.add(cyl(.062,.052,.4,pants,0,-.2,0,10));
    knee.add(box(.12,.07,.29,M.blackMetal,0,-.415,.05));
    body.add(leg); legs.push(leg); knees.push(knee);
    // Lengan dua segmen: lengan atas (baju) + siku + lengan bawah (kulit/baju)
    const arm=new THREE.Group(); arm.position.set(sd*.315,1.47,0);
    arm.add(cyl(.062,.055,.34,shirt,0,-.17,0,10));
    const elbow=new THREE.Group(); elbow.position.y=-.34; arm.add(elbow);
    elbow.add(cyl(.048,.042,.3,skin,0,-.15,0,10));
    elbow.add(sph(.058,skin,0,-.33,0));
    arm.rotation.z=sd*.12; elbow.rotation.x=-.18;
    body.add(arm); arms.push(arm); elbows.push(elbow);
  }
  const torsoG=new THREE.Group(); torsoG.position.y=.86; body.add(torsoG);
  const torso=cyl(.215,.27,.72,shirt,0,.35,0,18); torso.scale.z=.76; torsoG.add(torso);
  const sh=sph(.24,shirt,0,.66,0); sh.scale.set(1.28,.52,.78); torsoG.add(sh);
  // Rupa profesional: rompi/vest depan + kerah + ikat pinggang
  const vestMesh=box(.34,.5,.05,vest,0,.36,.185); vestMesh.rotation.x=.04; torsoG.add(vestMesh);
  torsoG.add(cyl(.13,.16,.09,vest,0,.72,0,14));                    // kerah
  torsoG.add(cyl(.275,.285,.07,M.blackMetal,0,.02,0,18));          // belt
  const headG=new THREE.Group(); headG.position.y=.78; torsoG.add(headG);
  headG.add(cyl(.06,.07,.13,skin,0,.0,0,10));
  const skull=sph(.205,skin,0,.24,0); skull.scale.set(.92,1.05,.96); headG.add(skull);
  headG.add(mesh(new THREE.SphereGeometry(.218,22,14,0,Math.PI*2,0,Math.PI*.56),hairM,0,.285,-.02));
  if(i%3===1) headG.add(sph(.095,hairM,0,.42,-.17));               // sanggul
  if(i%4===2){ const back=sph(.16,hairM,0,.12,-.15); back.scale.set(.85,1.5,.6); headG.add(back); } // rambut panjang
  for(const sd of [-1,1]){                                          // mata (kedip)
    const eye=sph(.021,M.blackMetal,sd*.072,.26,.185); eye.castShadow=false;
    headG.add(eye); eyes.push(eye);
  }
  const blob=mesh(new THREE.CircleGeometry(.4,20),new THREE.MeshBasicMaterial({color:'#000000',transparent:true,opacity:.2,depthWrite:false}),0,.015,0);
  blob.rotation.x=-Math.PI/2; blob.castShadow=false; blob.receiveShadow=false; g.add(blob);
  const ring=mesh(new THREE.RingGeometry(.42,.53,28),
    new THREE.MeshBasicMaterial({color:p.color,transparent:true,opacity:.6,depthWrite:false}),0,.012,0);
  ring.rotation.x=-Math.PI/2; ring.castShadow=false; ring.receiveShadow=false; g.add(ring);
  const tagC=new THREE.Color(p.color); tagC.offsetHSL(0,0,-.18);
  const tag=labelSprite(p.name,{size:40,scale:.82,bg:'#'+tagC.getHexString()}); tag.position.y=2.42; g.add(tag);
  const role=labelSprite(p.role,{size:29,bg:'rgba(255,255,255,.92)',fg:'#1e293b',scale:.58}); role.position.y=2.12; g.add(role);
  const act=activityOf(p.role);
  if(act==='carry'){
    const bx=box(.52,.42,.42,mat('#c68b4e',.9),0,1.04,.42); bx.userData.rbProp=true; g.add(bx);
    const lid2=box(.54,.04,.16,mat('#8a5a24',.9),0,1.26,.42); lid2.userData.rbProp=true; g.add(lid2);
  }
  if(act==='phone'){ const ph=box(.05,.16,.02,M.blackMetal,.27,1.72,.1); ph.userData.rbProp=true; g.add(ph); }
  if(act==='photo'){ const cm=box(.24,.15,.12,M.blackMetal,0,1.66,.28); cm.userData.rbProp=true; g.add(cm); }
  const rec={g,body,p,i,phase:i*1.37,act,arms,legs,elbows,knees,eyes,head:headG,torso:torsoG,
    baseX:null,baseZ:null,baseRot:0,speed:.86+hash01(i+3)*.32,blink:2.4+hash01(i+11)*2.2,headLag:0};
  animated.push(rec); attachRocketbox(rec);
  return g;
}
function makeChair(cushion='#2b3442',frame=M.teakDark){
  const g=new THREE.Group();
  const seat=box(.54,.09,.52,mat(cushion,.85),0,.5,0); g.add(seat);
  const back=box(.52,.62,.08,mat(cushion,.85),0,.92,.27); back.rotation.x=.1; g.add(back);
  g.add(box(.56,.05,.05,frame,0,1.24,.3));
  g.add(cyl(.035,.035,.42,M.chrome,0,.27,0,10));
  for(let i=0;i<5;i++){ const a=i/5*Math.PI*2;
    const leg=box(.34,.04,.06,M.blackMetal,Math.cos(a)*.17,.06,Math.sin(a)*.17); leg.rotation.y=-a; g.add(leg);
    g.add(sph(.045,M.blackMetal,Math.cos(a)*.33,.045,Math.sin(a)*.33));
  }
  return g;
}
function makeDesk(theme,wood=M.teak){
  const g=new THREE.Group();
  g.add(box(1.85,.09,.9,wood,0,.76,0));
  g.add(box(1.7,.05,.78,M.teakDark,0,.69,0));
  for(const [x,z] of [[-.84,-.38],[.84,-.38],[-.84,.38],[.84,.38]])
    g.add(box(.06,.72,.06,M.blackMetal,x,.36,z));
  const mon=box(.68,.43,.035,M.blackMetal,-.18,1.13,-.2); g.add(mon);
  const scr=mesh(new THREE.PlaneGeometry(.62,.37),
    new THREE.MeshStandardMaterial({map:screenTexture('Dashboard',['Penjualan naik 18%','Pesanan hari ini: 42','Stok aman ✓'],theme),emissive:'#ffffff',emissiveMap:screenTexture('Dashboard',['Penjualan naik 18%','Pesanan hari ini: 42','Stok aman ✓'],theme),emissiveIntensity:.55}),
    -.18,1.13,-.18);
  g.add(scr);
  g.add(box(.07,.3,.07,M.blackMetal,-.18,.92,-.22));
  g.add(box(.52,.025,.19,M.blackMetal,-.18,.82,.08));              // keyboard
  g.add(box(.34,.42,.72,wood,.68,.42,0));                          // laci
  g.add(box(.2,.03,.03,M.chrome,.68,.58,.38));
  const lampArm=cyl(.02,.02,.5,M.blackMetal,.78,1.05,-.3,8); lampArm.rotation.z=.5; g.add(lampArm);
  g.add(sph(.07,M.ledWarm,.66,1.28,-.3));
  const paper=box(.3,.012,.42,M.white,.28,.815,.12); paper.rotation.y=.25; g.add(paper);
  const catalog=box(.26,.03,.36,mat(theme,.7),.55,.82,-.18); catalog.rotation.y=-.3; g.add(catalog);
  g.add(cyl(.05,.04,.09,M.white,.05,.85,.28,12));
  g.add(cyl(.045,.045,.012,mat('#3b2412',.4),.05,.9,.28,12));
  const chair=makeChair(); chair.position.set(-.15,0,.85); chair.rotation.y=Math.PI; g.add(chair);
  return g;
}
function makeSofa(fabric='#7c5a3a',frame=M.teakDark,w=2.5){
  const g=new THREE.Group(), fm=mat(fabric,.95);
  g.add(box(w,.34,1.02,frame,0,.3,0));
  for(const s of [-1,1]){
    g.add(box(w/2-.14,.24,.88,fm,s*w/4,.58,.02));
    const bk=box(w/2-.14,.58,.2,fm,s*w/4,.94,-.4); bk.rotation.x=-.12; g.add(bk);
    g.add(box(.18,.34,1.0,frame,s*(w/2-.05),.68,0));               // lengan jati
    g.add(box(.09,.3,.09,frame,s*(w/2-.18),.15,.4));
    g.add(box(.09,.3,.09,frame,s*(w/2-.18),.15,-.4));
  }
  g.add(box(.42,.42,.14,mat('#d97706',.95),-.62,.82,-.28));
  g.add(box(.42,.42,.14,mat('#f5e6cf',.95),.62,.82,-.28));
  return g;
}
function makeShelf(wood=M.teak,w=2.1,h=2.2,items=true){
  const g=new THREE.Group();
  for(const s of [-1,1]) g.add(box(.08,h,.44,wood,s*(w/2-.04),h/2,0));
  const cols=['#8a6a48','#a16207','#6d7f6a','#7a5c48','#54606e','#96613a','#7f6a55','#5b7a8a'];
  for(let r=0;r<4;r++){
    const y=.18+r*(h-.3)/3;
    g.add(box(w,.06,.46,wood,0,y,0));
    if(items) for(let i=0;i<5;i++){
      const ih=.26+((i+r)%3)*.09;
      g.add(box(.24,ih,.3,mat(cols[(i+r*3)%8],.8),-w/2+.32+i*(w-.6)/4,y+ih/2+.03,0));
    }
  }
  g.add(box(w,.08,.48,M.teakDark,0,h+.02,0));
  return g;
}
function makePlant(scale=1,pot=M.teakDark){
  const g=new THREE.Group();
  g.add(cyl(.26,.2,.46,pot,0,.23,0,16));
  g.add(cyl(.035,.05,.75,mat('#5b4632',.9),0,.78,0,8));
  for(let i=0;i<9;i++){
    const a=i/9*Math.PI*2, leaf=sph(.3,i%2?M.leaf:M.leafDark,Math.cos(a)*.3,1.28+(i%3)*.17,Math.sin(a)*.3);
    leaf.scale.set(1,.55,.62); leaf.rotation.y=-a; leaf.rotation.z=.5; g.add(leaf);
  }
  const top=sph(.34,M.leaf,0,1.62,0); top.scale.y=.8; g.add(top);
  g.scale.setScalar(scale);
  return g;
}
function makeCounter(theme,wood=M.teak,label='KASIR'){
  const g=new THREE.Group();
  g.add(box(2.3,1.08,.78,wood,0,.54,0));
  g.add(box(2.46,.08,.92,M.white,0,1.12,0));
  for(let i=0;i<9;i++) g.add(box(.09,.92,.04,M.teakDark,-.95+i*.24,.54,.41)); // bilah jati
  const sign=labelSprite(label,{size:44,bg:theme,scale:.95}); sign.position.set(0,1.62,0); g.add(sign);
  g.add(box(.5,.36,.04,M.blackMetal,.62,1.42,-.12));
  g.add(box(.44,.3,.02,mat(theme,.4),.62,1.42,-.09));
  return g;
}
function pendant(x,y,z,shade='#171a1f'){
  const g=new THREE.Group();
  g.add(cyl(.015,.015,.75,M.blackMetal,0,.38,0,6));
  g.add(cyl(.09,.24,.26,mat(shade,.5),0,-.05,0,20));
  g.add(sph(.075,M.ledWarm,0,-.2,0));
  g.position.set(x,y,z); return g;
}


function makeSeatedPerson(p,i){
  const g=new THREE.Group(); const body=new THREE.Group(); g.add(body);
  const arms=[],elbows=[],eyes=[];
  const shirtC=new THREE.Color(p.color); shirtC.offsetHSL(0,-.30,-.03);
  const shirt=mat('#'+shirtC.getHexString(),.82), pants=mat('#2c333e',.85), skin=mat(SKIN[i%5],.6);
  const chair=makeWoodChair('#7a5a3c'); g.add(chair);
  for(const sd of [-1,1]){
    const thigh=cyl(.085,.075,.46,pants,sd*.13,.5,.24,10); thigh.rotation.x=Math.PI/2.15; body.add(thigh);
    body.add(cyl(.07,.06,.46,pants,sd*.13,.24,.44,10));
    body.add(box(.13,.07,.3,M.blackMetal,sd*.13,.035,.52));
    const arm=new THREE.Group(); arm.position.set(sd*.315,1.26,.05);
    arm.add(cyl(.06,.052,.3,shirt,0,-.15,0,10));
    const elbow=new THREE.Group(); elbow.position.y=-.3; arm.add(elbow);
    elbow.add(cyl(.047,.041,.27,skin,0,-.135,0,10));
    elbow.add(sph(.056,skin,0,-.3,0));
    arm.rotation.x=.55; arm.rotation.z=sd*.14; elbow.rotation.x=-.5;
    body.add(arm); arms.push(arm); elbows.push(elbow);
  }
  const torsoG=new THREE.Group(); torsoG.position.set(0,.62,.02); torsoG.rotation.x=.06; body.add(torsoG);
  const torso=cyl(.215,.27,.7,shirt,0,.36,0,18); torso.scale.z=.76; torsoG.add(torso);
  const sh=sph(.24,shirt,0,.67,0); sh.scale.set(1.28,.52,.78); torsoG.add(sh);
  const vestC=new THREE.Color(p.color); vestC.offsetHSL(0,-.15,-.22);
  torsoG.add(box(.34,.48,.05,mat('#'+vestC.getHexString(),.85),0,.37,.185));
  const headG=new THREE.Group(); headG.position.set(0,.78,.03); torsoG.add(headG);
  headG.add(cyl(.06,.07,.13,skin,0,0,0,10));
  const skull=sph(.205,skin,0,.24,0); skull.scale.set(.92,1.05,.96); headG.add(skull);
  headG.add(mesh(new THREE.SphereGeometry(.218,22,14,0,Math.PI*2,0,Math.PI*.56),mat(HAIR[i%5],.9),0,.285,-.02));
  if(i%3===1) headG.add(sph(.095,mat(HAIR[i%5],.9),0,.42,-.17));
  for(const sd of [-1,1]){ const eye=sph(.021,M.blackMetal,sd*.072,.26,.185); eye.castShadow=false; headG.add(eye); eyes.push(eye); }
  const blob=mesh(new THREE.CircleGeometry(.45,20),new THREE.MeshBasicMaterial({color:'#000000',transparent:true,opacity:.2,depthWrite:false}),0,.015,.1);
  blob.rotation.x=-Math.PI/2; blob.castShadow=false; g.add(blob);
  const ring=mesh(new THREE.RingGeometry(.44,.55,28),
    new THREE.MeshBasicMaterial({color:p.color,transparent:true,opacity:.6,depthWrite:false}),0,.012,.1);
  ring.rotation.x=-Math.PI/2; ring.castShadow=false; ring.receiveShadow=false; g.add(ring);
  const tagC=new THREE.Color(p.color); tagC.offsetHSL(0,0,-.18);
  const tag=labelSprite(p.name,{size:40,scale:.8,bg:'#'+tagC.getHexString()}); tag.position.y=2.28; g.add(tag);
  const role=labelSprite(p.role,{size:29,bg:'rgba(255,255,255,.92)',fg:'#1e293b',scale:.56}); role.position.y=1.98; g.add(role);
  const cup=cyl(.05,.04,.09,M.white,0,-.34,.05,12); elbows[1].add(cup);
  const rec={g,body,p,i,phase:i*1.37,act:'coffee',arms,legs:[],elbows,knees:[],eyes,head:headG,torso:torsoG,baseX:null,baseZ:null,baseRot:0,speed:.86+hash01(i+3)*.32,blink:2.4+hash01(i+11)*2.2,headLag:0};
  animated.push(rec); attachRocketbox(rec);
  return g;
}
function coffeeShopProps(theme){
  const g=new THREE.Group();
  // Meja bar terbuka + mesin kopi + cangkir + etalase pastry
  g.add(box(3.6,1.06,.85,M.teak,-.6,.53,-1.15));
  g.add(box(3.8,.08,1.0,M.teakDark,-.6,1.1,-1.15));
  for(let i=0;i<12;i++) g.add(box(.1,.9,.04,M.teakDark,-2.15+i*.29,.53,-.7));
  const machine=box(.95,.62,.62,M.chrome,-1.55,1.46,-1.25); g.add(machine);
  g.add(box(.8,.14,.5,M.blackMetal,-1.55,1.83,-1.25));
  g.add(cyl(.05,.05,.2,M.blackMetal,-1.75,1.22,-.98,10));
  g.add(cyl(.05,.05,.2,M.blackMetal,-1.35,1.22,-.98,10));
  for(let i=0;i<5;i++){ g.add(cyl(.055,.045,.09,M.white,-.75+i*.24,1.19,-.95,12));
    g.add(cyl(.05,.05,.012,mat('#3b2412',.4),-.75+i*.24,1.24,-.95,12)); }
  const pastry=box(1.05,.5,.6,M.glassDark,.75,1.4,-1.2); pastry.castShadow=false; g.add(pastry);
  g.add(box(1.1,.06,.66,M.teakDark,.75,1.14,-1.2));
  for(let i=0;i<4;i++) g.add(sph(.11,mat(['#d9a05b','#b97a3f','#e8c07a','#a8642f'][i],.8),.42+i*.24,1.28,-1.2));
  // Papan menu kopi
  const menu=mesh(new THREE.PlaneGeometry(2.5,1.45),
    new THREE.MeshStandardMaterial({map:screenTexture('COFFEE SHOP',['Espresso ....... 18rb','Cappuccino ..... 25rb','Kopi Tubruk .... 15rb','Croissant ...... 20rb'],'#92400e'),emissive:'#ffffff',emissiveMap:screenTexture('COFFEE SHOP',['Espresso ....... 18rb','Cappuccino ..... 25rb','Kopi Tubruk .... 15rb','Croissant ...... 20rb'],'#92400e'),emissiveIntensity:.45}),
    -.6,2.35,-1.85);
  g.add(menu); g.add(box(2.62,1.57,.06,M.teakDark,-.6,2.35,-1.92));
  const sign=labelSprite('☕ Coffee Shop',{size:44,bg:'#5b3a1e',scale:1.0});
  sign.position.set(-.6,3.25,-1.5); g.add(sign);
  // Meja-kursi santai + sofa + tanaman + lampu gantung
  for(const [tx,tz] of [[-2.2,.75],[.1,.95],[2.35,.7]]){
    g.add(cyl(.55,.55,.06,M.teak,tx,.74,tz,24));
    g.add(cyl(.05,.08,.72,M.blackMetal,tx,.37,tz,10));
    for(const a of [.6,2.7,4.6]){
      const ch=makeWoodChair('#8a6a48'); ch.position.set(tx+Math.sin(a)*.88,0,tz+Math.cos(a)*.88);
      ch.rotation.y=a+Math.PI; g.add(ch);
    }
    g.add(cyl(.05,.04,.09,M.white,tx-.16,.82,tz+.1,12));
    g.add(cyl(.05,.04,.09,M.white,tx+.2,.82,tz-.12,12));
    g.add(pendant(tx,3.0,tz,'#5b3a1e'));
  }
  const sofa=makeSofa('#6d7f6a',M.teakDark,2.3); sofa.position.set(2.5,0,-.9); sofa.rotation.y=-.5; g.add(sofa);
  const pl=makePlant(1.05); pl.position.set(-3.1,0,-.6); g.add(pl);
  const pl2=makePlant(.9); pl2.position.set(3.3,0,1.6); g.add(pl2);
  const rug=box(6.6,.03,3.4,mat('#7a5c40',1),0,.02,.35); rug.castShadow=false; g.add(rug);
  return g;
}

// ---------- Properti identitas tiap preset ----------
function identityProps(kind, roomName, theme){
  const g=new THREE.Group(), rn=(roomName||'').toLowerCase();
  if(rn.includes('coffee')){ g.add(coffeeShopProps(theme)); }
  else if(kind==='furniture'){
    if(rn.includes('bengkel')||rn.includes('tukang')){
      const bench=new THREE.Group();
      bench.add(box(3,.14,1.15,M.teak,0,.88,0));
      for(const [x,z] of [[-1.35,-.45],[1.35,-.45],[-1.35,.45],[1.35,.45]]) bench.add(box(.12,.84,.12,M.teakDark,x,.42,z));
      bench.add(box(1.5,.1,.34,M.teakDark,-.4,1.0,0));             // papan di meja kerja
      bench.add(cyl(.16,.16,.06,M.chrome,.95,1.12,0,24)).children;
      const saw=cyl(.17,.17,.03,M.chrome,.95,1.1,0,28); saw.rotation.x=Math.PI/2; bench.add(saw);
      bench.position.set(-1.2,0,-.6); g.add(bench);
      for(let i=0;i<4;i++){                                        // gelondongan jati
        const log=cyl(.24,.26,2.6,M.teakDark,2.5,.26+(i>1?.46:0),-.9+(i%2)*.52,14);
        log.rotation.z=Math.PI/2; g.add(log);
        const end=cyl(.23,.23,.03,mat('#d9b078',.8),1.18,.26+(i>1?.46:0),-.9+(i%2)*.52,14);
        end.rotation.z=Math.PI/2; g.add(end);
      }
      for(let i=0;i<5;i++){ const pl=box(2.4,.07,.4,M.teak,-2.4,.12+i*.09,1.5); pl.rotation.y=i*.04; g.add(pl); }
    } else if(rn.includes('gudang')||rn.includes('pengiriman')){
      const sh=makeShelf(M.teakDark,3.4,2.7,false); sh.position.set(-1.4,0,-1); g.add(sh);
      for(let i=0;i<6;i++){ const pl=box(2.6,.08,.42,M.teak,2.2,.15+i*.11,-.6); pl.rotation.y=(i%2?.05:-.04); g.add(pl); }
      g.add(box(1.1,1.5,.5,M.teak,2.6,.75,1.2));                   // lemari ukir
      g.add(box(.92,1.3,.04,M.teakDark,2.6,.78,.93));
    } else if(rn.includes('kasir')){
      g.add(makeCounter(theme,M.teak,'KASIR'));
      const sh=makeShelf(M.teak,1.8,2.0); sh.position.set(2.7,0,-.8); g.add(sh);
    } else if(rn.includes('kantor')||rn.includes('desain')){
      const d=makeDesk(theme); d.position.set(-1.6,0,-.4); g.add(d);
      const sh=makeShelf(M.teak,2.0,2.2); sh.position.set(2.4,0,-1.1); g.add(sh);
    } else { // showroom / galeri
      const sofa=makeSofa('#8a6a48',M.teakDark,2.9); sofa.position.set(-1.7,0,.5); g.add(sofa);
      g.add(box(1.5,.09,.75,M.teak,-1.7,.42,1.75));               // meja tamu jati
      for(const [x,z] of [[-2.35,1.5],[-1.05,1.5],[-2.35,2],[-1.05,2]]) g.add(box(.08,.42,.08,M.teakDark,x,.21,z));
      const rug=box(3.6,.03,2.4,mat('#7f1d2d',1),-1.7,.03,1.05); rug.castShadow=false; g.add(rug);
      g.add(box(1.25,2.15,.55,M.teak,2.3,1.08,-.9));               // lemari ukir Jepara
      g.add(box(1.05,1.9,.05,M.teakDark,2.3,1.1,-.6));
      for(const s of [-1,1]){ const knob=sph(.045,mat('#fbbf24',.35),2.3+s*.12,1.1,-.55); g.add(knob); }
      const sh=makeShelf(M.teak,1.9,2.1); sh.position.set(2.35,0,1.15); sh.rotation.y=-.5; g.add(sh);
      const chair=makeChair('#a16207',M.teakDark); chair.position.set(.7,0,1.5); chair.rotation.y=-.7; g.add(chair);
    }
  } else if(kind==='fashion'){
    if(rn.includes('kamar')||rn.includes('pas')||rn.includes('jahit')){
      g.add(box(1.5,2.5,.08,M.chrome,-1.6,1.25,-.8));
      g.add(box(1.34,2.34,.03,M.mirror,-1.6,1.25,-.75));          // cermin besar
      const man=new THREE.Group();
      man.add(cyl(.05,.05,1,M.chrome,0,.5,0,8));
      man.add(cyl(.2,.34,.95,mat('#f9a8d4',.8),0,1.5,0,16));
      man.add(sph(.18,mat('#f8fafc',.5),0,2.18,0));
      man.position.set(.8,0,-.4); g.add(man);
      const sofa=makeSofa('#fbcfe8',mat('#e7c8a9',.7),2.0); sofa.position.set(1.2,0,1.5); g.add(sofa);
    } else if(rn.includes('gudang')||rn.includes('pengiriman')||rn.includes('stok')){
      const sh=makeShelf(mat('#f3e2ee',.7),3.2,2.5); sh.position.set(-1.2,0,-1); g.add(sh);
      for(let i=0;i<4;i++) g.add(box(.85,.6,.65,mat(['#fce7f3','#e0e7ff','#fef3c7','#dcfce7'][i],.9),2.3,.32+(i>1?.64:0),-.6+(i%2)*.8));
    } else if(rn.includes('kasir')){
      g.add(makeCounter(theme,mat('#f7e8f1',.6),'KASIR'));
      const man=new THREE.Group();
      man.add(cyl(.05,.05,1,M.chrome,0,.5,0,8));
      man.add(cyl(.2,.36,1.0,mat('#db2777',.8),0,1.52,0,16));
      man.add(sph(.18,mat('#f8fafc',.5),0,2.22,0));
      man.position.set(2.6,0,.6); g.add(man);
    } else { // display + runway
      const runway=box(5.6,.07,1.35,mat('#fdf4ff',.35),0,.04,1.55); runway.castShadow=false; g.add(runway);
      for(let i=0;i<7;i++){ g.add(sph(.05,M.ledWarm,-2.6+i*.87,.1,.95)); g.add(sph(.05,M.ledWarm,-2.6+i*.87,.1,2.15)); }
      const cols=['#ef4444','#f59e0b','#22c55e','#3b82f6','#a855f7','#ec4899','#facc15','#14b8a6'];
      for(const rx of [-2.5,1.9]){
        for(const s of [-1,1]) g.add(cyl(.035,.035,1.85,M.chrome,rx+s*1.15,.93,-1,8));
        const bar=cyl(.03,.03,2.3,M.chrome,rx,1.83,-1,8); bar.rotation.z=Math.PI/2; g.add(bar);
        cols.forEach((c,i)=>g.add(box(.27,.95,.07,mat(c,.85),rx-.98+i*.28,1.32,-1)));
      }
      const man=new THREE.Group();
      man.add(cyl(.05,.05,1,M.chrome,0,.5,0,8));
      man.add(cyl(.2,.38,1.05,mat('#7c3aed',.8),0,1.55,0,16));
      man.add(sph(.18,mat('#f8fafc',.5),0,2.28,0));
      man.position.set(-.3,0,-.2); g.add(man);
    }
  } else if(kind==='kuliner'){
    if(rn.includes('dapur')||rn.includes('koki')){
      g.add(box(4.4,.95,.95,M.chrome,-.4,.48,-1.1));              // counter dapur
      g.add(box(4.5,.07,1.0,M.blackMetal,-.4,1.0,-1.1));
      for(let i=0;i<4;i++){ g.add(cyl(.21,.21,.04,M.blackMetal,-1.9+i*.85,1.05,-1.1,20));
        const pot=cyl(.19,.17,.24,M.chrome,-1.9+i*.85,1.18,-1.1,18); if(i%2) g.add(pot); }
      g.add(box(3.6,.08,.6,M.chrome,-.4,2.15,-1.35));
      for(let i=0;i<6;i++) g.add(cyl(.11,.11,.3,mat(['#dc2626','#f59e0b','#22c55e'][i%3],.7),-1.9+i*.6,2.35,-1.35,12));
      g.add(box(1.1,2.1,.85,M.chrome,2.9,1.05,-.9));               // kulkas
      g.add(box(.05,.7,.05,M.blackMetal,2.42,1.25,-.45));
    } else if(rn.includes('kasir')){
      g.add(makeCounter(theme,M.teak,'KASIR'));
      const menu=mesh(new THREE.PlaneGeometry(2.6,1.6),
        new THREE.MeshStandardMaterial({map:screenTexture('MENU HARI INI',['Nasi Campur .... 25rb','Ayam Bakar ..... 32rb','Soto Ayam ...... 22rb','Es Teh ......... 8rb'],'#dc2626'),emissive:'#ffffff',emissiveMap:screenTexture('MENU HARI INI',['Nasi Campur .... 25rb','Ayam Bakar ..... 32rb','Soto Ayam ...... 22rb','Es Teh ......... 8rb'],'#dc2626'),emissiveIntensity:.5}),
        -2.6,1.9,-1.2);
      g.add(menu); g.add(box(2.72,1.72,.06,M.blackMetal,-2.6,1.9,-1.26));
    } else { // area makan / keluarga
      for(const [tx,tz] of [[-2.4,-.9],[.2,-1],[2.7,-.8],[-1.1,1.5],[1.7,1.5]]){
        g.add(cyl(.62,.62,.07,M.teak,tx,.78,tz,26));
        g.add(cyl(.06,.09,.76,M.blackMetal,tx,.39,tz,10));
        for(const a of [.4,2.5,4.4]){
          const ch=makeChair('#991b1b',M.teakDark);
          ch.position.set(tx+Math.sin(a)*.95,0,tz+Math.cos(a)*.95); ch.rotation.y=a+Math.PI; ch.scale.setScalar(.92); g.add(ch);
        }
        g.add(cyl(.16,.13,.05,M.white,tx-.2,.85,tz+.12,16));
        g.add(cyl(.16,.13,.05,M.white,tx+.24,.85,tz-.1,16));
        g.add(pendant(tx,3.05,tz,'#7f1d1d'));
      }
    }
  } else if(kind==='agensi'){
    if(rn.includes('klien')||rn.includes('resepsionis')){
      const sofa=makeSofa('#4c1d95',M.blackMetal,2.8); sofa.position.set(-1.4,0,.9); g.add(sofa);
      const sofa2=makeSofa('#1e3a8a',M.blackMetal,2.2); sofa2.position.set(2.2,0,.4); sofa2.rotation.y=-Math.PI/2; g.add(sofa2);
      g.add(box(1.4,.08,.7,M.white,-1.4,.42,2.1));
      const scr=mesh(new THREE.PlaneGeometry(3.2,1.9),
        new THREE.MeshStandardMaterial({map:screenTexture('PRESENTASI KLIEN',['Brand Strategy 2027','Reach +48%','Engagement +72%'],'#7c3aed'),emissive:'#ffffff',emissiveMap:screenTexture('PRESENTASI KLIEN',['Brand Strategy 2027','Reach +48%','Engagement +72%'],'#7c3aed'),emissiveIntensity:.55}),
        -.4,1.95,-1.5);
      g.add(scr); g.add(box(3.34,2.04,.07,M.blackMetal,-.4,1.95,-1.56));
    } else if(rn.includes('fokus')||rn.includes('produksi digital')){
      for(const dx of [-2.2,0,2.2]){ const d=makeDesk(theme,M.white); d.position.set(dx,0,-.6); g.add(d); }
      const wall=mesh(new THREE.PlaneGeometry(3.4,2.1),new THREE.MeshStandardMaterial({map:stickyTex,roughness:.9}),2.9,1.8,-1.7);
      g.add(wall);
    } else { // studio kreatif
      const wall=mesh(new THREE.PlaneGeometry(4.2,2.5),new THREE.MeshStandardMaterial({map:stickyTex,roughness:.9}),-1.6,1.85,-1.6);
      g.add(wall); g.add(box(4.34,2.64,.07,M.blackMetal,-1.6,1.85,-1.67));
      const sofa=makeSofa('#7c3aed',M.blackMetal,2.6); sofa.position.set(2.3,0,.7); sofa.rotation.y=-.4; g.add(sofa);
      for(const dx of [-2.6,-.4]){ const d=makeDesk(theme,M.white); d.position.set(dx,0,1.3); g.add(d); }
      const ring=mesh(new THREE.TorusGeometry(.55,.05,12,40),M.ledCyan,2.6,2.5,-1.2); g.add(ring);
    }
  } else if(kind==='online'){
    if(rn.includes('gudang')||rn.includes('pengiriman')){
      for(const rx of [-2.6,.4]){
        const sh=makeShelf(M.blackMetal,2.8,2.9,false); sh.position.set(rx,0,-1.1); g.add(sh);
        for(let r=0;r<4;r++) for(let i=0;i<3;i++)
          g.add(box(.72,.55,.6,mat(['#d6a35c','#c68b4e','#e2b877'][(i+r)%3],.9),rx-.85+i*.85,.5+r*.72,-1.1));
      }
      g.add(box(1.1,.14,.8,M.blackMetal,2.9,.5,.9));               // troli
      for(const [x,z] of [[2.45,.6],[3.35,.6],[2.45,1.2],[3.35,1.2]]) g.add(sph(.11,M.blackMetal,x,.11,z));
      g.add(box(.9,.7,.7,mat('#d6a35c',.9),2.9,.95,.9));
    } else if(rn.includes('packing')){
      g.add(box(3.4,.1,1.2,M.teak,-.6,.86,-.5));                   // meja packing
      for(const [x,z] of [[-2.1,-.95],[.9,-.95],[-2.1,-.05],[.9,-.05]]) g.add(box(.08,.84,.08,M.blackMetal,x,.42,z));
      const cols=['#d6a35c','#c68b4e','#e2b877'];
      [[-1.8,1.18,-.6,.62],[-1.05,1.12,-.4,.5],[.1,1.22,-.65,.7],[.15,1.72,-.65,.45]].forEach(([x,y,z,s],i)=>{
        g.add(box(s,s*.78,s,mat(cols[i%3],.9),x,y,z));
        g.add(box(s+.02,.04,s*.32,mat('#92400e',.9),x,y+s*.4,z));
      });
      g.add(box(.62,.1,.62,M.chrome,1.9,.95,-.5));                 // timbangan
      g.add(box(.4,.34,.05,M.blackMetal,1.9,1.35,-.78));
      g.add(box(.34,.27,.02,mat('#22c55e',.4),1.9,1.35,-.75));
      const sh=makeShelf(M.blackMetal,2.2,2.4); sh.position.set(2.9,0,1.2); sh.rotation.y=-.6; g.add(sh);
    } else if(rn.includes('studio')||rn.includes('foto')){
      g.add(box(4.6,2.9,.08,M.white,-.6,1.45,-1.7));               // backdrop
      g.add(box(3.2,.05,2.4,mat('#e2e8f0',.9),-.6,.03,.2));
      const ring=mesh(new THREE.TorusGeometry(.62,.055,12,44),M.ledWarm,1.9,1.75,.5); g.add(ring);
      g.add(cyl(.03,.03,1.5,M.blackMetal,1.9,.75,.5,8));
      g.add(box(.55,.55,.55,mat('#059669',.8),-.6,.32,.1));        // produk difoto
      g.add(box(.4,.4,.4,mat('#f59e0b',.8),.15,.24,.35));
      const d=makeDesk(theme,M.white); d.position.set(2.9,0,-1.2); d.rotation.y=-.5; g.add(d);
    } else { // admin & cs
      for(const dx of [-2.4,-.2,2.0]){ const d=makeDesk(theme,M.white); d.position.set(dx,0,-.7); g.add(d); }
      const scr=mesh(new THREE.PlaneGeometry(3.0,1.8),
        new THREE.MeshStandardMaterial({map:screenTexture('ORDER MASUK',['Hari ini: 128 order','Chat terjawab: 96%','Rating toko: 4.9 ★'],'#059669'),emissive:'#ffffff',emissiveMap:screenTexture('ORDER MASUK',['Hari ini: 128 order','Chat terjawab: 96%','Rating toko: 4.9 ★'],'#059669'),emissiveIntensity:.55}),
        0,2.0,-2.0);
      g.add(scr); g.add(box(3.14,1.94,.07,M.blackMetal,0,2.0,-2.06));
    }
  } else { // umum korporat
    if(rn.includes('rapat')){
      g.add(box(3.6,.1,1.6,M.teak,0,.78,0));
      for(const [x,z] of [[-1.6,-.65],[1.6,-.65],[-1.6,.65],[1.6,.65]]) g.add(box(.08,.76,.08,M.blackMetal,x,.38,z));
      for(let i=-2;i<=2;i++) for(const s of [-1,1]){
        const ch=makeChair('#1e3a8a',M.blackMetal); ch.position.set(i*.78,0,s*1.25); ch.rotation.y=s>0?Math.PI:0; g.add(ch);
      }
      const scr=mesh(new THREE.PlaneGeometry(3.0,1.8),
        new THREE.MeshStandardMaterial({map:screenTexture('RAPAT MINGGUAN',['Target Q1 tercapai','Proyek A: 82%','Proyek B: 64%'],'#2563eb'),emissive:'#ffffff',emissiveMap:screenTexture('RAPAT MINGGUAN',['Target Q1 tercapai','Proyek A: 82%','Proyek B: 64%'],'#2563eb'),emissiveIntensity:.55}),
        0,2.0,-2.1);
      g.add(scr); g.add(box(3.14,1.94,.07,M.blackMetal,0,2.0,-2.16));
      for(const s of [-1,1]){ const gl=box(.06,2.6,3.4,M.glass,s*2.9,1.3,0); gl.castShadow=false; g.add(gl); }
    } else if(rn.includes('resepsionis')){
      g.add(makeCounter(theme,M.white,'RESEPSIONIS'));
      const sofa=makeSofa('#334155',M.blackMetal,2.4); sofa.position.set(-2.8,0,1.4); sofa.rotation.y=.5; g.add(sofa);
      const pl=makePlant(1.15); pl.position.set(3,0,1.2); g.add(pl);
    } else {
      for(const dx of [-2.4,-.2,2.0]){ const d=makeDesk(theme,M.white); d.position.set(dx,0,-.7); g.add(d); }
      const sh=makeShelf(M.white,2.2,2.2); sh.position.set(3.1,0,1.3); sh.rotation.y=-.6; g.add(sh);
    }
  }
  return g;
}


// ---------- Pengisi interior: ruangan terisi penuh seperti aslinya ----------
function makeWoodChair(cushion='#8a5a30'){
  const g=new THREE.Group();
  g.add(box(.52,.07,.5,M.teak,0,.47,0));
  g.add(box(.46,.05,.44,mat(cushion,.95),0,.53,0));
  for(const [x,z] of [[-.22,-.21],[.22,-.21],[-.22,.21],[.22,.21]])
    g.add(box(.055,.47,.055,M.teakDark,x,.235,z));
  for(const sx of [-1,1]) g.add(box(.055,.62,.055,M.teakDark,sx*.22,.82,.24));
  g.add(box(.5,.13,.05,M.teak,0,1.08,.24));
  g.add(box(.5,.09,.04,M.teak,0,.84,.24));
  g.add(box(.44,.04,.04,M.teakDark,0,.18,.21));
  return g;
}
function sofaSet(fabric='#7c5a3a'){
  const g=new THREE.Group();
  const rug=box(3.3,.03,2.5,mat('#6d2430',1),0,.02,.25); rug.castShadow=false; g.add(rug);
  const sofa=makeSofa(fabric,M.teakDark,2.6); sofa.position.set(0,0,-.55); g.add(sofa);
  g.add(box(1.4,.08,.7,M.teak,0,.42,.75));
  for(const [x,z] of [[-.6,.5],[.6,.5],[-.6,1],[.6,1]]) g.add(box(.07,.42,.07,M.teakDark,x,.21,z));
  const ac=makeWoodChair('#a16207'); ac.position.set(1.55,0,.75); ac.rotation.y=-.8; g.add(ac);
  const pl=makePlant(.85); pl.position.set(-1.7,0,-.7); g.add(pl);
  return g;
}
function diningSet(){
  const g=new THREE.Group();
  g.add(box(2.3,.1,1.15,M.teak,0,.76,0));
  g.add(box(2.05,.07,.9,M.teakDark,0,.68,0));
  for(const [x,z] of [[-1.02,-.45],[1.02,-.45],[-1.02,.45],[1.02,.45]])
    g.add(box(.1,.74,.1,M.teakDark,x,.37,z));
  for(let i=-1;i<=1;i++) for(const sd of [-1,1]){
    const ch=makeWoodChair(); ch.position.set(i*.78,0,sd*.95); ch.rotation.y=sd>0?Math.PI:0; g.add(ch);
  }
  g.add(cyl(.2,.14,.3,mat('#b45309',.6),0,.98,0,14));
  const pl=makePlant(.55); pl.position.set(0,.95,0); pl.scale.setScalar(.5); g.add(pl);
  return g;
}
function wardrobeSet(){
  const g=new THREE.Group();
  g.add(box(1.35,2.25,.58,M.teak,-.75,1.13,-.3));
  g.add(box(1.14,1.98,.05,M.teakDark,-.75,1.15,.02));
  g.add(box(.05,1.98,.03,M.teak,-.75,1.15,.06));
  for(const sd of [-1,1]) g.add(sph(.045,mat('#fbbf24',.35),-.75+sd*.13,1.15,.08));
  g.add(box(1.5,.12,.66,M.teakDark,-.75,2.32,-.3));
  const sh=makeShelf(M.teak,1.7,2.05); sh.position.set(1.05,0,-.35); g.add(sh);
  const ch=makeWoodChair(); ch.position.set(.9,0,.85); ch.rotation.y=-.6; g.add(ch);
  return g;
}
function workbenchSet(){
  const g=new THREE.Group();
  g.add(box(3,.14,1.15,M.teak,0,.88,0));
  for(const [x,z] of [[-1.35,-.45],[1.35,-.45],[-1.35,.45],[1.35,.45]]) g.add(box(.12,.84,.12,M.teakDark,x,.42,z));
  g.add(box(1.6,.09,.36,M.teakDark,-.45,1.0,.05));
  g.add(box(.9,.07,.3,M.teak,-.5,1.08,-.18));
  const saw=cyl(.17,.17,.03,M.chrome,1.0,1.12,0,28); saw.rotation.x=Math.PI/2; g.add(saw);
  g.add(box(.5,.3,.4,mat('#991b1b',.7),.55,1.1,-.3));
  for(let i=0;i<3;i++) g.add(box(.07,.5,.07,M.teakDark,-1.2+i*.35,.25,.85));
  const half=makeWoodChair('#c9a86a'); half.position.set(1.15,0,.95); half.rotation.y=.7; g.add(half);
  return g;
}
function logPlankSet(){
  const g=new THREE.Group();
  for(let i=0;i<6;i++){
    const log=cyl(.23,.25,2.7,M.teakDark,-.7,.25+(i>2?.44:0),-.75+(i%3)*.5,14);
    log.rotation.z=Math.PI/2; g.add(log);
    const end=cyl(.22,.22,.03,mat('#dcb57e',.85),-2.07,.25+(i>2?.44:0),-.75+(i%3)*.5,14);
    end.rotation.z=Math.PI/2; g.add(end);
  }
  for(let i=0;i<6;i++){ const pl=box(2.5,.07,.42,M.teak,1.15,.1+i*.09,.65); pl.rotation.y=(i%2?.04:-.03); g.add(pl); }
  return g;
}
function boxStackSet(cols=['#d6a35c','#c68b4e','#e2b877']){
  const g=new THREE.Group();
  const pos=[[-1,.36,-.5,1.05],[.25,.36,-.55,1.05],[1.35,.3,-.4,.85],[-.7,1.05,-.5,.9],[.55,1.02,-.5,.82],[-.1,1.68,-.5,.72],[.9,.32,.75,.9],[-.9,.3,.8,.85]];
  pos.forEach(([x,y,z,sz],i)=>{
    g.add(box(sz,sz*.72,sz*.8,mat(cols[i%3],.92),x,y,z));
    g.add(box(sz+.02,.035,sz*.3,mat('#8a5a24',.9),x,y+sz*.37,z));
  });
  return g;
}
function clothesRackSet(){
  const g=new THREE.Group(), cols=['#ef4444','#f59e0b','#22c55e','#3b82f6','#a855f7','#ec4899','#facc15','#14b8a6','#f97316','#06b6d4'];
  for(const rz of [-.75,.65]){
    for(const sd of [-1,1]) g.add(cyl(.035,.035,1.85,M.chrome,sd*1.45,.93,rz,8));
    const bar=cyl(.03,.03,2.9,M.chrome,0,1.83,rz,8); bar.rotation.z=Math.PI/2; g.add(bar);
    cols.forEach((c,i)=>g.add(box(.26,.98,.07,mat(c,.88),-1.28+i*.285,1.3,rz)));
    g.add(box(3,.07,.5,mat('#f7e8f1',.7),0,.05,rz));
  }
  return g;
}
function mannequinSet(dress='#db2777'){
  const g=new THREE.Group();
  for(const [x,c] of [[-1.1,dress],[0,'#7c3aed'],[1.1,'#0ea5e9']]){
    const man=new THREE.Group();
    man.add(cyl(.05,.05,1,M.chrome,0,.5,0,8));
    man.add(cyl(.34,.4,.06,M.blackMetal,0,.03,0,18));
    man.add(cyl(.2,.38,1.05,mat(c,.82),0,1.55,0,16));
    man.add(sph(.18,mat('#f8fafc',.5),0,2.28,0));
    man.position.set(x,0,-.4); g.add(man);
  }
  g.add(box(1.15,2.3,.07,M.chrome,1.55,1.15,.75));
  g.add(box(1.0,2.15,.03,M.mirror,1.55,1.15,.7));
  const sofa=makeSofa('#fbcfe8',mat('#e7c8a9',.7),1.9); sofa.position.set(-1.2,0,1.0); g.add(sofa);
  return g;
}
function cafeSet(){
  const g=new THREE.Group();
  for(const [tx,tz] of [[-1.15,-.55],[1.15,-.55],[0,.95]]){
    g.add(cyl(.6,.6,.07,M.teak,tx,.78,tz,26));
    g.add(cyl(.06,.09,.76,M.blackMetal,tx,.39,tz,10));
    for(const a of [.5,2.6,4.5]){
      const ch=makeWoodChair('#991b1b'); ch.position.set(tx+Math.sin(a)*.92,0,tz+Math.cos(a)*.92);
      ch.rotation.y=a+Math.PI; g.add(ch);
    }
    g.add(cyl(.15,.12,.05,M.white,tx-.18,.85,tz+.1,14));
    g.add(cyl(.15,.12,.05,M.white,tx+.22,.85,tz-.08,14));
  }
  return g;
}
function deskRowSet(theme,wood=M.white,n=2){
  const g=new THREE.Group();
  for(let i=0;i<n;i++){ const d=makeDesk(theme,wood); d.position.set((i-(n-1)/2)*2.35,0,-.35); g.add(d); }
  const pl=makePlant(.9); pl.position.set(2.15,0,.85); g.add(pl);
  return g;
}
function drawingSet(theme){
  const g=new THREE.Group();
  const board=box(2.5,1.7,.07,M.white,-.7,1.75,-.85); board.rotation.x=-.08; g.add(board);
  const sketch=mesh(new THREE.PlaneGeometry(2.3,1.5),
    new THREE.MeshStandardMaterial({map:screenTexture('DESAIN PRODUK',['Kursi Jati Ukir','Meja Makan 6 Kursi','Lemari Jepara'],'#b45309'),roughness:.85}),
    -.7,1.75,-.8);
  g.add(sketch);
  for(const sd of [-1,1]) g.add(cyl(.04,.04,1.7,M.blackMetal,-.7+sd*1.05,.85,-.9,8));
  const d=makeDesk(theme,M.teak); d.position.set(1.55,0,.55); d.rotation.y=-.35; g.add(d);
  return g;
}
function fillerSet(kind,rn,theme,i){
  const r=(rn||'').toLowerCase();
  if(r.includes('coffee')) return [cafeSet,sofaSet,cafeSet,()=>makeShelf(M.teak,2.2,2.0)][i%4]();
  if(kind==='furniture'){
    if(r.includes('bengkel')||r.includes('tukang'))
      return [workbenchSet,logPlankSet,()=>wardrobeSet(),workbenchSet,logPlankSet,()=>makeShelf(M.teakDark,2.6,2.3)][i%6]();
    if(r.includes('gudang')||r.includes('pengiriman'))
      return [()=>makeShelf(M.teakDark,3,2.6,false),logPlankSet,()=>boxStackSet(),wardrobeSet,()=>makeShelf(M.teakDark,3,2.6),logPlankSet][i%6]();
    if(r.includes('kasir'))
      return [()=>makeShelf(M.teak,2.2,2.1),()=>deskRowSet(theme,M.teak,2),sofaSet,wardrobeSet,()=>makeShelf(M.teak,2.2,2.1),diningSet][i%6]();
    if(r.includes('desain')||r.includes('pemasaran')||r.includes('kantor'))
      return [()=>deskRowSet(theme,M.teak,2),()=>drawingSet(theme),()=>makeShelf(M.teak,2.4,2.2),()=>deskRowSet(theme,M.teak,2),sofaSet,()=>drawingSet(theme)][i%6]();
    return [sofaSet,diningSet,wardrobeSet,()=>sofaSet('#5b7a5e'),diningSet,()=>makeShelf(M.teak,2.4,2.2)][i%6]();
  }
  if(kind==='fashion'){
    if(r.includes('gudang')||r.includes('stok')) return [()=>makeShelf(mat('#f3e2ee',.7),2.8,2.4),()=>boxStackSet(['#fce7f3','#e0e7ff','#fef3c7']),clothesRackSet][i%3]();
    if(r.includes('jahit')||r.includes('qc')) return [()=>deskRowSet(theme,mat('#f7e8f1',.6),2),clothesRackSet,mannequinSet][i%3]();
    if(r.includes('desain')||r.includes('pemasaran')) return [()=>deskRowSet(theme,mat('#f7e8f1',.6),2),mannequinSet,clothesRackSet][i%3]();
    if(r.includes('kasir')) return [mannequinSet,clothesRackSet,()=>makeShelf(mat('#f3e2ee',.7),2.2,2.1)][i%3]();
    return [clothesRackSet,mannequinSet,clothesRackSet,()=>sofaSet('#f9a8d4'),clothesRackSet,mannequinSet][i%6]();
  }
  if(kind==='kuliner'){
    if(r.includes('dapur')) return [()=>makeShelf(M.chrome,2.8,2.3),()=>boxStackSet(['#e2e8f0','#cbd5e1','#f1f5f9']),cafeSet][i%3]();
    if(r.includes('gudang')||r.includes('kantor')) return [()=>makeShelf(M.teakDark,2.8,2.4),()=>boxStackSet(),()=>deskRowSet(theme,M.teak,2)][i%3]();
    if(r.includes('delivery')||r.includes('pemasaran')) return [()=>deskRowSet(theme,M.teak,2),cafeSet,()=>boxStackSet()][i%3]();
    return [cafeSet,cafeSet,diningSet,cafeSet,cafeSet,diningSet][i%6]();
  }
  if(kind==='online'){
    if(r.includes('gudang')||r.includes('packing')) return [()=>makeShelf(M.blackMetal,2.9,2.7,false),boxStackSet,()=>makeShelf(M.blackMetal,2.9,2.7),boxStackSet][i%4]();
    if(r.includes('studio')||r.includes('foto')) return [()=>deskRowSet(theme,M.white,2),boxStackSet,()=>makeShelf(M.white,2.3,2.2)][i%3]();
    return [()=>deskRowSet(theme,M.white,2),()=>deskRowSet(theme,M.white,2),()=>makeShelf(M.white,2.3,2.2),sofaSet][i%4]();
  }
  if(kind==='agensi'){
    if(r.includes('klien')||r.includes('resepsionis')) return [sofaSet,()=>deskRowSet(theme,M.white,2),sofaSet][i%3]();
    return [()=>deskRowSet(theme,M.white,2),sofaSet,()=>deskRowSet(theme,M.white,2),()=>makeShelf(M.white,2.3,2.2)][i%4]();
  }
  if(r.includes('rapat')) return [diningSet,()=>deskRowSet(theme,M.white,2),sofaSet][i%3]();
  if(r.includes('resepsionis')) return [sofaSet,()=>makeShelf(M.white,2.2,2.1),()=>deskRowSet(theme,M.white,2)][i%3]();
  return [()=>deskRowSet(theme,M.white,2),()=>deskRowSet(theme,M.white,2),sofaSet,()=>makeShelf(M.white,2.3,2.2)][i%4]();
}
// Menata satu ruang sampai terisi: set identitas di tengah-belakang + pengisi memenuhi slot
function fillRoom(kind,roomName,theme,W,D){
  const g=new THREE.Group();
  const cols=Math.max(1,Math.min(4,Math.round(W/3.3)));
  const rows=Math.max(D>4.4?2:1,Math.min(3,Math.round((D-1.2)/2.8)));
  const cellW=W/cols, cellD=(D-1.2)/rows;
  const heroCell=Math.floor(cols/2);
  let fi=0;
  for(let rz=0;rz<rows;rz++) for(let cx=0;cx<cols;cx++){
    const x=-W/2+cellW*(cx+.5), z=-D/2+cellD*(rz+.5)+.35;
    let set;
    if(rz===0 && cx===heroCell){
      set=identityProps(kind,roomName,theme);
      const sc=Math.min(1.3,cellW/5.6,cellD/3.8);
      set.scale.setScalar(Math.max(.62,sc));
    } else {
      set=fillerSet(kind,roomName,theme,fi++);
      const sc=Math.min(1.38,cellW/3.3,cellD/2.7);
      set.scale.setScalar(Math.max(.7,sc));
      if((rz+cx)%2===1 && kind!=='furniture') set.rotation.y=Math.PI;
    }
    set.position.set(x,0,z);
    g.add(set);
  }
  return g;
}

// ---------- Gedung tiga tingkat ----------
const BW=27, BD=17, FH=3.7;
const VOID={x0:-5.2,x1:5.2,z0:-2.6,z1:4.2}; // atrium terbuka tengah gedung
let world=null, floorGroups={}, roofGroup=null;
const PALETTES={
  furniture:{floor:M.teakFloor, column:M.teakDark, slat:M.teak, slab:M.teakDark, accent:'#b45309'},
  fashion:  {floor:M.marble,    column:mat('#e7c8a9',.6), slat:mat('#f7e3ee',.7), slab:mat('#f3d9e6',.6), accent:'#db2777'},
  kuliner:  {floor:M.teakFloor, column:M.teakDark, slat:M.teak, slab:mat('#7f1d1d',.7), accent:'#dc2626'},
  agensi:   {floor:M.concrete,  column:M.blackMetal, slat:mat('#2e2a4a',.7), slab:M.blackMetal, accent:'#7c3aed'},
  online:   {floor:M.concrete,  column:M.blackMetal, slat:mat('#14532d',.75), slab:M.blackMetal, accent:'#059669'},
  umum:     {floor:M.concrete,  column:M.blackMetal, slat:mat('#dbe4f0',.7), slab:M.blackMetal, accent:'#2563eb'},
};
function rebuild(){
  if(world){ scene.remove(world); world.traverse(o=>{ o.geometry?.dispose?.();
    if(o.material?.map && !Object.values(M).includes(o.material)) o.material.map.dispose?.(); }); }
  animated.length=0; liftCabin=null; holo=null;
  rbGen++; rbCounters={female:0,male:0};
  rbStats={loaded:0,failed:0,pending:0,avatars:{},clips:{}};
  world=new THREE.Group(); scene.add(world);
  floorGroups={}; roofGroup=new THREE.Group();
  const kind=PRESETS[config.preset]?.props||'umum';
  const pal=PALETTES[kind]||PALETTES.umum;
  const theme=config.theme||pal.accent;

  // Tanah + plaza + jalan
  const ground=mesh(new THREE.PlaneGeometry(240,240),mat('#67785c',1),0,-.32,0);
  ground.rotation.x=-Math.PI/2; ground.castShadow=false; world.add(ground);
  const plaza=box(BW+9,.3,BD+9,M.concrete,0,-.16,1.5); plaza.castShadow=false; world.add(plaza);
  const path=box(4.4,.06,10,M.teakDark,0,.02,BD/2+6.5); path.castShadow=false; world.add(path);
  for(const [x,z,s] of [[-BW/2-4.5,6,1.5],[BW/2+4.5,6,1.4],[-BW/2-4.5,-4,1.3],[BW/2+4.8,-3,1.6],[-9,BD/2+5.5,1.1],[9,BD/2+5.5,1.1]]){
    const t=makePlant(s,M.teakDark); t.position.set(x,0,z); world.add(t);
  }

  for(let f=1;f<=3;f++){
    const g=new THREE.Group(); floorGroups[f]=g; world.add(g);
    const y0=(f-1)*FH;
    // Pelat lantai: L1 penuh; L2/L3 galeri balkon mengelilingi void atrium seperti mal
    if(f===1){
      g.add(box(BW,.34,BD,pal.slab,0,y0-.17,0));
      const ft=box(BW-.3,.07,BD-.3,pal.floor,0,y0+.035,0); ft.castShadow=false; g.add(ft);
    } else {
      const segs=[
        [BW,VOID.z0+BD/2,0,(-BD/2+VOID.z0)/2],                    // galeri belakang
        [BW,BD/2-VOID.z1,0,(VOID.z1+BD/2)/2],                     // galeri depan
        [VOID.x0+BW/2,VOID.z1-VOID.z0,(-BW/2+VOID.x0)/2,(VOID.z0+VOID.z1)/2], // sayap kiri
        [BW/2-VOID.x1,VOID.z1-VOID.z0,(VOID.x1+BW/2)/2,(VOID.z0+VOID.z1)/2],  // sayap kanan
      ];
      for(const [w,d,x,z] of segs){
        g.add(box(w,.34,d,pal.slab,x,y0-.17,z));
        const ft=box(w-.15,.07,d-.15,pal.floor,x,y0+.035,z); ft.castShadow=false; g.add(ft);
      }
      // Tepi void: balok jati + railing kaca + handrail
      const railMat=kind==='furniture'||kind==='kuliner'?M.teakDark:M.blackMetal;
      const edges=[
        [VOID.x1-VOID.x0,.12,0,VOID.z0],[VOID.x1-VOID.x0,.12,0,VOID.z1],
        [.12,VOID.z1-VOID.z0,VOID.x0,(VOID.z0+VOID.z1)/2],[.12,VOID.z1-VOID.z0,VOID.x1,(VOID.z0+VOID.z1)/2],
      ];
      for(const [w,d,x,z] of edges){
        g.add(box(w===.12?.3:w,.3,d===.12?.3:d,railMat,x,y0-.15,z));
        const gl=box(w,1.02,d,M.glass,x,y0+.58,z); gl.castShadow=false; g.add(gl);
        g.add(box(w===.12?.16:w,.08,d===.12?.16:d,railMat,x,y0+1.12,z));
        const len=Math.max(w,d), nP=Math.max(2,Math.round(len/2.4));
        for(let i=0;i<=nP;i++){
          const t=i/nP-.5;
          g.add(cyl(.035,.035,1.1,M.chrome,w>d?x+t*len:x,y0+.57,w>d?z:z+t*len,8));
        }
      }
      const ledVoid=box(VOID.x1-VOID.x0+.1,.06,.06,M.ledWarm,0,y0-.32,VOID.z1+.05); ledVoid.castShadow=false; g.add(ledVoid);
    }
    const ledF=box(BW+.06,.07,.07,M.ledWarm,0,y0-.3,BD/2+.02); ledF.castShadow=false; g.add(ledF);
    const ledL=box(.07,.07,BD+.06,M.ledWarm,-BW/2-.02,y0-.3,0); ledL.castShadow=false; g.add(ledL);
    const ledR=box(.07,.07,BD+.06,M.ledWarm,BW/2+.02,y0-.3,0); ledR.castShadow=false; g.add(ledR);
    // Kolom (jati untuk furniture) + balok
    for(const x of [-BW/2+.4,-BW/6,BW/6,BW/2-.4]) for(const z of [-BD/2+.4,BD/2-.4])
      g.add(cyl(.21,.24,FH,pal.column,x,y0+FH/2,z,14));
    g.add(box(BW,.3,.34,pal.column,0,y0+FH-.15,-BD/2+.4));
    g.add(box(BW,.3,.34,pal.column,0,y0+FH-.15,BD/2-.4));
    // Dinding belakang bilah (slatted) — jati dominan pada furniture
    for(let x=-BW/2+.7;x<BW/2-.4;x+=.62)
      g.add(box(.3,FH-.55,.09,pal.slat,x,y0+(FH-.55)/2+.05,-BD/2+.32));
    g.add(box(BW,FH-.4,.06,mat('#f3ead9',.9),0,y0+FH/2-.1,-BD/2+.14));
    // Fasad curtain-wall kaca depan + mullion hitam + sudut kaca melengkung
    const facade=box(BW-.6,FH-.62,.05,M.glass,0,y0+FH/2-.08,BD/2-.18);
    facade.castShadow=false; g.add(facade);
    for(let x=-BW/2+1.1;x<BW/2-.6;x+=2.35)
      g.add(box(.09,FH-.62,.1,M.blackMetal,x,y0+FH/2-.08,BD/2-.16));
    g.add(box(BW-.6,.09,.1,M.blackMetal,0,y0+FH-.42,BD/2-.16));
    g.add(box(BW-.6,.09,.1,M.blackMetal,0,y0+.28,BD/2-.16));
    for(const s of [-1,1]){
      const curve=mesh(new THREE.CylinderGeometry(1.5,1.5,FH-.62,20,1,true,s>0?-Math.PI/2:Math.PI,Math.PI/2),
        M.glass,s*(BW/2-1.5),y0+FH/2-.08,BD/2-1.68);
      curve.castShadow=false; g.add(curve);
      const side=box(.05,FH-.62,BD-3.2,M.glassDark,s*(BW/2-.18),y0+FH/2-.08,-1.4);
      side.castShadow=false; g.add(side);
      for(let z=-BD/2+1.4;z<BD/2-2.4;z+=2.6)
        g.add(box(.1,FH-.62,.09,M.blackMetal,s*(BW/2-.16),y0+FH/2-.08,z));
    }

    // AC dinding + jam + papan pengumuman + blind sebagian di fasad
    for(const ax of [-BW/4,BW/4]){
      g.add(box(1.7,.42,.24,M.white,ax,y0+FH-.75,-BD/2+.62));
      g.add(box(1.5,.06,.03,mat('#94a3b8',.6),ax,y0+FH-.9,-BD/2+.76));
    }
    const clockFace=cyl(.34,.34,.06,M.white,0,y0+FH-.85,-BD/2+.58,28); clockFace.rotation.x=Math.PI/2; g.add(clockFace);
    const hand1=box(.035,.24,.02,M.blackMetal,0,y0+FH-.76,-BD/2+.63); g.add(hand1);
    const hand2=box(.19,.03,.02,M.blackMetal,.08,y0+FH-.85,-BD/2+.63); g.add(hand2);
    const board=box(2.2,1.4,.06,mat('#c8a165',.9),-BW/2+3.4,y0+1.95,-BD/2+.55); g.add(board);
    for(let i=0;i<6;i++) g.add(box(.42,.52,.02,mat(['#ffffff','#fef3c7','#dbeafe'][i%3],.9),-BW/2+2.65+(i%3)*.72,y0+2.2-Math.floor(i/3)*.62,-BD/2+.6));
    for(let bx=-BW/2+2.2;bx<BW/2-3;bx+=4.7){
      const blind=box(1.7,.72,.03,mat('#e8e2d4',.85),bx,y0+FH-.95,BD/2-.42);
      blind.castShadow=false; g.add(blind);
      for(let l=0;l<4;l++) g.add(box(1.7,.025,.035,mat('#cbbfa5',.85),bx,y0+FH-.68-l*.18,BD/2-.4));
    }
    // Lampu cincin futuristik + strip langit-langit
    for(const rx of [-BW/4,BW/4]){
      const ring=mesh(new THREE.TorusGeometry(.66,.035,10,44),M.ledWarm,rx,y0+FH-.55,-2.2);
      ring.rotation.x=Math.PI/2; ring.castShadow=false; g.add(ring);
      g.add(cyl(.02,.02,.5,M.blackMetal,rx,y0+FH-.3,-2.2,6));
    }
    const strip=box(BW-4,.05,.16,M.ledCyan,0,y0+FH-.36,-BD/2+1.5); strip.castShadow=false; g.add(strip);
    const inner=new THREE.PointLight('#ffd9a0',42,30,1.9);
    inner.position.set(0,y0+FH-.7,2.5); g.add(inner);
    // Label lantai
    const fl=labelSprite('Lantai '+f,{size:40,bg:theme,scale:.9});
    fl.position.set(-BW/2+2.1,y0+FH-.72,BD/2+.75); g.add(fl);
  }

  // Lift kaca silinder + tangga jati penghubung
  const liftX=BW/2-2.2, liftZ=BD/2-2.4;
  const shaft=cyl(1.25,1.25,FH*3+.4,M.glass,liftX,FH*1.5,liftZ,28); shaft.castShadow=false; world.add(shaft);
  for(let f=0;f<=3;f++){
    const ring=mesh(new THREE.TorusGeometry(1.28,.06,10,40),M.ledCyan,liftX,f*FH+.15,liftZ);
    ring.rotation.x=Math.PI/2; floorGroups[3].add(ring);
  }
  liftCabin=new THREE.Group();
  liftCabin.add(cyl(1.02,1.02,.12,M.teakDark,0,.06,0,24));
  liftCabin.add(cyl(1.02,1.02,.12,M.blackMetal,0,2.5,0,24));
  const cabGlass=cyl(1.0,1.0,2.3,M.glassDark,0,1.3,0,24); cabGlass.castShadow=false; liftCabin.add(cabGlass);
  liftCabin.add(box(.7,.1,.7,M.ledWarm,0,2.42,0));
  liftCabin.position.set(liftX,.1,liftZ); world.add(liftCabin);
  const passenger=makePerson({name:'Tamu',role:'Naik Lift',color:'#54606e'},7);
  passenger.scale.setScalar(.84); passenger.position.set(0,.14,0); passenger.rotation.y=.4;
  liftCabin.add(passenger);
  const stairMat = kind==='furniture'||kind==='kuliner' ? M.teak : M.white;
  for(let f=0;f<2;f++) for(let s=0;s<9;s++){
    const step=box(2.0,.13,.62,stairMat,-BW/2+2.1,(f*FH)+.32+s*(FH/9),BD/2-1.6-s*.66);
    world.add(step);
  }
  const rail=cyl(.035,.035,7.6,M.blackMetal,-BW/2+3.15,FH+1.1,BD/2-4.3,8);
  rail.rotation.x=1.05; world.add(rail);


  // Cincin lampu menggantung di void atrium + tangga mengelilingi void
  for(const [ry,rr] of [[FH*2.72,1.9],[FH*2.3,1.45],[FH*1.88,1.05]]){
    const ring=mesh(new THREE.TorusGeometry(rr,.045,10,56),M.ledWarm,0,ry,.8);
    ring.rotation.x=Math.PI/2; ring.castShadow=false; floorGroups[3].add(ring);
    for(const a of [.4,2.5,4.6])
      floorGroups[3].add(cyl(.014,.014,FH*3+.6-ry,M.blackMetal,Math.cos(a)*rr,(FH*3+.6+ry)/2,.8+Math.sin(a)*rr,6));
  }
  for(let f=0;f<2;f++) for(let st=0;st<11;st++){
    const step=box(1.7,.12,.58,kind==='furniture'||kind==='kuliner'?M.teak:M.white,
      VOID.x0-1.05,f*FH+.3+st*(FH/11),VOID.z1-.4-st*.6);
    world.add(step);
  }
  for(const f of [0,1]){
    const stringer=box(.14,.3,7.4,M.teakDark,VOID.x0-1.95,f*FH+1.55,.8);
    stringer.rotation.x=.55; world.add(stringer);
    const stringer2=box(.14,.3,7.4,M.teakDark,VOID.x0-.15,f*FH+1.55,.8);
    stringer2.rotation.x=.55; world.add(stringer2);
  }
  const stairWalker=makePerson({name:'Staf',role:'Naik Tangga',color:'#7a5c48'},5);
  stairWalker.scale.setScalar(.84); world.add(stairWalker);
  const swRec=animated[animated.length-1]; if(swRec) swRec.act='stair'; // klip walk sama dgn act awalnya
  const voidRail=cyl(.035,.035,8.6,M.teakDark,VOID.x0-.15,FH+1.15,.8,8);
  voidRail.rotation.x=1.08; world.add(voidRail);
  // Atap lengkung organik + rooftop garden + panel surya + signage
  const roofY=FH*3;
  // Kanopi lengkung rendah + rusuk jati melengkung (kurva organik futuristik)
  const canopyMat=new THREE.MeshStandardMaterial({color:kind==='furniture'?'#a9713a':'#475569',roughness:.5,side:THREE.DoubleSide});
  // Dek atap solid tertutup (bukan rangka terbuka)
  const roofDeck=box(BW+.7,.22,BD+.7,kind==='furniture'?M.teakDark:M.blackMetal,0,roofY+.62,0);
  roofGroup.add(roofDeck);
  const roofTop=box(BW+.4,.07,BD+.4,kind==='furniture'?M.teakDark:M.concrete,0,roofY+.76,0);
  roofTop.castShadow=false; roofGroup.add(roofTop);
  for(const [w,d,x,z] of [[BW+.7,.14,0,BD/2+.28],[BW+.7,.14,0,-BD/2-.28],[.14,BD+.7,-BW/2-.28,0],[.14,BD+.7,BW/2+.28,0]]){
    const par=box(w,.62,d,M.glassDark,x,roofY+1.05,z); par.castShadow=false; roofGroup.add(par);
    roofGroup.add(box(w===.14?.2:w,.09,d===.14?.2:d,kind==='furniture'?M.teakDark:M.blackMetal,x,roofY+1.4,z));
  }
  const roofSlab=box(BW,.3,BD,pal.slab,0,roofY-.15,0); roofGroup.add(roofSlab);
  for(let gi=0;gi<3;gi++){
    const bed=box(5.6,.34,2.0,M.teakDark,-8.6,roofY+.95,-4.6+gi*3.1); roofGroup.add(bed);
    const soil=box(5.3,.1,1.7,mat('#4a3520',1),-8.6,roofY+1.14,-4.6+gi*3.1); roofGroup.add(soil);
    for(let pi=0;pi<5;pi++){ const t=makePlant(.62); t.position.set(-10.7+pi*1.05,roofY+1.16,-4.6+gi*3.1); roofGroup.add(t); }
  }
  for(const [x,z,s] of [[-2,-5.5,1],[1.5,-2,1.15],[-1.5,2.5,.95],[3,5,1.05]]){
    const t=makePlant(s,M.teakDark); t.position.set(x,roofY+.92,z); roofGroup.add(t);
  }
  for(let i=0;i<3;i++){
    const panel=box(3.4,.08,2.2,new THREE.MeshStandardMaterial({map:solarTex,roughness:.25,metalness:.4}),
      5.2+i*3.9,roofY+1.55,4.6);
    panel.rotation.x=-.3; roofGroup.add(panel);
    roofGroup.add(box(.1,.7,.1,M.blackMetal,5.2+i*3.9,roofY+1.15,4.1));
  }
  const sign=mesh(new THREE.BoxGeometry(11.5,1.8,.28),
    new THREE.MeshStandardMaterial({map:signTexture(config.businessName||'Bisnis Saya',kind,theme),roughness:.5,
      emissive:'#ffffff',emissiveMap:signTexture(config.businessName||'Bisnis Saya',kind,theme),emissiveIntensity:.34}),
    0,roofY+2.55,BD/2-1.2);
  roofGroup.add(sign);
  roofGroup.add(box(11.7,1.96,.16,M.teakDark,0,roofY+2.55,BD/2-1.42));
  for(const s of [-1,1]) roofGroup.add(cyl(.09,.09,2.2,M.blackMetal,s*4.6,roofY+1.45,BD/2-1.3,10));
  world.add(roofGroup);

  // Layar hologram transparan di lobi lantai 1
  holo=new THREE.Group();
  const holoScr=mesh(new THREE.PlaneGeometry(3.4,2.0),
    new THREE.MeshBasicMaterial({map:screenTexture((config.businessName||'Bisnis').toUpperCase().slice(0,22),
      ['Selamat datang','Lantai 1 · 2 · 3','by MasJavas'],theme),transparent:true,opacity:.82,side:THREE.DoubleSide}),
    0,0,0);
  holoScr.castShadow=false; holo.add(holoScr);
  const holoFrame=box(3.54,2.14,.04,M.ledCyan,0,0,-.05); holoFrame.castShadow=false; holo.add(holoFrame);
  holo.position.set(-BW/2+4.6,1.95,BD/2-3.4); holo.rotation.y=.5;
  floorGroups[1].add(holo);

  // Ruang per lantai + orang di lantai ruangnya
  const zoneTints=['rgba(255,255,255,0)'];
  for(let f=1;f<=3;f++){
    const roomsHere=config.rooms.map((r,i)=>({...r,i})).filter(r=>clampFloor(r.floor)===f);
    const n=Math.max(1,roomsHere.length);
    const y0=(f-1)*FH;
    let zones;
    if(f===1){
      const cols=n<=1?1:n<=4?2:3, rows=Math.ceil(n/cols);
      const slotW=(BW-5.5)/cols, slotD=(BD-3.4)/rows;
      zones=roomsHere.map((_,si)=>({cx:-(BW-5.5)/2+slotW*(si%cols)+slotW/2-1.2,
        cz:-(BD-3.4)/2+slotD*Math.floor(si/cols)+slotD/2,slotW,slotD}));
    } else if(n===1){
      zones=[{cx:0,cz:(VOID.z0-BD/2)/2-.1,slotW:BW-4.5,slotD:VOID.z0+BD/2-.7}];
    } else if(n===2){
      zones=[{cx:-BW/4-.4,cz:(VOID.z0-BD/2)/2-.1,slotW:BW/2-2.2,slotD:VOID.z0+BD/2-.7},
             {cx:BW/4+.4,cz:(VOID.z0-BD/2)/2-.1,slotW:BW/2-2.2,slotD:VOID.z0+BD/2-.7}];
    } else {
      zones=[{cx:-BW/4-.4,cz:(VOID.z0-BD/2)/2-.1,slotW:BW/2-2.2,slotD:VOID.z0+BD/2-.7},
             {cx:BW/4+.4,cz:(VOID.z0-BD/2)/2-.1,slotW:BW/2-2.2,slotD:VOID.z0+BD/2-.7},
             {cx:(VOID.x0-BW/2)/2,cz:(VOID.z0+VOID.z1)/2,slotW:VOID.x0+BW/2-1.4,slotD:VOID.z1-VOID.z0-.6},
             {cx:(VOID.x1+BW/2)/2,cz:(VOID.z0+VOID.z1)/2,slotW:BW/2-VOID.x1-1.4,slotD:VOID.z1-VOID.z0-.6}].slice(0,n);
    }
    roomsHere.forEach((room,si)=>{
      const {cx,cz,slotW,slotD}=zones[si];
      const rug=box(slotW-1.1,.035,slotD-1.0,
        mat(kind==='furniture'?'#96613a':kind==='fashion'?'#f9d7e8':kind==='kuliner'?'#7f2d24':kind==='agensi'?'#2e2a55':kind==='online'?'#14532d':'#24406b',1),
        cx,y0+.09,cz);
      rug.castShadow=false; floorGroups[f].add(rug);
      const rl=labelSprite(room.name,{size:40,bg:'rgba(255,255,255,.94)',fg:'#14213a',scale:.92});
      rl.position.set(cx,y0+FH-.82,cz-slotD/2+1.15); floorGroups[f].add(rl);
      const props=fillRoom(kind,room.name,theme,slotW-.6,slotD-.6);
      props.position.set(cx,y0+.07,cz-.55);
      floorGroups[f].add(props);
      const plant=makePlant(.95); plant.position.set(cx+slotW/2-1.0,y0+.07,cz+slotD/2-1.0); floorGroups[f].add(plant);
      const members=config.people.map((p,i)=>({...p,i})).filter(p=>p.room===room.i);
      const isCoffee=room.name.toLowerCase().includes('coffee');
      members.forEach((p,mi)=>{
        let person,px,pz,rot;
        if(isCoffee && mi===0){ person=makePerson(p,p.i); px=cx-1.2; pz=cz-slotD/2+2.15; rot=.15; }
        else if(isCoffee){ person=makeSeatedPerson(p,p.i); px=cx-1.7+(mi-1)*3.1; pz=cz+slotD/2-2.5; rot=Math.PI+(mi%2?.5:-.5); }
        else { person=makePerson(p,p.i); px=cx-3.4+(mi%4)*2.3; pz=cz+slotD/2-1.05-Math.floor(mi/4)*1.7; rot=Math.PI+(mi%2?.35:-.3); }
        person.position.set(px,y0+.07,pz); person.userData.baseY=y0+.07; person.scale.setScalar(.84); person.rotation.y=rot;
        floorGroups[f].add(person);
        const rec=animated[animated.length-1];
        if(rec && rec.g===person){ rec.baseX=px; rec.baseZ=pz; rec.baseRot=rot; }
      });
    });


    if(f===1){
      const lobbySets=[[4.2,4.6,sofaSet],[8.6,4.4,cafeSet],[11.2,1.2,()=>makeShelf(kind==='furniture'?M.teak:M.white,2.3,2.1)],[6.4,1.0,cafeSet]];
      lobbySets.forEach(([gx,gz,mk])=>{
        const set=mk(); set.position.set(gx,y0+.07,gz); set.scale.setScalar(.95);
        if(gz<2) set.rotation.y=-.5;
        floorGroups[1].add(set);
      });
      const ll=labelSprite('Lobi & Ruang Tunggu',{size:38,bg:'rgba(255,255,255,.94)',fg:'#14213a',scale:.88});
      ll.position.set(7.6,y0+FH-.85,4.4); floorGroups[1].add(ll);
      const pl=makePlant(1.1); pl.position.set(11.8,y0+.07,6.8); floorGroups[1].add(pl);
    }
    if(f>=2){
      const wingSets=[sofaSet,cafeSet,()=>makeShelf(kind==='furniture'?M.teak:M.white,2.4,2.1),sofaSet];
      [[(VOID.x0-BW/2)/2,(VOID.z0+VOID.z1)/2,Math.PI/2],[(VOID.x1+BW/2)/2,(VOID.z0+VOID.z1)/2,-Math.PI/2]].forEach(([gx,gz,ry],gi)=>{
        if(n>=3) return;
        const set=wingSets[(gi+f)%wingSets.length]();
        set.position.set(gx,y0+.07,gz); set.rotation.y=ry; set.scale.setScalar(.95);
        floorGroups[f].add(set);
        const pl=makePlant(1.0); pl.position.set(gx+(gi?2.6:-2.6),y0+.07,gz+2.2); floorGroups[f].add(pl);
        const set2=wingSets[(gi+f+2)%wingSets.length]();
        set2.position.set(gx,y0+.07,gz+(gi?-3.4:3.4)); set2.rotation.y=ry+Math.PI; set2.scale.setScalar(.9);
        floorGroups[f].add(set2);
      });
      [[-10.2,cafeSet],[-6.2,sofaSet],[6.2,sofaSet],[10.2,cafeSet]].forEach(([gx,mk])=>{
        const set=mk(); set.position.set(gx,y0+.07,(VOID.z1+BD/2)/2+.25); set.scale.setScalar(.98);
        set.rotation.y=Math.PI; floorGroups[f].add(set);
      });
      for(const gx of [-3.4,3.4]){
        const pl=makePlant(1.05); pl.position.set(gx,y0+.07,VOID.z1+2.9); floorGroups[f].add(pl);
      }
      const gl=labelSprite('Galeri Atrium · Lantai '+f,{size:38,bg:'rgba(255,255,255,.94)',fg:'#14213a',scale:.88});
      gl.position.set(0,y0+FH-.85,VOID.z1+2.6); floorGroups[f].add(gl);
      [[-2.6,'Tamu','Melihat Atrium'],[2.4,'Pengunjung','Melihat ke Bawah']].forEach(([gx,nm,rl],gi)=>{
        const person=makePerson({name:nm,role:rl,color:gi?'#54606e':'#7a5c48'},gi+f*3);
        person.position.set(gx,y0+.07,VOID.z1+1.05); person.userData.baseY=y0+.07;
        person.scale.setScalar(.84); person.rotation.y=Math.PI;
        floorGroups[f].add(person);
        const rec=animated[animated.length-1];
        if(rec && rec.g===person){ rec.baseX=gx; rec.baseZ=VOID.z1+1.05; rec.baseRot=Math.PI; }
      });
    }
  }
  $('hudName').textContent=config.businessName||'Kantor 3D Universal';
  document.title=(config.businessName||'Kantor 3D')+' — Kantor 3D Universal by MasJavas';
  applyFloorMode(); applyLightMode();
  renderer.shadowMap.needsUpdate = true;
}
function applyFloorMode(){
  for(let f=1;f<=3;f++) if(floorGroups[f]) floorGroups[f].visible = floorMode===0 || f<=floorMode;
  if(roofGroup) roofGroup.visible = floorMode===0 || floorMode===3;
  if(floorMode===0) camGoal={theta:.58,phi:1.24,radius:35,target:new THREE.Vector3(0,5.1,0)};
  else camGoal={theta:.55,phi:.92,radius:28.5,target:new THREE.Vector3(0,(floorMode-1)*FH+1.3,0)};
}
function applyLightMode(){
  const dusk=lightMode==='senja';
  scene.background=new THREE.Color(dusk?'#2b2140':'#bfe3f2');
  scene.fog=new THREE.Fog(dusk?'#3a2a4d':'#bfe3f2',75,190);
  hemi.intensity=dusk?.42:.85; hemi.color.set(dusk?'#c4b5fd':'#e0f2fe');
  sun.intensity=dusk?1.15:2.4; sun.color.set(dusk?'#ffb066':'#fff3e0');
  sun.position.set(dusk?-26:24,dusk?13:34,18);
  warm.intensity=dusk?260:0;
  renderer.toneMappingExposure=dusk?1.22:1.12;
  M.ledWarm.emissiveIntensity=dusk?3.6:2.4;
  M.ledCyan.emissiveIntensity=dusk?3.4:2.2;
  const btn=$('lightBtn'); if(btn) btn.textContent=dusk?'☀️ Siang':'🌇 Senja';
}

// ---------- Panel kustomisasi ----------
function renderPanel(){
  $('bizName').value=config.businessName;
  $('preset').value=config.preset;
  $('theme').value=config.theme;
  const roomsEl=$('rooms'); roomsEl.innerHTML='';
  config.rooms.forEach((room,i)=>{
    const row=document.createElement('div'); row.className='row';
    row.innerHTML=`<input maxlength="40" aria-label="Nama ruang">
      <select class="floor" aria-label="Lantai ruang">
        <option value="1">L1</option><option value="2">L2</option><option value="3">L3</option>
      </select><button class="danger" title="Hapus ruang">✕</button>`;
    const input=row.querySelector('input'); input.value=room.name;
    const sel=row.querySelector('select'); sel.value=clampFloor(room.floor);
    input.oninput=()=>{ room.name=input.value; save(); rebuildSoon(); };
    sel.onchange=()=>{ room.floor=clampFloor(sel.value); save(); rebuild();
      toast(room.name+' pindah ke Lantai '+room.floor); };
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
    config.rooms.forEach((r,ri)=>{ const o=document.createElement('option'); o.value=ri;
      o.textContent=r.name+' · L'+clampFloor(r.floor); sel.appendChild(o); });
    card.querySelector('[data-k=name]').value=p.name;
    card.querySelector('[data-k=role]').value=p.role;
    card.querySelector('[data-k=color]').value=p.color;
    sel.value=p.room;
    card.querySelectorAll('input,select').forEach(inp=>{
      inp.oninput=()=>{ p[inp.dataset.k]=inp.dataset.k==='room'?Number(inp.value):inp.value; save(); rebuildSoon(); };
    });
    card.querySelector('button').onclick=()=>{ config.people.splice(i,1); save(); rebuild(); renderPeopleOnly(); };
    el.appendChild(card);
  });
}
const presetSel=$('preset');
Object.entries(PRESETS).forEach(([k,p])=>{ const o=document.createElement('option'); o.value=k; o.textContent=p.label; presetSel.appendChild(o); });
presetSel.onchange=()=>{ config=presetConfig(presetSel.value); save(); rebuild(); renderPanel();
  toast('Preset '+PRESETS[config.preset].label+' diterapkan'); };
$('bizName').oninput=e=>{ config.businessName=e.target.value; save(); rebuildSoon(); };
$('theme').oninput=e=>{ config.theme=e.target.value; save(); rebuildSoon(); };
$('addRoom').onclick=()=>{ config.rooms.push({name:'Ruang Baru '+(config.rooms.length+1),floor:1}); save(); rebuild(); renderPanel(); };
$('addPerson').onclick=()=>{ config.people.push({name:'Nama Baru',role:'Tim',room:0,color:'#2563eb'}); save(); rebuild(); renderPeopleOnly(); };
$('toggle').onclick=()=>$('panel').classList.toggle('hidden');
$('panel').classList.add('hidden');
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
      rooms:data.rooms.map(r=>({name:String(r.name||'Ruang'),floor:clampFloor(r.floor)})),
      people:data.people.map(p=>({name:String(p.name||'Nama'),role:String(p.role||'Tim'),
        room:Math.min(Math.max(0,Number(p.room)||0),data.rooms.length-1),color:p.color||'#2563eb'}))};
    save(); rebuild(); renderPanel(); toast('Konfigurasi diimpor');
  }catch{ toast('File JSON tidak valid'); }
  e.target.value='';
};
$('resetBtn').onclick=()=>{ config=presetConfig(config.preset); save(); rebuild(); renderPanel(); toast('Direset ke contoh preset'); };

// ---------- Toolbar: lantai, kamera, cahaya ----------
function syncToolbar(){
  document.querySelectorAll('.floorBtn').forEach(b=>b.classList.toggle('active',Number(b.dataset.floor)===floorMode));
  document.querySelectorAll('.camBtn').forEach(b=>b.classList.toggle('active',b.dataset.cam==='tur'&&tour));
}
document.querySelectorAll('.floorBtn').forEach(b=>b.onclick=()=>{
  floorMode=Number(b.dataset.floor); tour=false; applyFloorMode(); syncToolbar();
  toast(floorMode===0?'Menampilkan gedung utuh tiga tingkat':'Fokus Lantai '+floorMode);
});
document.querySelectorAll('.camBtn').forEach(b=>b.onclick=()=>{
  const mode=b.dataset.cam;
  if(mode==='tur'){ tour=!tour; }
  else{
    tour=false;
    camGoal = mode==='atas'
      ? {theta:.72,phi:.22,radius:46,target:new THREE.Vector3(0,3,0)}
      : {theta:0,phi:1.28,radius:44,target:new THREE.Vector3(0,5.2,0)};
  }
  syncToolbar();
});
$('lightBtn').onclick=()=>{ lightMode=lightMode==='siang'?'senja':'siang'; applyLightMode();
  toast(lightMode==='senja'?'Mode senja: glow hangat menyala':'Mode siang'); };

// ---------- Loop ----------
const clock=new THREE.Clock();
let elapsed=0;
function tick(){
  requestAnimationFrame(tick);
  const dt=Math.min(clock.getDelta(),.05); elapsed+=dt; const t=elapsed;
  for(const a of animated){
    const ph=a.phase, sp=a.speed||1, tt=(t+ph)*sp;
    const baseY=a.g.userData.baseY||0;
    // Target pose default: idle hidup (napas, goyang halus, berat badan bergeser)
    const P={aLx:Math.sin(tt*1.5)*.07,aLz:-.12,aRx:-Math.sin(tt*1.5)*.07,aRz:.12,
      eL:-.22+Math.sin(tt*1.5+1)*.05,eR:-.22-Math.sin(tt*1.5+1)*.05,
      lL:0,lR:0,kL:.04,kR:.04,hx:Math.sin(tt*.9)*.04,hy:Math.sin(tt*.55)*.32,
      tx:Math.sin(tt*1.5)*.015,ty:Math.sin(tt*.8)*.05,bob:Math.sin(tt*1.5)*.008,lean:0};
    const walking=a.baseX!==null && a.baseX!==undefined && (a.act==='carry'||a.act==='walk'||a.act==='serve');
    if(walking){
      const range=a.act==='carry'?1.7:1.25, wSp=(a.act==='carry'?.5:.4)*sp;
      const cyc=Math.sin((t+ph)*wSp), dir=Math.cos((t+ph)*wSp)>=0?1:-1;
      // Berbalik arah dengan easing di ujung lintasan, bukan putar patah
      const turn=smooth01(Math.min(1,Math.abs(Math.cos((t+ph)*wSp))*2.2));
      a.g.position.x=a.baseX+cyc*range;
      const step=tt*4.6;
      P.bob=Math.abs(Math.sin(step))*.045;
      P.lL=Math.sin(step)*.52; P.lR=-Math.sin(step)*.52;
      P.kL=.12+Math.max(0,Math.sin(step-1.1))*.55;      // lutut menekuk saat kaki mengayun
      P.kR=.12+Math.max(0,-Math.sin(step-1.1))*.55;
      P.ty=Math.sin(step)*.09; P.lean=Math.sin(step)*.035;
      if(a.act==='carry'){ P.aLx=-.92;P.aRx=-.92;P.eL=-.5;P.eR=-.5;P.tx=.1; }
      else { P.aLx=Math.sin(step)*.42*turn;P.aRx=-Math.sin(step)*.42*turn;P.eL=-.35-Math.max(0,-Math.sin(step))*.3;P.eR=-.35-Math.max(0,Math.sin(step))*.3; }
      P.hy=Math.sin(tt*.6)*.18;
      a.g.rotation.y=dampAngle(a.g.rotation.y,(a.baseRot||0)+(dir>0?Math.PI/2:-Math.PI/2)*.88,3.2,dt);
    }
    if(a.act==='stair'){
      const u=(Math.sin(t*.42+ph)*.5+.5), up=Math.cos(t*.42+ph)>=0;
      const e=easeInOut(u);
      a.g.position.set(VOID.x0-1.05,.42+e*(FH*2-.6),VOID.z1-.4-e*6.2);
      a.g.rotation.y=dampAngle(a.g.rotation.y,up?Math.PI:0,3,dt);
      const step=tt*4.4;
      P.bob=Math.abs(Math.sin(step))*.04;
      P.lL=Math.sin(step)*.48;P.lR=-Math.sin(step)*.48;
      P.kL=.25+Math.max(0,Math.sin(step-1))*.6;P.kR=.25+Math.max(0,-Math.sin(step-1))*.6;
      P.aLx=Math.sin(step)*.35;P.aRx=-Math.sin(step)*.35;P.eL=-.4;P.eR=-.4;P.tx=.08;P.ty=Math.sin(step)*.07;
    } else if(a.arms?.length){
      switch(a.act){
        case 'saw': { const s1=Math.sin(tt*4.2); P.aRx=-1.1+s1*.4;P.eR=-.25-Math.max(0,-s1)*.45;
          P.aLx=-.9;P.eL=-.35;P.tx=.2+Math.sin(tt*4.2-.7)*.07;P.hx=.3;P.ty=s1*.05; break; }
        case 'chisel': P.aRx=-.95+Math.sin(tt*6.4)*.13;P.eR=-.5+Math.sin(tt*6.4)*.2;
          P.aLx=-.82;P.eL=-.4;P.tx=.24;P.hx=.4;P.hy=Math.sin(tt*.8)*.12; break;
        case 'barista': P.aRx=-1.0+Math.sin(tt*2.3)*.2;P.aRz=.12+Math.cos(tt*2.3)*.16;P.eR=-.45;
          P.aLx=-.68+Math.cos(tt*2.3)*.14;P.eL=-.55;P.hy=Math.sin(tt*1.1)*.34;P.hx=.14; break;
        case 'cook': P.aRx=-.98;P.aRz=.12+Math.sin(tt*3.1)*.28;P.eR=-.35+Math.cos(tt*3.1)*.18;
          P.aLx=-.52;P.eL=-.6;P.hx=.3;P.tx=.12; break;
        case 'sew': P.aLx=-.9+Math.sin(tt*4.6)*.09;P.aRx=-.9-Math.sin(tt*4.6)*.09;P.eL=-.55;P.eR=-.55;
          P.hx=.37;P.tx=.16; break;
        case 'photo': P.aLx=-1.28;P.aRx=-1.28;P.eL=-.3;P.eR=-.3;P.hy=Math.sin(tt*.8)*.3;P.hx=.05; break;
        case 'cashier': P.aRx=-.85+Math.sin(tt*2.0)*.24;P.eR=-.4;P.aLx=-.42;P.eL=-.7;
          P.hy=Math.sin(tt*1.0)*.38;P.hx=.16; break;
        case 'serve': if(!walking){ P.aRx=-1.42+Math.sin(tt*1.5)*.16;P.aRz=.46;P.eR=-.15;
          P.aLx=-.28;P.eL=-.5;P.hy=Math.sin(tt*.75)*.32; } break;
        case 'phone': { const on=pulse(tt,7.5,.55);   // transisi telepon<->ketik ber-easing
          P.aRx=(-.92)*(1-on)+(-2.15)*on; P.aRz=.12*(1-on)+(-.3)*on; P.eR=(-.5)*(1-on)+(-.9)*on;
          P.aLx=-.92+Math.cos(tt*5.6)*.07*(1-on); P.eL=-.5;
          P.hx=.3*(1-on)+.04*on; P.hy=.22*on; P.tx=.1*(1-on); break; }
        case 'type': P.aLx=-.92+Math.sin(tt*5.8)*.07;P.aRx=-.92+Math.cos(tt*5.8)*.07;
          P.eL=-.5+Math.sin(tt*5.8+1.2)*.09;P.eR=-.5+Math.cos(tt*5.8+1.2)*.09;
          P.hx=.3+Math.sin(tt*1.2)*.045;P.tx=.1; break;
        case 'coffee': { const sip=pulse(tt,5.2,.42);
          P.aRx=.55-sip*1.35;P.eR=-.5-sip*.75;P.aLx=.5;P.eL=-.55;
          P.hy=Math.sin(tt*.6)*.3*(1-sip);P.hx=-.12*sip; break; }
        case 'look': P.aLx=-.68;P.aRx=-.68;P.eL=-.45;P.eR=-.45;
          P.hx=.36+Math.sin(tt*.55)*.07;P.tx=.09;P.hy=Math.sin(tt*.5)*.2; break;
        case 'walk': case 'carry': break; // pose jalan dihitung di atas
        default: break;
      }
    }
    if(a.mixer) rbUpdate(a,t,dt); // avatar Rocketbox: klip + morph + ketik prosedural
    // Terapkan pose dengan damping (follow-through: kepala lebih lambat dari badan)
    const R=11;
    if(!a.mixer && a.arms?.length){
      const [aL,aR]=a.arms;
      aL.rotation.x=damp(aL.rotation.x,P.aLx,R,dt); aL.rotation.z=damp(aL.rotation.z,P.aLz,R,dt);
      aR.rotation.x=damp(aR.rotation.x,P.aRx,R,dt); aR.rotation.z=damp(aR.rotation.z,P.aRz,R,dt);
      if(a.elbows?.length){ a.elbows[0].rotation.x=damp(a.elbows[0].rotation.x,P.eL,R,dt);
        a.elbows[1].rotation.x=damp(a.elbows[1].rotation.x,P.eR,R,dt); }
    }
    if(!a.mixer && a.legs?.length){
      a.legs[0].rotation.x=damp(a.legs[0].rotation.x,P.lL,14,dt);
      a.legs[1].rotation.x=damp(a.legs[1].rotation.x,P.lR,14,dt);
      if(a.knees?.length){ a.knees[0].rotation.x=damp(a.knees[0].rotation.x,P.kL,14,dt);
        a.knees[1].rotation.x=damp(a.knees[1].rotation.x,P.kR,14,dt); }
    }
    if(!a.mixer && a.torso){
      a.torso.rotation.x=damp(a.torso.rotation.x,P.tx,7,dt);
      a.torso.rotation.y=damp(a.torso.rotation.y,P.ty,7,dt);
      a.torso.rotation.z=damp(a.torso.rotation.z,P.lean,7,dt);
      const br=1+Math.sin(tt*1.5)*.012;               // napas
      a.torso.scale.set(br,1,br);
    }
    if(!a.mixer && a.head){
      a.headLag=damp(a.headLag,P.hy,4.5,dt);           // kepala menyusul (follow-through)
      a.head.rotation.y=a.headLag;
      a.head.rotation.x=damp(a.head.rotation.x,P.hx,6,dt);
      a.head.rotation.z=damp(a.head.rotation.z,-P.lean*.7,6,dt);
    }
    if(!a.mixer && a.eyes?.length){                                 // kedip berkala halus
      const cyc=(t+ph*3)%(a.blink||3.4);
      const lid=cyc<.16?1-Math.sin(cyc/.16*Math.PI)*.88:1;
      for(const e of a.eyes) e.scale.y=Math.max(.12,lid);
    }
    a.g.position.y=baseY+P.bob;
  }
  if(t-(tick._shadowT||0)>.12){ tick._shadowT=t; renderer.shadowMap.needsUpdate=true; }
  if(liftCabin) liftCabin.position.y=.15+easeInOut(Math.sin(t*.3)*.5+.5)*(FH*2);
  if(holo){ holo.position.y=1.95+Math.sin(t*1.2)*.06; holo.rotation.y=.5+Math.sin(t*.55)*.13; }
  if(tour){ cam.theta+=dt*.21; cam.phi=1.0+Math.sin(t*.33)*.13; camGoal=null; applyCam(); }
  else if(camGoal){
    const k=1-Math.exp(-4.2*dt);
    cam.theta+=(camGoal.theta-cam.theta)*k;
    cam.phi+=(camGoal.phi-cam.phi)*k;
    cam.radius+=(camGoal.radius-cam.radius)*k;
    cam.target.lerp(camGoal.target,k);
    if(Math.abs(camGoal.radius-cam.radius)<.05) camGoal=null;
    applyCam();
  }
  renderer.render(scene,camera);
}
applyCam(); rebuild(); renderPanel(); syncToolbar(); tick();
window.__kantor3d={PRESETS,presetConfig,animated,get config(){return config},get floorMode(){return floorMode},
  get lightMode(){return lightMode},renderer,scene,camera,cam,applyCam,
  get rbStats(){return rbStats},get camGoal(){return camGoal},set camGoal(v){camGoal=v},floorGroups:()=>floorGroups};
