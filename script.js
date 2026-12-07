const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const items=document.querySelectorAll('section:not(.hero),section:not(.hero) article,.stats,.skills>div');
items.forEach(x=>x.classList.add('reveal'));
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.05});
 items.forEach(x=>io.observe(x));
 setTimeout(()=>items.forEach(x=>x.classList.add('show')),2500);
}else{items.forEach(x=>x.classList.add('show'))}
document.getElementById('year').textContent=new Date().getFullYear();
