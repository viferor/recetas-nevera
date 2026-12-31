{
const $=i=>document.getElementById(i),KEY='recetas-nevera-v1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
let S={ing:[],sel:[],buy:[],hist:[]},antes=null,edit=false,ocupado=false;
try{const s=JSON.parse(localStorage.getItem(KEY));for(const k in S)if(Array.isArray(s?.[k]))S[k]=s[k]}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{say('No se ha podido guardar en este navegador.')}};
const say=t=>{$('msg').textContent=t};
const url=ps=>'https://cookidoo.es/search/es-ES?query='+encodeURIComponent(ps.join(' '));
const elegidos=()=>S.sel.map(id=>S.ing.find(i=>i.id===id)).filter(Boolean);
const palabras=()=>[...new Set(elegidos().map(i=>clasifica(i.n).busca))];

function mete(nombres){
  const hay=new Set(S.ing.map(i=>llano(i.n)));let k=0;
  for(const n of nombres.map(x=>x.trim()).filter(Boolean)){if(hay.has(llano(n)))continue;hay.add(llano(n));S.ing.push({id:uid(),n});k++}
  save();pinta();return k;
}
function pinta(){
  const G=[['f','Para gastar primero'],['d','Despensa y congelador'],['b','Básicos, picoteo y bebidas']];
  $('ing').innerHTML=G.map(([g,t])=>{const l=S.ing.filter(i=>clasifica(i.n).grupo===g);if(!l.length)return'';
    const c=l.map(i=>edit?`<li><input id="i-${i.id}" data-n="${i.id}" value="${esc(i.n)}" aria-label="Alimento"><button class="x" data-del="${i.id}" aria-label="Quitar ${esc(i.n)}">×</button></li>`
      :`<li><button class="chip" data-id="${i.id}" aria-pressed="${S.sel.includes(i.id)}">${esc(i.n)}</button></li>`).join('');
    return `<h3>${t}</h3><ul class="${edit?'ed':'chips'}">${c}</ul>`}).join('');
  const n=S.ing.length;
  $('ayuda').textContent=!n?'Todavía no hay nada. Sube una captura, escribe lo que tienes o prueba con un ejemplo.':edit?'Corrige los nombres o quita lo que ya no tengas.':'Toca de uno a cuatro alimentos que quieras gastar y busca.';
  $('demo').hidden=!!n;$('editar').hidden=$('vaciar').hidden=$('azar').hidden=!n;$('deshacer').hidden=!antes;
  $('editar').textContent=edit?'Terminar':'Corregir la lista';
  barra();
}
function barra(){
  const p=palabras();$('barra').hidden=!p.length||edit;
  $('elegido').textContent=p.join(' + ');$('ir').href=url(p);
}
function pintaHist(){
  $('buscado').hidden=!S.hist.length;
  $('hist').innerHTML=S.hist.map(h=>`<li><a href="${esc(url(h))}" target="_blank" rel="noopener">${esc(h.join(' + '))}</a></li>`).join('');
}
function pintaCompra(){
  $('lista').innerHTML=S.buy.map(b=>`<li class="${b.ok?'ok':''}"><label><input type="checkbox" id="b-${b.id}" data-b="${b.id}" ${b.ok?'checked':''}><span>${esc(b.n)}</span></label><button class="x" data-bd="${b.id}" aria-label="Quitar ${esc(b.n)}">×</button></li>`).join('');
  const f=S.buy.filter(b=>!b.ok).length;
  $('cayuda').textContent=f?`${f} por comprar.`:S.buy.length?'Todo comprado.':'Apunta aquí lo que le falte a la receta que elijas.';
  $('copiar').hidden=!f;$('comprado').hidden=!S.buy.some(b=>b.ok);
}
$('foto').onchange=async e=>{
  const fs=[...e.target.files];e.target.value='';if(!fs.length||ocupado)return;
  ocupado=true;$('foto').disabled=true;let k=0,t=0,mal=0;
  for(const f of fs)try{const m=await createImageBitmap(f),r=await leeCaptura(m,say);m.close();t+=r.length;k+=mete(r)}catch(x){console.error(x);mal++}
  ocupado=false;$('foto').disabled=false;
  say(mal?'No se ha podido leer alguna imagen. Prueba con capturas más cortas o en JPG o PNG.':!t?'No he encontrado productos. El lector entiende texto, no fotos de comida.':k?`${k} productos añadidos. Dales un repaso, sobre todo a los nombres cortados.`:'Esos productos ya estaban en la lista.');
  if(k)$('casa').scrollIntoView();
};
$('ing').onclick=e=>{
  const c=e.target.closest('[data-id]'),d=e.target.closest('[data-del]');
  if(c){const id=c.dataset.id,on=S.sel.includes(id);
    if(!on&&elegidos().length>=4)return say2('Con más de cuatro casi no salen recetas. Quita alguno.');
    S.sel=on?S.sel.filter(x=>x!==id):[...S.sel,id];c.setAttribute('aria-pressed',!on);say2('');save();barra()}
  if(d){antes=[...S.ing];S.ing=S.ing.filter(i=>i.id!==d.dataset.del);S.sel=S.sel.filter(x=>x!==d.dataset.del);save();pinta()}
};
const say2=t=>{$('msg2').textContent=t};
$('ing').oninput=e=>{const i=S.ing.find(x=>x.id===e.target.dataset.n);if(i){i.n=e.target.value;save()}};
$('editar').onclick=()=>{edit=!edit;if(!edit){S.ing=S.ing.filter(i=>i.n.trim());save()}pinta()};
$('vaciar').onclick=()=>{antes=[...S.ing];S.ing=[];S.sel=[];edit=false;save();pinta()};
$('deshacer').onclick=()=>{S.ing=antes;antes=null;save();pinta()};
$('demo').onclick=()=>mete(['Pechuga de pollo','Brócoli','Queso gorgonzola','Nata para cocinar','Espinacas','Huevos','Setas','Garbanzos cocidos','Tagliatelle','Cebolla']);
$('nuevo').onsubmit=e=>{e.preventDefault();mete($('alimento').value.split(/[,\n]/));$('alimento').value=''};
$('azar').onclick=()=>{
  const de=l=>{const v=S.ing.filter(i=>l.includes(clasifica(i.n).busca));return v[Math.floor(Math.random()*v.length)]};
  const p=[de(CARNES),de(VERDES)].filter(Boolean);
  if(!p.length)return say2('No hay carne, pescado ni verdura en la lista para combinar.');
  S.sel=p.map(i=>i.id);edit=false;save();pinta();say2('');
};
$('limpiar').onclick=()=>{S.sel=[];save();pinta()};
$('ir').onclick=()=>{const p=palabras(),k=p.join();S.hist=[p,...S.hist.filter(h=>h.join()!==k)].slice(0,8);save();pintaHist()};
$('fcompra').onsubmit=e=>{e.preventDefault();for(const n of $('falta').value.split(',').map(s=>s.trim()).filter(Boolean))S.buy.push({id:uid(),n,ok:false});$('falta').value='';save();pintaCompra()};
$('lista').onchange=e=>{const b=S.buy.find(x=>x.id===e.target.dataset.b);if(b){b.ok=e.target.checked;save();pintaCompra()}};
$('lista').onclick=e=>{const d=e.target.closest('[data-bd]');if(d){S.buy=S.buy.filter(b=>b.id!==d.dataset.bd);save();pintaCompra()}};
$('comprado').onclick=()=>{const c=S.buy.filter(b=>b.ok).map(b=>b.n);S.buy=S.buy.filter(b=>!b.ok);mete(c);pintaCompra()};
$('copiar').onclick=async()=>{try{await navigator.clipboard.writeText(S.buy.filter(b=>!b.ok).map(b=>'- '+b.n).join('\n'));$('cayuda').textContent='Lista copiada.'}catch{$('cayuda').textContent='El navegador no deja copiar.'}};
pinta();pintaHist();pintaCompra();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
