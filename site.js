(function(){
var lz=[].slice.call(document.querySelectorAll('[data-bg]'));function ld(e){e.style.backgroundImage='url('+e.getAttribute('data-bg')+')';e.removeAttribute('data-bg')}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){ld(x.target);io.unobserve(x.target)}})},{rootMargin:'700px 0px'});lz.forEach(function(e){io.observe(e)})}else lz.forEach(ld);
var M='https://static.wixstatic.com/media/a88fce_';
function u(id,w,h){return M+id+'/v1/fit/w_'+w+',h_'+h+',q_85/p.jpg'}
var G={
rooms:[['6be89faeb5a84d578bf0064f3a2772b5~mv2.jpg','Kitchen'],['cd76fca1dc254923ae4b1356b2042a9d~mv2.jpeg','Foyer'],['b271de06222e40a5814228f456b55a22~mv2.jpeg','Outdoor space'],['99a92a9dfe3448ec92876a80f2390365~mv2.jpeg','Bathroom'],['6594c21bcd5a4bfab819e6a770ca73af~mv2.jpg','Bedroom'],['b8030ae748a14517afe07186d9e02409~mv2.jpg','Wine cellar'],['49bddbc1fc1742e69602f34f9080e5cf~mv2.jpeg','Home office'],['9e7bdcc175e54eada1bd11ea9086a0d2~mv2.jpeg','Dinette'],['a7d0eb1701174b1e8ea0673ca84d2b6d~mv2.jpg','Dining room'],['a2d7a0c79a4d4e88a19b087b2e741c6d~mv2.jpg','Laundry room']],
p1:['bab32b946c2d4dc299cfc68940db100e~mv2.jpeg','177347a0b8b6412c97ac4635c2c16769~mv2.jpeg','0ed2a51bc0a6452fa442b1130a98f1eb~mv2.jpeg','b271de06222e40a5814228f456b55a22~mv2.jpeg','eb54742875a24866b3be4e5e15255775~mv2.jpeg','52c14ac9dbd24fb68ad7db5dbc19e8c2~mv2.jpeg','cc4c1a80f7b04a46aa261957d0df8ed1~mv2.jpeg','255c7ef16dec46a88308652274d4478e~mv2.jpeg','1d6002ce56214246a80bd63b4da3577c~mv2.jpeg','5126075ce1c64fddb25a2c80b373349b~mv2.jpeg','8074ee65524e4951b147f14893fce135~mv2.jpeg','58a7d38c9c7441ecbb3e3a4e8b7bd6b8~mv2.jpeg'],
p2:['6be89faeb5a84d578bf0064f3a2772b5~mv2.jpg','0523c4b7c9c947d6b97465caeee43435~mv2.jpg','5b6f6610b9b84f639f5db88d2c185ad4~mv2.jpg','d326726b396b41b3a8a7e97fc863a106~mv2.jpg','507db1b073d64e4aa45a9a4ed863a916~mv2.jpg','b88f1e1ce3e04f58a6b939405b846831~mv2.jpg','e13c65f3f23d4e39a1f5258b5e62506d~mv2.jpg','a2d7a0c79a4d4e88a19b087b2e741c6d~mv2.jpg','02df710fdd694484b6e430596cc624e9~mv2.jpg','356cc9ed0a814ac195bfe19c87b76f35~mv2.jpg','30a10b37fe0e4e978243956e92689c26~mv2.jpg','af126ae3d7a34448b1f7325d556ead81~mv2.jpg'],
p3:['129b818ff7fa4da7a0510c3f584907c1~mv2.jpg','63dc50bc3fd2483383eb36c1e4ec2fc0~mv2.jpg','6a8e76a37154409289831c967637d355~mv2.jpg','b3cf178253014621bc80f6b5a6a52245~mv2.jpg','eb524c105c8f4424b18f9243fb95778e~mv2.jpg','a7d0eb1701174b1e8ea0673ca84d2b6d~mv2.jpg','6594c21bcd5a4bfab819e6a770ca73af~mv2.jpg']};
var T={p1:'Project 1',p2:'Project 2',p3:'Project 3',rooms:'Our services'};
var lb,img,cap,cnt,list,idx=0,last=null,tx=null;
function build(){lb=document.createElement('div');lb.className='lb';lb.hidden=true;lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Photo gallery');
lb.innerHTML='<button class="lb-x" aria-label="Close gallery">&times;</button><button class="lb-p" aria-label="Previous photo"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 4 7 12l8 8"/></svg></button><figure><img alt=""><figcaption><b></b><span></span></figcaption></figure><button class="lb-n" aria-label="Next photo"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m9 4 8 8-8 8"/></svg></button>';
document.body.appendChild(lb);img=lb.querySelector('img');cap=lb.querySelector('figcaption b');cnt=lb.querySelector('figcaption span');
lb.querySelector('.lb-x').onclick=close;lb.querySelector('.lb-p').onclick=function(){go(-1)};lb.querySelector('.lb-n').onclick=function(){go(1)};
lb.addEventListener('click',function(e){if(e.target===lb||e.target.tagName==='FIGURE')close()});
lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){if(tx===null)return;var d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>50)go(d<0?1:-1)});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1)})}
function show(){var it=list[idx],id=typeof it==='string'?it:it[0];img.style.opacity=0;var n=new Image();n.onload=function(){img.src=n.src;img.style.opacity=1};n.src=u(id,1800,1300);
cap.textContent=typeof it==='string'?lb.dataset.t:it[1];cnt.textContent=(idx+1)+' / '+list.length;
[1,-1].forEach(function(o){var j=(idx+o+list.length)%list.length,x=list[j];(new Image()).src=u(typeof x==='string'?x:x[0],1800,1300)})}
function open(k,i,from){if(!lb)build();list=G[k];idx=i||0;last=from;lb.dataset.t=T[k];lb.hidden=false;document.documentElement.style.overflow='hidden';lb.querySelector('.lb-x').focus();var one=list.length<2;lb.querySelector('.lb-p').style.display=lb.querySelector('.lb-n').style.display=one?'none':'';show()}
function go(d){idx=(idx+d+list.length)%list.length;show()}
function close(){lb.hidden=true;document.documentElement.style.overflow='';if(last)last.focus()}
document.addEventListener('click',function(e){var t=e.target.closest('[data-g]');if(!t)return;e.preventDefault();open(t.dataset.g,+t.dataset.i||0,t)});
document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('[data-g]')){e.preventDefault();e.target.click()}});
})();
