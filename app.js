{
const $=i=>document.getElementById(i),KEY='recetas-nevera-v1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
let S={ing:[],sel:[],buy:[],hist:[]},antes=null,edit=false,tope=12,suerte=null,ocupado=false;
try{const s=JSON.parse(localStorage.getItem(KEY));for(const k in S)if(Array.isArray(s?.[k]))S[k]=s[k]}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{say('No se ha podido guardar en este navegador.')}};
const say=t=>{$('msg').textContent=t};
const url=ps=>'https://cookidoo.es/search/es-ES?query='+encodeURIComponent(ps.join(' '));
const elegidos=()=>S.sel.map(id=>S.ing.find(i=>i.id===id&&!i.no)).filter(Boolean);
const palabras=()=>[...new Set(elegidos().map(i=>clasifica(i.n).busca))];

function mete(nombres){
  let k=0;
  for(const n of nombres.map(x=>x.trim()).filter(Boolean)){
    const ya=S.ing.find(i=>llano(i.n)===llano(n));
    if(!ya){S.ing.push({id:uid(),n});k++}else if(ya.no){ya.no=false;k++} // vuelve a haber
  }
  save();pinta();return k;
}
function pinta(){
  const G=[['f','Para gastar primero'],['d','Despensa y congelador'],['b','Básicos, picoteo y bebidas'],['x','Se ha acabado (toca cuando vuelvas a tenerlo)']];
  $('ing').innerHTML=G.map(([g,t])=>{const l=S.ing.filter(i=>g==='x'?i.no&&!edit:clasifica(i.n).grupo===g&&(edit||!i.no));if(!l.length)return'';
    const c=l.map(i=>edit?`<li><input id="i-${i.id}" data-n="${i.id}" value="${esc(i.n)}" aria-label="Alimento"><button class="x" data-del="${i.id}" aria-label="Quitar ${esc(i.n)}">×</button></li>`
      :g==='x'?`<li><button class="chip fin" data-vuelve="${i.id}">${esc(i.n)}</button></li>`
      :`<li><button class="chip" data-id="${i.id}" aria-pressed="${S.sel.includes(i.id)}">${esc(i.n)}</button></li>`).join('');
    return `<h3>${t}</h3><ul class="${edit?'ed':'chips'}">${c}</ul>`}).join('');
  const n=S.ing.length;
  $('ayuda').textContent=!n?'Todavía no hay nada. Sube una captura, escribe lo que tienes o prueba con un ejemplo.':edit?'Corrige los nombres o quita lo que ya no tengas.':`${S.ing.filter(i=>!i.no).length} productos en casa. La lista se queda guardada: toca un producto para marcar que se ha acabado o para buscar recetas con él.`;
  $('demo').hidden=!!n;$('editar').hidden=$('ver').hidden=$('copialista').hidden=!n;$('vaciar').hidden=!n||!edit;$('vaciar').textContent='Borrar toda la lista';seguro=false;$('deshacer').hidden=!antes;
  $('editar').textContent=edit?'Terminar':'Añadir o quitar productos';
  barra();ideas();
}
let seguro=false;
const enCasa=()=>new Set(S.ing.filter(i=>!i.no).map(i=>clasifica(i.n).busca));
const FIL=['tipo','ftiempo','fdif','fpax','ffalta','fapa','fcarne','forden','flleva','fsin'],BASE={fpax:'4',ffalta:'2',forden:'falta'};
const pasoHTML=t=>esc(t).replace(/\{([^}]*)\}/g,(_,c)=>`<span class="tm">${ajuste(c)}</span>`);
const idea=(p,az)=>{const r=RECETAS[p.n],fijo=/Postres|masas/.test(p.tipo),n=fijo?4:+$('fpax').value;
const F=FOTOS[p.n],mia=mias.url[p.n],src=mia||F&&'fotos/'+F.f,img=src?`<img src="${esc(src)}" alt="" loading="lazy" decoding="async" width="600" height="450">`:dibujo(p.tipo);
return `<div class="idea ${az?'azar':''}" data-p="${esc(p.n)}"><div class="mini">${img}</div><h4>${esc(p.n)}</h4><div>${r.min} min, dificultad ${DIF[r.dif].toLowerCase()}</div>${p.falta.length?`<div class="no">Falta: ${p.falta.map(esc).join(', ')}</div>`:`<div>Tienes: ${p.usa.map(esc).join(', ')}</div>`}<div class="row"><a class="btn" href="${esc(url([p.q]))}" target="_blank" rel="noopener">Ver en Cookidoo</a>${p.falta.length?'<button data-apunta>Apuntar lo que falta</button>':''}</div>
<details ${az?'open':''}><summary>Ver preparación</summary>${src?`<figure>${img}<figcaption>${mia?'Tu foto':`Foto orientativa: ${esc(F.a)}, <a href="${esc(F.p)}" target="_blank" rel="noopener">${esc(F.l)}</a>`}</figcaption></figure>`:''}<div class="row"><label class="btn">${mia?'Cambiar mi foto':'Poner mi foto'}<input type="file" accept="image/*" data-foto></label>${mia?'<button data-quitafoto>Quitar mi foto</button>':''}</div><div class="prep"><div><h5>${fijo?'Ingredientes':'Para '+n+' personas'}</h5><ul>${r.ing.map(i=>`<li>${esc(escala(i,n/4))}</li>`).join('')}</ul></div><div><h5>Preparación</h5><ol>${r.pasos.map(x=>`<li>${pasoHTML(x)}</li>`).join('')}</ol>${n<4?'<p class="soft">Los tiempos son para 4. Con menos cantidad, mira el punto unos minutos antes. El agua para cocinar con Varoma no se reduce.</p>':''}</div></div></details></div>`};
const trozos=t=>llano(t).split(',').map(s=>s.trim().replace(/(es|s)$/,'')).filter(s=>s.length>1);
function filtrados(){
  const v=Object.fromEntries(FIL.map(i=>[i,$(i).value])),si=trozos(v.flleva),no=trozos(v.fsin),R=p=>RECETAS[p.n];
  const l=platosPosibles(enCasa(),v.ffalta==='x').filter(p=>{const r=R(p),t=llano(p.n+' '+r.ing.join(' ')+' '+p.ing.flat().join(' '));
    return(!v.tipo||p.tipo===v.tipo)&&(!v.ftiempo||r.min<=+v.ftiempo)&&(!v.fdif||r.dif<=+v.fdif)&&(v.ffalta==='x'||p.falta.length<=+v.ffalta)
      &&(!v.fapa||(v.fapa==='h'?!r.horno:r.solo))&&(!v.fcarne||!r.carne)&&si.every(s=>t.includes(s))&&!no.some(s=>t.includes(s))});
  const O={min:(x,y)=>R(x).min-R(y).min,dif:(x,y)=>R(x).dif-R(y).dif||R(x).min-R(y).min,usa:(x,y)=>y.usa.length-x.usa.length||x.falta.length-y.falta.length,abc:(x,y)=>x.n.localeCompare(y.n,'es')}[v.forden];
  return O?l.sort(O):l;
}
function ideas(){
  const abiertas=new Set([...document.querySelectorAll('#ideas .idea:not(.azar) details[open]')].map(d=>d.closest('.idea').dataset.p));
  const l=filtrados(),ya=l.filter(p=>!p.falta.length).length,porFalta=$('forden').value==='falta';
  $('platos').hidden=!S.ing.length;
  $('nofiltros').hidden=FIL.every(i=>$(i).value===(BASE[i]||''));
  const az=suerte&&l.find(p=>p.n===suerte);let g=-1,h=az?idea(az,true):'';
  for(const p of l.slice(0,tope)){const f=Math.min(p.falta.length,3);if(porFalta&&f!==g){g=f;h+=`<h3>${['Lo tienes todo','Te falta un ingrediente','Te faltan dos ingredientes','Te faltan tres o más'][g]}</h3>`}h+=idea(p)}
  $('ideas').innerHTML=h;for(const d of document.querySelectorAll('#ideas .idea:not(.azar) details'))if(abiertas.has(d.closest('.idea').dataset.p))d.open=true;$('mas').hidden=l.length<=tope;$('azar').hidden=!l.length;
  $('payuda').textContent=l.length?`${l.length} ${l.length===1?'receta':'recetas'}. De ${ya===1?'una':ya||'ninguna'} tienes en casa todos los ingredientes principales.`:'Ninguna receta cumple todos los filtros. Quita alguno.';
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
  const v=e.target.closest('[data-vuelve]');
  if(v){const i=S.ing.find(x=>x.id===v.dataset.vuelve);if(i)mete([i.n]);return}
  const c=e.target.closest('[data-id]'),d=e.target.closest('[data-del]');
  if(c){const id=c.dataset.id,on=S.sel.includes(id);
    if(!on&&elegidos().length>=4)return say2('Con más de cuatro casi no salen recetas. Quita alguno.');
    S.sel=on?S.sel.filter(x=>x!==id):[...S.sel,id];c.setAttribute('aria-pressed',!on);say2('');save();barra()}
  if(d){antes=[...S.ing];S.ing=S.ing.filter(i=>i.id!==d.dataset.del);S.sel=S.sel.filter(x=>x!==d.dataset.del);save();pinta()}
};
const say2=t=>{$('msg2').textContent=t};
$('ing').oninput=e=>{const i=S.ing.find(x=>x.id===e.target.dataset.n);if(i){i.n=e.target.value;save()}};
$('editar').onclick=()=>{edit=!edit;if(!edit){S.ing=S.ing.filter(i=>i.n.trim());save()}pinta()};
$('vaciar').onclick=()=>{if(!seguro){seguro=true;$('vaciar').textContent='¿Seguro? Pulsa otra vez para borrarla';return}antes=[...S.ing];S.ing=[];S.sel=[];edit=false;save();pinta()};
$('deshacer').onclick=()=>{S.ing=antes;antes=null;save();pinta()};
$('acabado').onclick=()=>{const l=elegidos();for(const i of l){i.no=true;if(!S.buy.some(b=>!b.ok&&llano(b.n)===llano(i.n)))S.buy.push({id:uid(),n:i.n,ok:false})}S.sel=[];save();pinta();pintaCompra();say2(`${l.map(i=>i.n).join(', ')}: apuntado en la compra. Sigue en tu lista fija.`)};
$('copialista').onclick=async()=>{try{await navigator.clipboard.writeText(S.ing.map(i=>i.n).join(', '));say2('Lista copiada. Pégala en «Añadir» en otro dispositivo o guárdala como copia.')}catch{say2('El navegador no deja copiar.')}};
$('tipo').innerHTML='<option value="">Todos los platos</option>'+Object.keys(PLATOS).map(t=>`<option>${t}</option>`).join('');
let fil={};try{fil=JSON.parse(localStorage.getItem(KEY+'-filtros'))||{}}catch{}
for(const i of FIL){if(fil[i]!=null)$(i).value=fil[i];if($(i).selectedIndex===-1)$(i).value=BASE[i]||''}
const cambia=()=>{tope=12;suerte=null;try{localStorage.setItem(KEY+'-filtros',JSON.stringify(Object.fromEntries(FIL.map(i=>[i,$(i).value]))))}catch{}ideas()};
$('filtros').addEventListener('input',cambia);
$('nofiltros').onclick=()=>{for(const i of FIL)$(i).value=BASE[i]||'';cambia()};
$('mas').onclick=()=>{tope+=20;ideas()};
$('ideas').onchange=async e=>{const f=e.target.matches('[data-foto]')&&e.target.files[0];if(!f)return;const n=e.target.closest('.idea').dataset.p;try{await guardaMia(n,f);ideas()}catch{$('payuda').textContent='No se ha podido guardar la foto. Prueba con un JPG o PNG.';$('payuda').scrollIntoView({block:'center'})}};
$('ideas').onclick=async e=>{const q=e.target.closest('[data-quitafoto]');if(q){await quitaMia(q.closest('.idea').dataset.p).catch(()=>{});ideas();return}
  const b=e.target.closest('[data-apunta]');if(!b)return;const p=platosPosibles(enCasa(),true).find(x=>x.n===b.closest('.idea').dataset.p);for(const n of p.falta)if(!S.buy.some(x=>!x.ok&&llano(x.n)===llano(n)))S.buy.push({id:uid(),n,ok:false});save();pintaCompra();b.textContent='Apuntado';b.disabled=true};
navigator.storage?.persist?.().catch(()=>{});
$('demo').onclick=()=>mete(['Pechuga de pollo','Brócoli','Queso gorgonzola','Nata para cocinar','Espinacas','Huevos','Setas','Garbanzos cocidos','Tagliatelle','Cebolla']);
$('nuevo').onsubmit=e=>{e.preventDefault();mete($('alimento').value.split(/[,\n]/));$('alimento').value=''};
$('azar').onclick=()=>{const l=filtrados(),min=Math.min(...l.map(p=>p.falta.length)),m=l.filter(p=>p.falta.length===min&&p.n!==suerte),v=m.length?m:l;suerte=v[Math.floor(Math.random()*v.length)].n;ideas();document.querySelector('.idea.azar')?.scrollIntoView({block:'center'})};
$('limpiar').onclick=()=>{S.sel=[];save();pinta()};
$('ir').onclick=()=>{const p=palabras(),k=p.join();S.hist=[p,...S.hist.filter(h=>h.join()!==k)].slice(0,8);save();pintaHist()};
$('fcompra').onsubmit=e=>{e.preventDefault();for(const n of $('falta').value.split(',').map(s=>s.trim()).filter(Boolean))S.buy.push({id:uid(),n,ok:false});$('falta').value='';save();pintaCompra()};
$('lista').onchange=e=>{const b=S.buy.find(x=>x.id===e.target.dataset.b);if(b){b.ok=e.target.checked;save();pintaCompra()}};
$('lista').onclick=e=>{const d=e.target.closest('[data-bd]');if(d){S.buy=S.buy.filter(b=>b.id!==d.dataset.bd);save();pintaCompra()}};
$('comprado').onclick=()=>{const c=S.buy.filter(b=>b.ok).map(b=>b.n);S.buy=S.buy.filter(b=>!b.ok);mete(c);pintaCompra()};
$('copiar').onclick=async()=>{try{await navigator.clipboard.writeText(S.buy.filter(b=>!b.ok).map(b=>'- '+b.n).join('\n'));$('cayuda').textContent='Lista copiada.'}catch{$('cayuda').textContent='El navegador no deja copiar.'}};
pinta();pintaHist();pintaCompra();
cargaMias().then(()=>{if(Object.keys(mias.url).length)ideas()}).catch(()=>{});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
