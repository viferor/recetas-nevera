// Lee capturas de Mercadona en el propio dispositivo con Tesseract. No envía nada fuera.
const lector={w:null,aviso:null};
async function motor(){
  if(lector.w)return lector.w;
  const base=new URL('lector/',document.baseURI).href;
  if(!self.Tesseract)await new Promise((r,j)=>{const s=document.createElement('script');s.src=base+'tesseract.min.js';s.onload=r;s.onerror=()=>j(Error('lector'));document.head.append(s)});
  lector.w=await Tesseract.createWorker('spa',1,{workerPath:base+'worker.min.js',corePath:base.replace(/\/$/,''),langPath:base.replace(/\/$/,''),gzip:true});
  await lector.w.setParameters({tessedit_pageseg_mode:'6'});
  return lector.w;
}
const PRECIO=/\d\s*[.,]\s*\d{2}|€|\/\s*(ud|pack|kg)/i;
const RUIDO=/total aproximado|tramitar|^carro$|mis listas|buscar|a[nñ]adir (todo|al carro)/i;
const SECCION=/especias y|legumbres y|caramelos y|charcuter|congelados$|caldos y|^fruta y|y verdura|leche y mant|y pasteler|platos prep|postres y|^aperitivos$|^bodega$|^carne$/i;
function limpia(s){
  return s.replace(/^\d+\s*%.{0,3}/,"").replace(/[|_~—–«»“”"*=<>{}\[\]]/g,' ').replace(/\s+/g,' ').trim()
    .replace(/\s+[HM][a-zñ]{0,8}\s*[.,…]+\s*$|\sH(ac?e?n?d?a?d?)?$/i,'').replace(/\s*\b[HM]{1,2}acendado\b/gi,'')
    .replace(/\s*[.,…]+\s*$/,'').replace(/^[^\p{L}\d]+|[^\p{L}\d%]+$/gu,'').trim();
}
// Inicio de la primera palabra real: ignora manchas de la foto del producto
const inicio=l=>(l.words.find(p=>/\p{L}{2}/u.test(p.text))||l).bbox.x0;
const lineas=d=>(d.blocks||[]).flatMap(b=>b.paragraphs.flatMap(p=>p.lines)).sort((a,b)=>a.bbox.y0-b.bbox.y0);
async function trozo(w,img,x,y,an,al,k){
  const c=document.createElement('canvas');c.width=Math.round(an*k);c.height=Math.round(al*k);
  const g=c.getContext('2d');g.imageSmoothingQuality='high';g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,x,y,an,al,0,0,c.width,c.height);
  return lineas((await w.recognize(c,{},{text:true,blocks:true})).data);
}
async function leeCaptura(img,avisa){
  avisa('Preparando el lector…');
  const w=await motor(),W=img.width,H=img.height,out=[];
  if(H/W>1.5){ // captura de móvil: solo la columna de nombres y precios
    const k=900/W,alto=W*3,paso=alto-W*.45,n=Math.max(1,Math.ceil((H-alto)/paso)+1);
    for(let i=0;i<n;i++){
      avisa(`Leyendo la captura: ${i+1} de ${n}`);
      const y0=i*paso,al=Math.min(alto,H-y0);let nom=[];
      for(const l of await trozo(w,img,W*.205,y0,W*.405,al,k)){
        const t=l.text.trim();
        if(PRECIO.test(t)){
          const y=y0+l.bbox.y0/k,nombre=limpia(nom.join(' '));nom=[];
          if(nombre.length<3)continue;
          const ya=out.find(o=>Math.abs(o.y-y)<W*.12);
          if(!ya)out.push({y,nombre});else if(nombre.length>ya.nombre.length)ya.nombre=nombre;
        }else if(!/\p{L}{2}/u.test(t)||/^\W*\d+\s*%/.test(t))continue;
        else if(inicio(l)<W*.018*k||SECCION.test(t)||RUIDO.test(t)){nom=[]}
        else if(/\p{L}{2}/u.test(t)&&!/^\/?\s*(ud|pack)/i.test(t)&&l.confidence>15)nom.push(t);
      }
    }
  }
  if(out.length>=2)return out.sort((a,b)=>a.y-b.y).map(o=>o.nombre);
  // otra clase de lista o tique: una línea, un producto
  const res=[],k=Math.min(2.5,1400/W),alto=Math.max(400,2400/k),n=Math.ceil(H/alto);
  for(let i=0;i<n;i++){avisa(`Leyendo la imagen: ${i+1} de ${n}`);
    for(const l of await trozo(w,img,0,i*alto,W,Math.min(alto,H-i*alto),k)){
      const t=limpia(l.text.replace(/\d+[.,]\d{2}.*$/,'').replace(/^\s*\d+\s+/,''));
      if(l.confidence>55&&/\p{L}{4}/u.test(t)&&!RUIDO.test(t)&&!SECCION.test(t))res.push(t);
    }}
  return res;
}
