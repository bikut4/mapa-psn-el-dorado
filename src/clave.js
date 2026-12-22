/* ===== v140: clave de los módulos de edición =====
   Copia idéntica en los tres repositorios (como textos.js y estilo.js).  Consultar, la apariencia y
   las simulaciones son libres; lo que cambia reglas, mapa, spots o textos pide la clave una vez por
   pestaña (hasta 8 horas) y se vuelve a bloquear desde el Menú.
   - LA CLAVE NO SE ESCRIBE NUNCA AQUÍ, ni en pruebas ni en commits: los repositorios son públicos.
     Solo va su huella (PBKDF2 con sal).  Para cambiarla: python3 -I tools/clave.py
   - Es una página sin servidor: evita cambios por accidente, no a quien sepa programar. */
(function(){
  if(window.CLAVE)return;
  var H={s:'6488be45d5b22829ec7d5b05886b2763',n:300000,h:'ae0084880924ae05a8350bc295bedc4242484e90a3095833504c0f53c9f387c0'}; /* huella: la escribe tools/clave.py */
  var K='psn_v140_clave',DUR=8*3600e3,mem=0,caja=null,espera=[],reglas=[],puesto=false;
  function abierta(){var t=mem;try{t=+sessionStorage.getItem(K)||mem;}catch(e){}var d=Date.now()-t;return t>0&&d>=0&&d<DUR;}
  function marca(){var r=document.documentElement,a=abierta();r.classList.toggle('clave-ok',a);r.classList.toggle('clave-no',!a);}
  function bloquea(){mem=0;try{sessionStorage.removeItem(K);}catch(e){}location.reload();}

  /* ---- huella ---- */
  var hex=function(b){return Array.prototype.map.call(b,function(x){return('0'+x.toString(16)).slice(-2);}).join('');};
  var bytes=function(h){return new Uint8Array((h.match(/../g)||[]).map(function(x){return parseInt(x,16);}));};
  /* SHA-256 propio, para cuando el navegador no presta el suyo (archivo abierto desde el celular) */
  var C=[],I0=[];
  (function(){var f=function(x){return((x-Math.floor(x))*4294967296)|0;};
    for(var p=2;C.length<64;p++){for(var i=2,ok=true;i*i<=p;i++)if(p%i===0){ok=false;break;}
      if(ok){if(I0.length<8)I0.push(f(Math.pow(p,1/2)));C.push(f(Math.pow(p,1/3)));}}})();
  var W=new Int32Array(64);
  function vuelta(S,M){ /* un bloque: M son 16 enteros */
    var a=S[0],b=S[1],c=S[2],d=S[3],e=S[4],f=S[5],g=S[6],h=S[7],i,x,y,t,u;
    for(i=0;i<64;i++){
      if(i<16)W[i]=M[i];else{x=W[i-15];y=W[i-2];
        W[i]=(W[i-16]+W[i-7]+((x>>>7|x<<25)^(x>>>18|x<<14)^x>>>3)+((y>>>17|y<<15)^(y>>>19|y<<13)^y>>>10))|0;}
      t=(h+((e>>>6|e<<26)^(e>>>11|e<<21)^(e>>>25|e<<7))+(e&f^~e&g)+C[i]+W[i])|0;
      u=(((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&b^a&c^b&c))|0;
      h=g;g=f;f=e;e=(d+t)|0;d=c;c=b;b=a;a=(t+u)|0;}
    return[(S[0]+a)|0,(S[1]+b)|0,(S[2]+c)|0,(S[3]+d)|0,(S[4]+e)|0,(S[5]+f)|0,(S[6]+g)|0,(S[7]+h)|0];}
  function bloque(b,antes){ /* b (hasta 55 bytes) con su relleno; antes = bytes ya procesados */
    var m=new Uint8Array(64),r=[];m.set(b);m[b.length]=128;
    for(var i=0;i<16;i++)r.push(m[4*i]<<24|m[4*i+1]<<16|m[4*i+2]<<8|m[4*i+3]);
    r[15]=(antes+b.length)*8;return r;}
  function lenta(p,s,n){
    var k=new Uint8Array(64),a=[],b=[],i;k.set(p);
    for(i=0;i<16;i++){var w=k[4*i]<<24|k[4*i+1]<<16|k[4*i+2]<<8|k[4*i+3];a.push(w^0x36363636);b.push(w^0x5c5c5c5c);}
    var A=vuelta(I0,a),B=vuelta(I0,b),cola=[-2147483648,0,0,0,0,0,0,768];
    var s1=new Uint8Array(s.length+4);s1.set(s);s1[s.length+3]=1;
    var u=vuelta(B,vuelta(A,bloque(s1,64)).concat(cola)),r=u.slice();
    for(i=1;i<n;i++){u=vuelta(B,vuelta(A,u.concat(cola)).concat(cola));for(var j=0;j<8;j++)r[j]^=u[j];}
    return r.map(function(x){return('0000000'+(x>>>0).toString(16)).slice(-8);}).join('');}
  function huella(t){
    var p=new TextEncoder().encode(t),s=bytes(H.s),c=window.crypto&&window.crypto.subtle;
    if(p.length>64)return Promise.resolve('');
    var propia=function(){return new Promise(function(ok){setTimeout(function(){ok(lenta(p,s,H.n));},40);});};
    if(!c||!p.length)return propia();
    return c.importKey('raw',p,'PBKDF2',false,['deriveBits']).then(function(k){
      return c.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:s,iterations:H.n},k,256);})
      .then(function(b){return hex(new Uint8Array(b));}).catch(propia);}

  /* ---- la ventana que la pide ---- */
  var CSS='dialog.clave{position:fixed;inset:0;margin:auto;width:min(400px,calc(100vw - 24px));max-height:calc(100dvh - 24px);box-sizing:border-box;overflow:auto;padding:20px;border:1px solid var(--border-color,#e2e8f0);border-radius:20px;z-index:2147483647;'+
    'background:var(--bg-surface,#fff);color:var(--text-primary,#0f172a);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:left;box-shadow:0 20px 60px rgba(0,0,0,.35)}'+
    'dialog.clave::backdrop{background:rgba(2,6,23,.55)}dialog.clave.toda::backdrop{background:var(--bg-app,#eef2f6)}'+
    'dialog.clave h2{margin:0 0 6px;font-size:18px;color:inherit}dialog.clave p{margin:0 0 12px;color:var(--text-secondary,#475569)}'+
    'dialog.clave label{display:block;font-weight:700;font-size:13px;margin-bottom:4px}'+
    'dialog.clave .cl-c{display:flex;gap:8px}dialog.clave input{flex:1;min-width:0;height:46px;box-sizing:border-box;font:16px system-ui,sans-serif;padding:0 12px;border-radius:12px;border:1px solid var(--border-strong,#cbd5e1);background:var(--bg-app,#fff);color:inherit}'+
    'dialog.clave input.tapa{-webkit-text-security:disc}'+
    'dialog.clave button{font:700 14px system-ui,sans-serif;min-height:46px;padding:0 16px;border-radius:12px;border:1px solid var(--border-strong,#cbd5e1);background:var(--bg-surface-2,#f1f5f9);color:inherit;cursor:pointer}'+
    'dialog.clave button.pri{background:var(--primary,#3b8cf2);color:var(--on-primary,#fff);border-color:transparent}dialog.clave button:disabled{opacity:.6}'+
    'dialog.clave .cl-e{min-height:20px;margin:6px 0 10px;font-size:13px;font-weight:700;color:var(--danger,#dc2626)}dialog.clave .cl-p{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}';
  function css(t){var s=document.createElement('style');s.textContent=t;document.head.append(s);}
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;}
  /* devuelve una promesa: true si quedó abierta.  salir = página entera bloqueada: en vez de cancelar, se va */
  function pide(para,salir){
    if(abierta())return Promise.resolve(true);
    return new Promise(function(listo){
      espera.push(listo);if(caja)return;
      if(!puesto){puesto=true;css(CSS);}
      var d=caja=el('dialog','clave'+(salir?' toda':'')),f=el('form'),i=el('input','tapa'),e=el('div','cl-e'),ok=el('button','pri','Entrar'),no=el('button','',salir?'🏠 Menú de inicio':'Cancelar'),ver=el('button','','👁');
      var l=el('label','','Clave'),c=el('div','cl-c'),pie=el('div','cl-p'),h=el('h2','','🔒 Edición protegida');
      l.htmlFor=i.id='claveTxt';h.id='claveTit';d.setAttribute('aria-labelledby','claveTit');e.setAttribute('role','alert');
      i.type='text';i.autocomplete='off';i.spellcheck=false;i.setAttribute('autocapitalize','none');i.setAttribute('autocorrect','off'); /* texto tapado y no «password»: así el navegador no ofrece guardarla */
      ok.type='submit';no.type=ver.type='button';ver.title='Ver u ocultar la clave';ver.setAttribute('aria-label',ver.title);
      c.append(i,ver);pie.append(no,ok);f.append(h,el('p','',(para||'Esto cambia cómo funciona la aplicación.')+' Escribe la clave para seguir.'),l,c,e,pie);d.append(f);
      var fin=function(r){var L=espera;espera=[];caja=null;d.remove();L.forEach(function(x){x(r);});};
      var deja=function(){if(salir)salir();else fin(false);};
      ver.onclick=function(){i.classList.toggle('tapa');i.focus();};no.onclick=deja;
      d.addEventListener('cancel',function(ev){ev.preventDefault();if(!salir)fin(false);});
      d.addEventListener('close',function(){if(caja===d)deja();});
      ['keydown','keyup','keypress'].forEach(function(t){d.addEventListener(t,function(ev){ev.stopPropagation();});});
      f.onsubmit=function(ev){ev.preventDefault();var t=i.value.trim();if(ok.disabled)return;if(!t){i.focus();return;}
        ok.disabled=true;ok.textContent='Comprobando…';e.textContent='';
        huella(t).then(function(x){ok.disabled=false;ok.textContent='Entrar';
          if(caja!==d)return;
          if(!H.h||x!==H.h){e.textContent='Esa clave no es. Revisa mayúsculas y minúsculas.';i.select();return;}
          mem=Date.now();try{sessionStorage.setItem(K,String(mem));}catch(z){}marca();fin(true);});};
      document.body.append(d);
      try{d.showModal();}catch(z){d.setAttribute('open','');}
      i.focus();});}

  /* ---- qué queda protegido: selectores de botones y campos ---- */
  function protege(sel,para,candado){
    if(sel)reglas.push({s:sel,p:para});marca();
    if(candado)css(candado.split(',').map(function(s){return'html.clave-no '+s+'::after';}).join(',')+'{content:"🔒";margin-left:4px;font-size:.8em}');}
  function mira(ev){
    if(!reglas.length||!ev.target.closest||abierta())return;
    var campo=ev.type!=='click'&&/^(INPUT|SELECT|TEXTAREA)$/.test(ev.target.nodeName);
    if(ev.type==='focusin'&&!campo)return; /* pasar por un botón con el teclado no la pide */
    for(var i=0;i<reglas.length;i++){var e=ev.target.closest(reglas[i].s);if(!e)continue;
      e=ev.target.closest('button,a,summary,label,input,select,textarea')||e;
      ev.stopImmediatePropagation();if(ev.cancelable)ev.preventDefault();marca();
      if(campo)e.blur();
      pide(reglas[i].p).then(function(ok){if(ok&&e.isConnected){if(campo)e.focus();else e.click();}});return;}}
  ['click','focusin','input','change'].forEach(function(t){addEventListener(t,mira,true);});
  /* un clic de mouse sobre un campo lo enfoca antes del clic: se frena desde el principio */
  addEventListener('mousedown',function(ev){if(ev.target.closest&&/^(INPUT|SELECT|TEXTAREA)$/.test(ev.target.nodeName)&&!abierta()&&reglas.some(function(r){return ev.target.closest(r.s);}))ev.preventDefault();},true);
  /* toda la página: no se usa hasta poner la clave */
  function pagina(para,inicio){marca();if(!abierta())pide(para,function(){location.href=inicio;});}

  /* botón del menú: «Bloquear edición» o «Desbloquear edición» según cómo esté */
  function boton(b){
    var pinta=function(){var a=abierta(),s=b.querySelector('.cl-t')||b;s.textContent=(a?'🔒 Bloquear':'🔑 Desbloquear')+' edición';b.title=a?'Volver a pedir la clave para editar':'Poner la clave para poder editar';};
    pinta();new MutationObserver(pinta).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
    b.addEventListener('click',function(ev){ev.preventDefault();if(abierta())bloquea();else pide('Se desbloquean los módulos de edición.');});}

  window.CLAVE={abierta:abierta,pide:pide,protege:protege,pagina:pagina,boton:boton,bloquea:bloquea,_h:huella,_l:function(t,s,n){return lenta(new TextEncoder().encode(t),bytes(s),n);}};
})();
