const U={"es": {"close": "Cerrar", "zoom": "Ampliar", "prev": "Anterior", "next": "Siguiente"}, "en": {"close": "Close", "zoom": "Enlarge", "prev": "Previous", "next": "Next"}},$=(s,e=document)=>[...e.querySelectorAll(s)],L=document.documentElement.lang,H=window.HS||[];let n=0,vez=0;
const suave=!matchMedia('(prefers-reduced-motion:reduce)').matches;
if(suave)$('.stage img,.wall img,.draw img,.views img').forEach(i=>{if(i.complete)return;i.classList.add('esp');i.onload=i.onerror=()=>{i.classList.remove('esp');i.onload=i.onerror=null}});
// cambia una foto por otra en el acto; la nueva entra a media intensidad y se completa (sin apagado intermedio)
const cambia=(i,pon,otros=[])=>{const t=++vez;if(!suave){pon();return}const x=[i,...otros];x.forEach(e=>e.classList.add('esp'));pon();const f=()=>{if(t===vez){i.offsetWidth;x.forEach(e=>e.classList.remove('esp'))}};i.decode().then(f,f)};
const show=()=>{const h=H[n],i=$('.stage img')[0];['srcset','sizes'].forEach(a=>h[a]?i.setAttribute(a,h[a]):i.removeAttribute(a));i.src=h.src;i.alt=h.t;$('.stage')[0].href=h.h;$('.stc')[0].innerHTML=h.c};
const pre=k=>{const h=H[(k+H.length)%H.length],i=new Image;if(!h)return;if(h.srcset){i.sizes=h.sizes;i.srcset=h.srcset}i.src=h.src};
const ac=$('.dd [aria-current]')[0];if(ac){const u=ac.closest('ul');u.scrollTop=ac.offsetTop-u.offsetTop-u.clientHeight/2}
const mv=d=>{const m=$('main')[0];if(innerWidth<=860)m.style.minHeight=m.offsetHeight+'px';n=(n+d+H.length)%H.length;cambia($('.stage img')[0],show,[$('.stc')[0]]);pre(n+d)};
if(H.length)addEventListener('load',()=>{pre(1);pre(-1)});
$('.pv').forEach(b=>b.onclick=()=>mv(-1));$('.nx').forEach(b=>b.onclick=()=>mv(1));
// celular: deslizar la foto de la portada
const st=$('.stage')[0];if(st){let q=null;st.addEventListener('touchstart',e=>{q=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});st.addEventListener('touchend',e=>{if(!q||(window.visualViewport&&visualViewport.scale>1.05))return;const dx=e.changedTouches[0].clientX-q[0],dy=e.changedTouches[0].clientY-q[1];q=null;if(Math.abs(dx)>50&&Math.abs(dx)>2*Math.abs(dy)){e.preventDefault();mv(dx<0?1:-1)}})}
// ampliar: clic en un dibujo o en la foto de una obra
const lb=$('.lb')[0],li=$('img',lb)[0],[bx,bp,bn]=['x','p','n'].map(c=>$('.lb-'+c,lb)[0]);let S=[],at=0,from=null;
const put=i=>{at=(i+S.length)%S.length;li.draggable=false;li.src=S[at].dataset.g;li.alt=S[at].alt;const fc=S[at].parentNode.querySelector('figcaption');$('.lb-i',lb)[0].innerHTML=(S[at].closest('.draw')&&fc?'<span class="lb-c">'+fc.innerHTML+'</span>':'')+(S.length>1?(at+1)+' / '+S.length:'');bp.hidden=bn.hidden=S.length<2};
const ir=i=>{const k=(i+S.length)%S.length;new Image().src=S[k].dataset.g;at=k;cambia(li,()=>put(k));new Image().src=S[(k+1)%S.length].dataset.g};
const zoom=i=>{li.classList.remove('esp');vez++;S=$('img',i.closest('.draw,.views'));from=i;bx.textContent=U[L].close;bp.setAttribute('aria-label',U[L].prev);bn.setAttribute('aria-label',U[L].next);bp.title=U[L].prev;bn.title=U[L].next;lb.setAttribute('aria-label',U[L].zoom);put(S.indexOf(i));getSelection().removeAllRanges();lb.showModal();document.documentElement.style.overflow='hidden'};
$('.draw img,.views img').forEach(i=>{i.tabIndex=0;i.setAttribute('role','button');i.setAttribute('aria-label',U[L].zoom+': '+i.alt);i.onclick=()=>zoom(i);i.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoom(i)}}});
bx.onclick=()=>lb.close();bp.onclick=()=>ir(at-1);bn.onclick=()=>ir(at+1);
lb.onclick=e=>{if(e.detail<2&&!e.target.closest('button'))lb.close()};
lb.onkeydown=e=>{if(S.length>1&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();ir(at+(e.key==='ArrowLeft'?-1:1))}};
let tx=null;lb.ontouchstart=e=>{tx=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null};lb.ontouchend=e=>{if(!tx||S.length<2||(window.visualViewport&&visualViewport.scale>1.05))return;const dx=e.changedTouches[0].clientX-tx[0],dy=e.changedTouches[0].clientY-tx[1];tx=null;if(Math.abs(dx)>50&&Math.abs(dx)>2*Math.abs(dy))ir(at+(dx<0?1:-1))};
lb.onclose=()=>{document.documentElement.style.overflow='';vez++;setTimeout(()=>lb.open||li.removeAttribute('src'),suave?170:0);if(from)from.focus({preventScroll:true})};