
{
/* ============ NEGOCIO Y MENÚ (precios del menú del dueño) ============ */
const WA='584121482458', EXTRA=2.5;
const QUITA={perros:['Cebolla','Papas','Ensalada','Salsas'],pan:['Cebolla','Papas','Lechuga','Tomate','Salsas'],burger:['Cebolla','Papas','Lechuga','Tomate','Pepinillo','Salsas'],club:['Lechuga','Tomate','Salsas'],papas:['Salsas']};
const EXTRAS=['Queso amarillo','Tocineta','Huevo'];
const P='{{R}}assets/p/', A='{{P}}';
const PROMOS=[ /* activa:false para ocultar una promo */
 {id:'duo-flash',activa:true,tag:'Promo nueva',t:'Promo Dúo Flash:',k:'2 por 8,90$',d:'Dos Flash Cheese con pan brioche, carne, queso, ketchup, mostaza, cebolla y pepinillos. Para compartir o para ti solito.',fine:'Precio a BCV · Ahorras 2,30$ frente a pedirlas por separado. Confirmamos disponibilidad al pedir.'}
];
const MENU=[
 {id:'promos',n:'Promos',base:'Precio a BCV. Confirmamos disponibilidad por WhatsApp.',q:['Cebolla','Pepinillos','Mostaza','Ketchup'],ex:false,items:[
  {id:'duo-flash',n:'Promo Dúo Flash',d:'2 Flash Cheese · para compartir o para ti solito',p:8.9}]},
 {id:'perros',n:'Perros calientes',img:P+'cat-perros-2.webp',base:'Todos llevan pan, salchicha tipo Wiener, ensalada, cebolla, papitas y salsas.',q:QUITA.perros,ex:true,items:[
  {id:'llanerito',n:'Llanerito',d:'Queso blanco',p:2.5},{id:'amarillito',n:'Amarillito',d:'Queso amarillo',p:3.5},
  {id:'perro-especial',n:'Especial',d:'Queso amarillo, tocineta y pepinillo',p:4.5},{id:'puyao',n:'Puyao',d:'Queso amarillo, tocineta, pepinillo y huevos',p:5.5}]},
 {id:'flash',n:'Línea Flash',base:'Cheeseburgers con pan brioche, ketchup, mostaza, cebolla y pepinillos. Precio a BCV.',q:['Cebolla','Pepinillos','Mostaza','Ketchup'],ex:true,items:[
  {id:'flash-cheese',n:'Flash Cheese',d:'1 carne + 1 queso',p:5.6},
  {id:'flash-doble',n:'Flash Doble Cheese',d:'2 carnes + 2 quesos',p:7.9},
  {id:'flash-triple',n:'Flash Triple Cheese',d:'3 carnes + 3 quesos',p:9.9}]},
 {id:'hamburguesas',n:'Hamburguesas',img:P+'g5.webp',base:'Todas llevan pan brioche, proteína, lechuga, tomate, cebolla morada, pepinillo, papitas y salsas.',q:QUITA.burger,ex:true,items:[
  {id:'h-sencilla',n:'Sencilla',d:'Carne',p:6},{id:'h-clasica',n:'Clásica',d:'Carne, queso amarillo y tocineta',p:7},
  {id:'h-especial',n:'Especial',d:'Carne o pollo, doble tocineta, doble huevo y queso amarillo',p:9,el:{t:'¿Carne o pollo?',l:[{n:'Carne'},{n:'Pollo'}]}},
  {id:'h-2ble',n:'2ble',d:'Doble carne, queso amarillo y tocineta',p:11},{id:'h-chicken',n:'Chicken',d:'Pollo',p:7},
  {id:'h-chicken-esp',n:'Chicken Especial',d:'Pollo, queso amarillo y tocineta',p:8},
  {id:'h-bacon',n:'Bacon Cheese',d:'Doble carne, doble queso amarillo, doble tocineta y pepinillo',p:12},
  {id:'h-mixta',n:'Mixta',d:'Carne y pollo, queso amarillo y tocineta',p:11},
  {id:'h-burriao',n:'Fercho Burriao',d:'Carne, pollo, chuleta ahumada, huevo, queso amarillo y tocineta',p:14}]},
 {id:'pepitos',n:'Pepitos',img:P+'g2.webp',base:'Todos llevan pan campesino, lechuga, tomate, cebolla, proteína, papitas, queso amarillo, tocineta y salsas.',q:QUITA.pan,ex:true,items:[
  {id:'pepiperro',n:'Pepiperro',d:'Pan de perro con carne, pollo o mixto',p:6.5,el:{t:'¿Qué proteína?',l:[{n:'Carne'},{n:'Pollo'},{n:'Mixto'}]}},
  {id:'medio-pepito',n:'½ Pepito',d:'Pollo, carne o mixto',el:{t:'¿Qué proteína?',l:[{n:'Pollo',p:10},{n:'Carne',p:11},{n:'Mixto',p:12}]}},
  {id:'pepito-fercho',n:'Pepito Fercho',d:'El pepito completo. Pollo, carne o mixto',el:{t:'¿Qué proteína?',l:[{n:'Pollo',p:20},{n:'Carne',p:22},{n:'Mixto',p:24}]}}]},
 {id:'shawarmas',n:'Shawarmas',img:P+'g4.webp',base:'Todos llevan pan árabe, lechuga, tomate, cebolla, proteína, papitas, queso amarillo, tocineta y salsas.',q:QUITA.pan,ex:true,items:[
  {id:'shaw-normal',n:'Shaw Normal',d:'Pollo o carne',el:{t:'¿Qué proteína?',l:[{n:'Pollo',p:10},{n:'Carne',p:11}]}},{id:'shaw-mixto',n:'Shaw Mixto',d:'Carne y pollo',p:12}]},
 {id:'club',n:'Club House',base:'4 piezas con papas fritas y 3 salsas básicas.',q:QUITA.club,ex:true,items:[
  {id:'club-sencillo',n:'Sencillo',d:'Pan de sándwich, jamón, queso amarillo, huevo, tomate y lechuga',p:10},
  {id:'club-especial',n:'Especial',d:'Tocineta, jamón, queso amarillo, huevo, tomate, lechuga y maíz, coronado con carne y pollo',p:15}]},
 {id:'papas',n:'Papas y salchipapas',img:P+'cat-papas.webp',base:'Bien crujientes, con salsas.',q:QUITA.papas,ex:false,items:[
  {id:'papas',n:'Papas fritas',d:'Con salsas, queso amarillo y topping de tocineta',el:{t:'¿Qué tamaño?',l:[{n:'100 gr',p:2.5},{n:'300 gr',p:5.5},{n:'500 gr',p:9.5}]}},
  {id:'salchi-peq',n:'Salchipapa Pequeña',d:'300 gr de papas, salchichas y salsas',p:7.5},
  {id:'salchi-gde',n:'Salchipapa Grande',d:'500 gr de papas, salchichas, proteína, queso amarillo, salsas y tocineta',p:13,el:{t:'¿Qué proteína?',l:[{n:'Carne'},{n:'Pollo'},{n:'Mixto'}]}}]},
 {id:'bebidas',n:'Bebidas',base:'Bien frías. Dinos el sabor en la nota.',q:[],ex:false,items:[
  {id:'ref-1l',n:'Refresco 1 L',d:'Para compartir',p:2.5},{id:'ref-400',n:'Refresco 400 ml',d:'Personal',p:1}]}
];
const CLIPS=[['armado','Hamburguesa, capa por capa'],['queso','Perros con queso, uno tras otro'],['papas','Papas recién salidas'],['shawarma','Shawarma bien cargado'],['pepito','Pepito de 30 cm, con queso y tocineta'],['aguacate','Perro con aguacate y tocineta'],['pepito2','Pepito bien cargado']];

/* ============ utilidades ============ */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$'+(Math.round(n*100)%100?n.toFixed(2).replace('.',','):String(Math.round(n)));
{const on=new Set(PROMOS.filter(p=>p.activa).map(p=>p.id));const pc=MENU.find(c=>c.id==='promos');pc.items=pc.items.filter(i=>on.has(i.id));if(!pc.items.length)MENU.splice(MENU.indexOf(pc),1)}
const ITEMS={};MENU.forEach(c=>c.items.forEach(i=>ITEMS[i.id]={...i,cat:c}));
const from=i=>i.el&&i.el.l.some(o=>o.p!=null)?Math.min(...i.el.l.map(o=>o.p)):i.p;
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const waLink=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,1800)}
$('#waDock').href=waLink('¡Epa, Fercho Doggs! Quiero hacer un pedido.');

/* ============ horario (hora de Venezuela) ============ */
const DAYS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const OPEN={0:[18,25],3:[18,25],4:[18,25],5:[18,27],6:[18,27]};
function vzNow(){const f=new Intl.DateTimeFormat('en-US',{timeZone:'America/Caracas',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());const g=k=>f.find(p=>p.type===k).value;return{d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),h:+g('hour')%24+(+g('minute'))/60}}
function status(){const {d,h}=vzNow();const prev=(d+6)%7;
  let open=false,until='';
  if(OPEN[d]&&h>=OPEN[d][0]){open=true;until=OPEN[d][1]-24}
  else if(OPEN[prev]&&h<OPEN[prev][1]-24){open=true;until=OPEN[prev][1]-24}
  const el=$('#status');el.classList.toggle('on',open);
  if(open)el.lastElementChild.textContent='Abierto · hasta las '+until+' am';
  else{let k=d,i=0;while(i<8){if(OPEN[k]&&(i>0||h<OPEN[k][0]))break;k=(k+1)%7;i++}el.lastElementChild.textContent=(i===0?'Abre hoy':i===1?'Abre mañana':'Abre el '+DAYS[k].toLowerCase())+' 6 pm'}
  $('#hrs').innerHTML=[3,4,5,6,0,1,2].map(k=>`<li class="${k===d?'today':''}"><span>${DAYS[k]}</span><span>${OPEN[k]?'6:00 pm – '+(OPEN[k][1]-24)+':00 am':'Cerrado'}</span></li>`).join('');}
status();setInterval(status,60000);

/* ============ cintas, videos y torre ============ */
$('#reel').innerHTML=CLIPS.map(([f,l])=>`<figure class="clip"><video autoplay muted loop playsinline webkit-playsinline preload="none" poster="${A}v/${f}.jpg" data-src="${A}v/${f}.mp4" aria-label="${esc(l)}"></video><figcaption>${esc(l)}</figcaption></figure>`).join('')+`<div class="clip cta"><h3>¿Se te antojó?</h3><p>Pídelo ahora y te lo tenemos listo.</p><a class="btn o" href="#menu">Pedir</a></div>`;
$('#run').innerHTML=Array(2).fill(['Perros calientes','Hamburguesas','Pepitos','Shawarmas','Papas','Club House'].map(t=>`<span>${t}</span>`).join('')).join('');
/* videos: siempre en movimiento, sin botón (silenciados, en bucle) */
const playV=v=>{v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');const p=v.play();if(p&&p.catch)p.catch(()=>{})};
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src&&v.dataset.src){v.src=v.dataset.src;v.load()}playV(v)}else v.pause()}),{threshold:.2,rootMargin:'200px 0px'});
const kick=()=>document.querySelectorAll('video').forEach(v=>{const r=v.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight&&v.paused&&(v.src||v.currentSrc))playV(v)});
['touchstart','scroll','click'].forEach(ev=>addEventListener(ev,kick,{passive:true}));
addEventListener('load',()=>{const h=$('#heroVid');if(h)playV(h)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick()});
document.querySelectorAll('.clip video,#heroVid').forEach(v=>io.observe(v));
document.addEventListener('visibilitychange',()=>{if(document.hidden)document.querySelectorAll('video').forEach(v=>v.pause())});
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
setTimeout(()=>document.querySelectorAll('.rv').forEach(el=>rio.observe(el)),0);

/* ============ video de portada: sonido opcional ============ */
const hv=$('#heroVid');
$('#snd').addEventListener('click',()=>{hv.muted=!hv.muted;if(!hv.muted)hv.play().catch(()=>{});$('#sndx').style.display=hv.muted?'':'none';$('#snd').setAttribute('aria-label',hv.muted?'Activar sonido del video':'Silenciar video')});


/* ============ cabecera sólida al bajar ============ */
const top=$('#top');let ticking=false;
addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{top.classList.toggle('solid',scrollY>20);
  ticking=false})},{passive:true});

/* ============ promos y galería ============ */
const act=PROMOS.filter(p=>p.activa&&ITEMS[p.id]);
$('#promoGrid').innerHTML=act.length?act.map(p=>`<article class="pcard"><img src="${A}g/${p.id}.webp" alt="${esc(p.t+' '+p.k)}" loading="lazy" decoding="async" width="900" height="1125"><div class="tx"><span class="ptag">${esc(p.tag)}</span><h3>${esc(p.t)} <span>${esc(p.k)}</span></h3><p>${esc(p.d)}</p><div><button class="btn o" data-item="${p.id}">Pedir la promo</button></div><p class="fine">${esc(p.fine)}</p></div></article>`).join(''):'';if(!act.length){$('#promos').hidden=true;document.querySelectorAll('a[href="#promos"]').forEach(a=>a.hidden=true)}
$('#promoGrid').addEventListener('click',e=>{const b=e.target.closest('[data-item]');if(b)openItem(b.dataset.item,b)});
const GAL=[['fd002','El carrito de noche en el Parque Libertadores','w',1400,1050],['fd372','La Clásica'],['fd383','Doble carne'],['fd336','Directo a tus manos'],['fd324','Perro con queso'],['g-perro','Perrito en la mano',0,720,960,'g'],['fd028','Con papas y salsa'],['fd068','Krispy'],['fd289','Pepito cargado',0,900,1089],['papas-tocineta','Papas con carne, queso y tocineta'],['fd035','Con Malta y papas'],['fd331','Frente al carrito'],['g-tapa','Recién armada',0,720,960,'g'],['perros-fila','Perros con aguacate y tocineta'],['g-envase','Para llevar',0,720,960,'g']];
$('#gal').innerHTML=GAL.map(([f,c,w,W,H,dir])=>`<figure class="${w||''} rv"><img src="${A}${dir||'p'}/${f}.webp" alt="${esc(c)}" loading="lazy" decoding="async" width="${W||900}" height="${H||1200}"><figcaption>${esc(c)}</figcaption></figure>`).join('');

/* ============ menú ============ */
$('#tabs').innerHTML=MENU.map((c,i)=>`<a class="tab${i?'':' on'}" href="#c-${c.id}" data-tab="${c.id}">${esc(c.n)}</a>`).join('');
const PH=new Set(['duo-flash','flash-cheese','flash-doble','flash-triple','h-mixta','h-burriao','shaw-mixto','amarillito','club-especial','llanerito','perro-especial','h-sencilla','h-clasica','h-especial','h-2ble','h-chicken','h-bacon','pepito-fercho','medio-pepito','shaw-normal','papas','salchi-gde']);
$('#cats').innerHTML=MENU.map(c=>`<section class="cat" id="c-${c.id}"><header><h3>${esc(c.n)}</h3><span class="n">${c.items.length} ${c.items.length>1?'opciones':'opción'}</span></header><p class="base">${esc(c.base)}</p><div class="rows">${c.items.map(i=>{const has=PH.has(i.id),pre=i.el&&i.el.l.some(o=>o.p!=null);
  return `<button class="rowi${has?'':' nt'}" data-item="${i.id}">${has?`<img class="th" src="${A}f/${i.id}.webp" alt="" loading="lazy" decoding="async" width="88" height="88">`:''}<span><b>${esc(i.n)}</b><small>${esc(i.d)}</small></span><span class="pr">${pre?'<em>desde</em>':''}<strong>${money(from(i))}</strong><span aria-hidden="true">+</span></span></button>`}).join('')}</div></section>`).join('');
const tabIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.id.slice(2);document.querySelectorAll('.tab').forEach(t=>{const on=t.dataset.tab===id;t.classList.toggle('on',on);if(on){const r=t.parentElement;r.scrollTo({left:t.offsetLeft-r.clientWidth/2+t.clientWidth/2,behavior:'smooth'})}})}}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('.cat').forEach(s=>tabIO.observe(s));

/* ============ ficha del producto ============ */
let cur=null;
function openItem(id,ev){const i=ITEMS[id],c=i.cat;cur={id,op:i.el?0:null,quita:[],ex:[],q:1,from:ev};
  $('#itemBody').innerHTML=`<button class="x" data-close aria-label="Cerrar">×</button><p class="base">${esc(c.n)}</p><h3>${esc(i.n)}</h3>${PH.has(id)?`<img class="hero-ph" src="${A}f/${id}.webp" alt="">`:''}<p class="base">${esc(i.d)}. ${esc(c.base)}</p>
  ${i.el?`<div class="grp"><span>${esc(i.el.t)}</span><div class="opts">${i.el.l.map((o,k)=>`<button class="opt" data-op="${k}" aria-pressed="${k===0}">${esc(o.n)}${o.p!=null?`<small>${money(o.p)}</small>`:''}</button>`).join('')}</div></div>`:''}
  ${c.q.length?`<div class="grp"><span>¿Le quitamos algo?</span><div class="opts">${c.q.map(q=>`<button class="opt" data-q="${esc(q)}" aria-pressed="false">Sin ${esc(q.toLowerCase())}</button>`).join('')}</div></div>`:''}
  ${c.ex?`<div class="grp"><span>¿Le agregamos algo?</span><div class="opts">${EXTRAS.map(e=>`<button class="opt" data-ex="${esc(e)}" aria-pressed="false">${esc(e)}<small>+${money(EXTRA)}</small></button>`).join('')}</div></div>`:''}
  <div class="grp"><span>Nota (opcional)</span><input type="text" id="note" maxlength="80" placeholder="${c.id==='bebidas'?'Sabor: cola, naranja…':'Ej: salsas aparte'}"></div>
  <div class="grp"><span>Cantidad</span><div class="qty"><button data-dq="-1" aria-label="Menos">−</button><b id="qn">1</b><button data-dq="1" aria-label="Más">+</button></div></div>
  <button class="btn o add" id="addBtn"></button>`;
  price();$('#itemDlg').showModal()}
function unit(){const i=ITEMS[cur.id];return (i.el&&i.el.l[cur.op].p!=null?i.el.l[cur.op].p:i.p)+cur.ex.length*EXTRA}
function price(){$('#addBtn').textContent='Agregar al pedido · '+money(unit()*cur.q);$('#qn').textContent=cur.q}
$('#itemBody').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.close!=null)return $('#itemDlg').close();
  if(b.dataset.op!=null){cur.op=+b.dataset.op;b.parentElement.querySelectorAll('.opt').forEach(o=>o.setAttribute('aria-pressed',o===b))}
  if(b.dataset.q!=null){const v=b.dataset.q,on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);cur.quita=on?[...cur.quita,v]:cur.quita.filter(x=>x!==v)}
  if(b.dataset.ex!=null){const v=b.dataset.ex,on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);cur.ex=on?[...cur.ex,v]:cur.ex.filter(x=>x!==v)}
  if(b.dataset.dq!=null){cur.q=Math.max(1,Math.min(20,cur.q+(+b.dataset.dq)))}
  if(b.id==='addBtn'){add();return}
  price()});
$('#cats').addEventListener('click',e=>{const b=e.target.closest('[data-item]');if(b)openItem(b.dataset.item,b)});
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));

/* ============ pedido ============ */
let cart=store.get('fd4_cart',[]);
function add(){const i=ITEMS[cur.id];const line={id:cur.id,op:cur.op,quita:cur.quita,ex:cur.ex,note:($('#note').value||'').trim().slice(0,80),q:cur.q,u:unit()};
  cart.push(line);save();$('#itemDlg').close();toast(i.n+' al pedido');const c=$('#cartTop');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump');try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}}
function flyFrom(el){if(!el)return;const r=el.getBoundingClientRect(),t=$('#pill').classList.contains('show')?$('#pill').getBoundingClientRect():$('#cartTop').getBoundingClientRect();
  const d=document.createElement('div');d.className='fly';d.style.left=(r.right-40)+'px';d.style.top=(r.top+r.height/2)+'px';document.body.append(d);
  requestAnimationFrame(()=>{d.style.transform=`translate(${t.left+t.width/2-r.right+40}px,${t.top+t.height/2-r.top-r.height/2}px) scale(.5)`;d.style.opacity=.2});
  setTimeout(()=>{d.remove();const c=$('#cartTop');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')},700)}
const NM=l=>({perros:'Perro ',hamburguesas:'Hamburguesa ',club:'Club House '}[ITEMS[l.id].cat.id]||'')+ITEMS[l.id].n;
const total=()=>cart.reduce((s,l)=>s+l.u*l.q,0),count=()=>cart.reduce((s,l)=>s+l.q,0);
function save(){store.set('fd4_cart',cart);const n=count();$('#cartCount').textContent=n;$('#pillN').textContent=n;$('#pillT').textContent=money(total());$('#pill').classList.toggle('show',n>0);$('#pill').firstElementChild.textContent='Ver mi pedido ('+n+')';if($('#cartDlg').open)drawCart()}
function desc(l){const i=ITEMS[l.id];const p=[];if(i.el)p.push(i.el.l[l.op].n);if(l.quita.length)p.push('sin '+l.quita.map(x=>x.toLowerCase()).join(', '));if(l.ex.length)p.push('extra '+l.ex.map(x=>x.toLowerCase()).join(', '));if(l.note)p.push(l.note);return p.join(' · ')}
let form=store.get('fd4_form',{name:'',mode:'retiro',addr:'',pay:'Pago móvil'});
const PAYS=[['Pago móvil','Bs a tasa BCV'],['Efectivo $','Dólares en mano'],['Efectivo Bs','Bolívares en mano'],['Zelle','Te pasamos los datos']];
function drawCart(){
  if(!cart.length){$('#cartBody').innerHTML='<button class="x" data-close aria-label="Cerrar">×</button><h3>Tu pedido</h3><p class="empty">Todavía no agregaste nada. Elige algo del menú y aparecerá aquí.</p><a class="btn o add" href="#menu" data-close>Ver el menú</a>';return}
  const sub=total();
  $('#cartBody').innerHTML=`<button class="x" data-close aria-label="Cerrar">×</button><h3>Finalizar pedido</h3>
  <div class="seg" role="radiogroup" aria-label="Entrega">${[['retiro','Recoger en el parque'],['delivery','Delivery']].map(([v,t])=>`<button role="radio" data-mode="${v}" aria-checked="${form.mode===v}">${t}</button>`).join('')}</div>
  <div class="box">${form.mode==='delivery'
    ?`<label class="lbl" for="fAddr">Dirección de entrega</label><textarea id="fAddr" rows="2" maxlength="160" placeholder="Calle, casa y punto de referencia">${esc(form.addr)}</textarea><p class="hint">El costo del delivery depende de la zona y te lo confirmamos por WhatsApp.</p>`
    :`<div class="place"><span class="pin" aria-hidden="true"></span><div><b>Parque Libertadores</b><small>La Victoria, Aragua · listo en 15–25 min aprox.</small></div></div>`}</div>
  <h4>Tu pedido</h4>
  ${cart.map((l,k)=>`<div class="line">${PH.has(l.id)?`<img class="lt" src="${A}f/${l.id}.webp" alt="">`:'<span class="lt ph0"></span>'}<div class="tx"><b>${esc(NM(l))}</b><small>${esc(desc(l))||'Como viene'}</small><div class="mini"><button data-m="${k}" aria-label="Quitar uno">−</button><span>${l.q}</span><button data-p="${k}" aria-label="Agregar uno">+</button></div></div><span class="pr">${money(l.u*l.q)}</span></div>`).join('')}
  <h4>Tus datos</h4>
  <label class="lbl" for="fName">Nombre</label><input type="text" id="fName" maxlength="40" value="${esc(form.name)}" autocomplete="given-name" placeholder="¿A nombre de quién?">
  <h4>Forma de pago</h4>
  <div class="pays">${PAYS.map(([v,s])=>`<button class="pay" data-pay="${v}" aria-pressed="${form.pay===v}"><b>${v}</b><small>${s}</small></button>`).join('')}</div>
  <div class="sum"><div><span>Productos</span><span>${money(sub)}</span></div><div><span>Delivery</span><span>${form.mode==='delivery'?'Según zona':'Gratis'}</span></div><div class="t"><span>Total</span><span>${money(sub)}${form.mode==='delivery'?' + delivery':''}</span></div></div>
  <div class="stick"><a class="btn o add" id="send" href="#" target="_blank" rel="noopener"><span>Confirmar pedido</span><span>${money(sub)}</span></a><p class="hint c">Se abre WhatsApp con tu pedido listo. Ahí confirmamos y te enviamos los datos de pago.</p></div>`;
  syncLink()}
function done(){$('#cartBody').innerHTML=`<button class="x" data-close aria-label="Cerrar">×</button><div class="ok"><div class="chk" aria-hidden="true">✓</div><h3>¡Pedido enviado!</h3><p>Termina de enviarlo en WhatsApp. Te respondemos con la confirmación y los datos de pago.</p><ol><li><b>Envías</b> el mensaje en WhatsApp</li><li><b>Confirmamos</b> disponibilidad y total</li><li><b>Pagas</b> y lo preparamos al momento</li></ol><button class="btn l add" data-close>Seguir viendo el menú</button></div>`}
function msg(){const L=['*Pedido Fercho Doggs*','',...cart.map(l=>`• ${l.q} × ${NM(l)}${desc(l)?' ('+desc(l)+')':''} — ${money(l.u*l.q)}`),'',`*Total: ${money(total())}*`,'',`Nombre: ${form.name||'-'}`,form.mode==='delivery'?`Delivery a: ${form.addr||'-'}`:'Lo busco en el Parque Libertadores',`Pago: ${form.pay}`];return L.join('\n')}
function syncLink(){const s=$('#send');if(s)s.href=waLink(msg())}
$('#cartBody').addEventListener('input',e=>{if(e.target.id==='fName')form.name=e.target.value;if(e.target.id==='fAddr')form.addr=e.target.value;store.set('fd4_form',form);syncLink()});
$('#cartBody').addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;
  if(b.dataset.close!=null){$('#cartDlg').close();return}
  if(b.dataset.m!=null){const l=cart[+b.dataset.m];l.q--;if(l.q<=0)cart.splice(+b.dataset.m,1);save();return}
  if(b.dataset.p!=null){cart[+b.dataset.p].q=Math.min(20,cart[+b.dataset.p].q+1);save();return}
  if(b.dataset.mode){form.mode=b.dataset.mode;store.set('fd4_form',form);drawCart();return}
  if(b.dataset.pay){form.pay=b.dataset.pay;store.set('fd4_form',form);drawCart();return}
  if(b.id==='send'){if(!form.name.trim()){e.preventDefault();toast('Escribe tu nombre para el pedido');$('#fName').focus();return}
    if(form.mode==='delivery'&&!form.addr.trim()){e.preventDefault();toast('Falta la dirección del delivery');$('#fAddr').focus();return}
    setTimeout(()=>{cart=[];save();done()},300)}});
const openCart=()=>{drawCart();$('#cartDlg').showModal()};
$('#pill').addEventListener('click',openCart);$('#cartTop').addEventListener('click',openCart);
save();
}
