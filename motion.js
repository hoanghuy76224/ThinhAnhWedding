/* Independent entrance choreography; authored rotations stay on their layers. */
(()=>{
  'use strict';
  const canvas=document.getElementById('canvas');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const effects={
    fadeIn:[{opacity:0},{opacity:1}],
    fadeInUp:[{opacity:0,translate:'0 75px'},{opacity:1,translate:'0 0'}],
    fadeInDown:[{opacity:0,translate:'0 -75px'},{opacity:1,translate:'0 0'}],
    fadeInLeft:[{opacity:0,translate:'-100px 0'},{opacity:1,translate:'0 0'}],
    fadeInRight:[{opacity:0,translate:'100px 0'},{opacity:1,translate:'0 0'}],
    zoomIn:[{opacity:0,scale:.55},{opacity:1,scale:1}],
    zoomOut:[{opacity:0,scale:1.22},{opacity:1,scale:1}],
    rotateInLeft:[{opacity:0,translate:'-65px 45px',transform:'rotate(-15deg)'},{opacity:1,translate:'0 0',transform:'rotate(0deg)'}],
    rotateInRight:[{opacity:0,translate:'65px 45px',transform:'rotate(15deg)'},{opacity:1,translate:'0 0',transform:'rotate(0deg)'}]
  };
  const pending=new Map();
  function motion(el,effect='fadeInUp',delay=0,duration=1500){
    if(!el)return;
    el.classList.remove('reveal','seen');
    el.classList.add('motion-layer');
    el.dataset.motion=effect;
    el.dataset.motionDelay=delay;
    el.dataset.motionDuration=duration;
    pending.set(el,{effect,delay,duration});
  }
  const top=el=>parseFloat(el.style.top||'0');
  for(const el of canvas.querySelectorAll('.reveal')){
    let effect='fadeInUp',delay=100;
    if(el.matches('.photo,.thanks-photo,.book')){effect='zoomIn';delay=500}
    if(el.matches('.portrait')){effect=parseFloat(el.style.left)<200?'fadeInLeft':'fadeInRight';delay=200}
    if(el.matches('.script')){effect='fadeInDown';delay=150}
    if(el.matches('.calendar')){effect='zoomIn';delay=200}
    if(el.matches('.decor')){effect='zoomIn';delay=250}
    if(el.matches('.photo')&&top(el)===3612){effect=parseFloat(el.style.left)<100?'fadeInLeft':'fadeInRight';delay=parseFloat(el.style.left)<100?0:300}
    if(el.matches('.text')&&top(el)===4921){effect='fadeInLeft';delay=250}
    if(el.matches('.text')&&top(el)===4968){effect='fadeInRight';delay=500}
    motion(el,effect,delay);
  }
  /* The cover must animate immediately, before a guest has scrolled. */
  motion(canvas.querySelector('h1'),'fadeInDown',100);
  motion(canvas.querySelector('p.names'),'fadeInRight',350);
  motion(canvas.querySelector('[src="assets/envelope-back.webp"]'),'zoomIn',0);
  motion(canvas.querySelector('.opening-photo'),'fadeInUp',400,1800);
  motion(canvas.querySelector('[src="assets/envelope-front.webp"]'),'fadeInUp',100);
  motion(canvas.querySelector('[src="assets/note.webp"]'),'rotateInLeft',650);
  motion(canvas.querySelector('p[style*="top:603px"]'),'rotateInLeft',850);
  motion(canvas.querySelector('[src="assets/flowers.webp"]'),'rotateInRight',1050);
  motion(document.getElementById('open-invite'),'fadeIn',1400,1000);
  for(const el of canvas.querySelectorAll('.date-card,.book-controls,.guest-name,.footer-names'))motion(el,'fadeInUp',150);
  const header=canvas.querySelector('.invitation-header');
  if(header){
    pending.delete(header);header.classList.remove('motion-layer');
    motion(header.querySelector('img'),'rotateInRight',400);
    motion(header.querySelector('h2'),'fadeInDown',150);
  }
  const rsvp=document.getElementById('rsvp');
  pending.delete(rsvp);rsvp.classList.remove('motion-layer');
  motion(rsvp.querySelector('h2'),'fadeInDown',100);
  motion(rsvp.querySelector('p'),'fadeInUp',200);
  motion(document.getElementById('rsvp-form'),'zoomIn',300);
  const preload=async el=>{
    const imgs=el.matches('img')?[el]:[...el.querySelectorAll('img')];
    await Promise.all(imgs.map(img=>img.complete?Promise.resolve():Promise.race([img.decode().catch(()=>{}),new Promise(r=>setTimeout(r,2000))])));
  };
  function reveal(el){
    const spec=pending.get(el);if(!spec)return;
    pending.delete(el);
    if(reduce.matches){el.classList.add('motion-visible');return}
    preload(el).then(()=>{
      if(reduce.matches){el.classList.add('motion-visible');return}
      const anim=el.animate(effects[spec.effect],{duration:spec.duration,delay:spec.delay,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
      anim.finished.then(()=>{el.classList.add('motion-visible');anim.cancel()}).catch(()=>el.classList.add('motion-visible'));
    });
  }
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries){if(e.isIntersecting){observer.unobserve(e.target);reveal(e.target)}}
  },{threshold:.08,rootMargin:'0px 0px -25px 0px'});
  const observe=()=>{if(location.hash==='#admin')return;for(const el of pending.keys())observer.observe(el)};
  /* Layout and fonts settle before visibility is calculated on mobile. */
  Promise.all([document.fonts.ready,new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))]).then(observe);
  addEventListener('hashchange',observe);
  reduce.addEventListener('change',()=>{if(reduce.matches){for(const el of pending.keys()){el.classList.add('motion-visible');observer.unobserve(el)}pending.clear();for(const anim of canvas.getAnimations({subtree:true}))anim.finish()}});
})();
