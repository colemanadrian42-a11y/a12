(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var H=165,C='shoulder',SD={hand:[0.06,'handle drop','Carried in the hand or the crook of the arm. Look for a sturdy handle with a 8 to 14 cm drop.'],shoulder:[0.15,'strap drop','Sits neatly under your arm and stays put when you walk.'],hip:[0.25,'strap drop','Rests at your hip on one shoulder, easy to reach into.'],cross:[0.35,'strap drop','Worn across the body so your hands stay free. An adjustable strap helps with coats.']};
function st(){$('st-hv').textContent=H+' cm';var d=SD[C],cm=Math.round(H*d[0]/5)*5;if(C==='hand')cm=Math.round(H*d[0]);$('st-d').textContent=cm+' cm';$('st-k').textContent=d[1];
 var y=C==='hand'?190:C==='shoulder'?105:C==='hip'?160:175,x=C==='cross'?96:C==='hand'?118:106;$('st-bag').setAttribute('x',x);$('st-bag').setAttribute('y',y);
 $('st-strap').setAttribute('d',C==='cross'?'M60 70L'+(x+22)+' '+y:C==='hand'?'M'+(x+10)+' '+y+'q12 -18 24 0':'M112 70L'+(x+22)+' '+y);
 $('st-x').textContent=d[2]+(C!=='hand'?' Try a range of '+(cm-5)+' to '+(cm+5)+' cm.':'');}
if($('st-d')){$('st-h').addEventListener('input',function(){H=+this.value;st();});[].slice.call(document.querySelectorAll('#st-c button')).forEach(function(b){b.addEventListener('click',function(){C=b.dataset.v;[].slice.call(document.querySelectorAll('#st-c button')).forEach(function(x){x.classList.toggle('on',x===b);});st();});});st();}
function cpw(s){var p=+$('cw-p'+s).value,u=+$('cw-u'+s).value,y=+$('cw-y'+s).value;$('cw-pv'+s).textContent='$'+p;$('cw-uv'+s).textContent=u;$('cw-yv'+s).textContent=y+(y>1?' years':' year');var r=p/(u*12*y);$('cw-r'+s).textContent='$'+(r<1?r.toFixed(2):r.toFixed(2));return r;}
function cw(){var a=cpw('a'),b=cpw('b'),t=Math.max(-14,Math.min(14,(b-a)/Math.max(a,b)*14));$('cw-beam').style.transform='rotate('+(-t)+'deg)';$('cw-pa').style.top=(10+t*1.6)+'px';$('cw-pb').style.top=(10-t*1.6)+'px';
 var lo=a<b?'A':'B',ratio=Math.max(a,b)/Math.min(a,b);$('cw-v').textContent=Math.abs(a-b)<0.01?'They cost the same per wear.':'Bag '+lo+' costs less each time you carry it.';
 $('cw-x').textContent=Math.abs(a-b)<0.01?'Choose the one you love most.':'Per use, bag '+(lo==='A'?'B':'A')+' is about '+ratio.toFixed(1)+' times more. Be honest about how often you will really carry each one.';}
if($('cw-ra')){['a','b'].forEach(function(s){['p','u','y'].forEach(function(k){$('cw-'+k+s).addEventListener('input',cw);});});cw();}
})();
