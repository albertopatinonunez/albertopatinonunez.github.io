const U={"es": {"close": "Cerrar", "zoom": "Ampliar", "prev": "Anterior", "next": "Siguiente"}, "en": {"close": "Close", "zoom": "Enlarge", "prev": "Previous", "next": "Next"}},$=(s,e=document)=>[...e.querySelectorAll(s)],L=document.documentElement.lang,H=window.HS||[];let n=0;
const show=()=>{const h=H[n],i=$('.stage img')[0];['srcset','sizes'].forEach(a=>h[a]?i.setAttribute(a,h[a]):i.removeAttribute(a));i.src=h.src;i.alt=h.t;$('.stage')[0].href=h.h;$('.stc')[0].innerHTML=h.c};
const ac=$('.dd [aria-current]')[0];if(ac){const u=ac.closest('ul');u.scrollTop=ac.offsetTop-u.offsetTop-u.clientHeight/2}
const mv=d=>{n=(n+d+H.length)%H.length;show()};
$('.pv').forEach(b=>b.onclick=()=>mv(-1));$('.nx').forEach(b=>b.onclick=()=>mv(1));
// ampliar: clic en un dibujo o en la foto de una obra
const lb=$('.lb')[0],li=$('img',lb)[0],[bx,bp,bn]=['x','p','n'].map(c=>$('.lb-'+c,lb)[0]);let S=[],at=0,from=null;
const put=i=>{at=(i+S.length)%S.length;li.draggable=false;li.src=S[at].dataset.g;li.alt=S[at].alt;const fc=S[at].parentNode.querySelector('figcaption');$('.lb-i',lb)[0].innerHTML=(S[at].closest('.draw')&&fc?'<span class="lb-c">'+fc.innerHTML+'</span>':'')+(S.length>1?(at+1)+' / '+S.length:'');bp.hidden=bn.hidden=S.length<2};
const zoom=i=>{S=$('img',i.closest('.draw,.views'));from=i;bx.textContent=U[L].close;bp.setAttribute('aria-label',U[L].prev);bn.setAttribute('aria-label',U[L].next);bp.title=U[L].prev;bn.title=U[L].next;lb.setAttribute('aria-label',U[L].zoom);put(S.indexOf(i));getSelection().removeAllRanges();lb.showModal();document.documentElement.style.overflow='hidden'};
$('.draw img,.views img').forEach(i=>{i.tabIndex=0;i.setAttribute('role','button');i.setAttribute('aria-label',U[L].zoom+': '+i.alt);i.onclick=()=>zoom(i);i.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoom(i)}}});
bx.onclick=()=>lb.close();bp.onclick=()=>put(at-1);bn.onclick=()=>put(at+1);
lb.onclick=e=>{if(e.detail<2&&!e.target.closest('button'))lb.close()};
lb.onkeydown=e=>{if(S.length>1&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();put(at+(e.key==='ArrowLeft'?-1:1))}};
let tx=null;lb.ontouchstart=e=>{tx=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null};lb.ontouchend=e=>{if(!tx||S.length<2||(window.visualViewport&&visualViewport.scale>1.05))return;const dx=e.changedTouches[0].clientX-tx[0],dy=e.changedTouches[0].clientY-tx[1];tx=null;if(Math.abs(dx)>50&&Math.abs(dx)>2*Math.abs(dy))put(at+(dx<0?1:-1))};
lb.onclose=()=>{document.documentElement.style.overflow='';li.removeAttribute('src');if(from)from.focus({preventScroll:true})};