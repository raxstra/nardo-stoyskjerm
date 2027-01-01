/* Delbare lenker: trykk på en dato eller overskrift for å kopiere adressen til akkurat det punktet */
(function(){
  var SEL='.tl li[id] .yr, li[id] .when, .qa > div[id] > h3, article.flip[id] > h3, article.flip[id] h3:first-of-type, article.ent[id] .dt, section h2[id], main h2[id]';
  var css='a.plenke{color:inherit;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
    '.yr a.plenke,.dt a.plenke,.when a.plenke{text-decoration:underline dotted 1px;text-underline-offset:4px}'+
    'a.plenke:hover,a.plenke:focus-visible{text-decoration:underline;text-underline-offset:4px}'+
    'h2 a.plenke::after,h3 a.plenke::after{content:"";display:inline-block;width:.62em;height:.62em;margin-left:.35em;vertical-align:.02em;opacity:.35;background:currentColor;'+
    '-webkit-mask:var(--pl) center/contain no-repeat;mask:var(--pl) center/contain no-repeat;--pl:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'black\' stroke-width=\'2.6\' stroke-linecap=\'round\'%3E%3Cpath d=\'M10 14a5 5 0 0 0 7 0l3.5-3.5a5 5 0 0 0-7-7L12 5M14 10a5 5 0 0 0-7 0l-3.5 3.5a5 5 0 0 0 7 7L12 19\'/%3E%3C/svg%3E")}'+
    'h2 a.plenke:hover::after,h3 a.plenke:hover::after{opacity:.9}'+
    '.plbeskjed{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9999;max-width:90vw;background:#16202c;color:#fff;padding:10px 16px;border-radius:8px;font:500 1rem/1.3 system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.3)}'+
    '.qa > div:target,article.ent:target{outline:3px solid rgba(232,164,0,.75);outline-offset:4px;scroll-margin-top:96px}'+
    '@media print{.plbeskjed,a.plenke::after{display:none!important}a.plenke{text-decoration:none!important}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var box,t;
  function si(x){if(!box){box=document.createElement('div');box.className='plbeskjed';box.setAttribute('role','status');document.body.appendChild(box);}
    box.textContent=x;box.hidden=false;clearTimeout(t);t=setTimeout(function(){box.hidden=true;},2600);}
  function gammel(u){var a=document.createElement('textarea');a.value=u;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();
    var ok=false;try{ok=document.execCommand('copy');}catch(e){}a.remove();si(ok?'Lenka er kopiert':'Kopier adressen fra adressefeltet');}
  [].forEach.call(document.querySelectorAll(SEL),function(e){
    if(e.querySelector('a')) return;
    var h=e.id?e:e.closest('li[id],article[id],.qa > div[id]'); if(!h) return;
    var a=document.createElement('a');a.className='plenke';a.href='#'+h.id;a.title='Kopier lenke hit';
    while(e.firstChild)a.appendChild(e.firstChild); e.appendChild(a);
    a.addEventListener('click',function(ev){
      if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.button) return;
      ev.preventDefault();ev.stopPropagation();
      var p=/^\/\d$/.test(location.pathname)?'/':location.pathname, u=location.origin+p+'#'+h.id;
      try{history.replaceState(null,'','#'+h.id);}catch(e){}
      if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(function(){si('Lenka er kopiert');},function(){gammel(u);}); else gammel(u);
    });
  });
})();
