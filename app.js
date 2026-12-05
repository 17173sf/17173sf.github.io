
document.addEventListener('DOMContentLoaded',function(){
  var btn=document.getElementById('navBtn'),nav=document.getElementById('nav');
  if(btn&&nav){btn.addEventListener('click',function(){nav.classList.toggle('open');});}
  var io=null;
  if('IntersectionObserver' in window){
    document.documentElement.classList.add('anim');
    io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.08,rootMargin:'0px 0px -40px 0px'});
    document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%6)*60+'ms';io.observe(el);});
  }
  var top=document.getElementById('toTop');
  if(top){
    window.addEventListener('scroll',function(){top.classList.toggle('show',window.scrollY>560);},{passive:true});
    top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  }
});
