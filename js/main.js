(function(){
'use strict';
var WA='2348102366494';
var P=[
{id:1,n:'Maroon Senator',c:'Senator',p:35000,i:'maroon.jpg',d:'Button placket and patch pocket.'},
{id:2,n:'Cream Pleated Senator',c:'Senator',p:38000,i:'cream.jpg',d:'Side pleats with pleated pocket.'},
{id:3,n:'Orange Senator',c:'Senator',p:35000,i:'orange.jpg',d:'Contrast placket and pocket trim.'},
{id:4,n:'Sky Blue Senator',c:'Senator',p:36000,i:'sky.jpg',d:'Slanted pleated pocket.'},
{id:5,n:'Navy Textured 2 Piece',c:'2 piece',p:55000,i:'navy.jpg',d:'Textured stripe shirt with gold buttons.'},
{id:6,n:'Printed Polo Shirt',c:'Polo',p:22000,i:'print.jpg',d:'Abstract print, open collar.'},
{id:7,n:'Black Embroidered Agbada',c:'Agbada',p:90000,i:'agbada.jpg',d:'Three-piece set with gold bead-work, sewn to your size.'},
{id:8,n:'Teal Trouser',c:'Pencil trouser',p:20000,i:'trouser-teal.jpg',d:'Side pockets, elastic waist.'},
{id:9,n:'Rust Trouser',c:'Pencil trouser',p:20000,i:'trouser-rust.jpg',d:'Side pockets, elastic waist.'}];
var L=[
{id:104,n:'Navy & Green Hoodie',c:'Hoodies',p:30000,i:'lookbook/4.jpg',d:'Lookbook piece.'},
{id:105,n:'Navy Hoodie',c:'Hoodies',p:30000,i:'lookbook/5.jpg',d:'Lookbook piece.'},
{id:106,n:'Brown Hoodie',c:'Hoodies',p:30000,i:'lookbook/6.jpg',d:'Lookbook piece.'},
{id:107,n:'Beige Hoodie',c:'Hoodies',p:30000,i:'lookbook/7.jpg',d:'Lookbook piece.'},
{id:108,n:'Rust Hoodie',c:'Hoodies',p:30000,i:'lookbook/8.jpg',d:'Lookbook piece.'},
{id:109,n:'White Hoodie',c:'Hoodies',p:30000,i:'lookbook/9.jpg',d:'Lookbook piece.'},
{id:110,n:'Black Hoodie',c:'Hoodies',p:30000,i:'lookbook/10.jpg',d:'Lookbook piece.'},
{id:111,n:'Multi-Colour Joggers',c:'Joggers',p:30000,i:'lookbook/11.jpg',d:'Lookbook piece.'},
{id:112,n:'Grey Joggers',c:'Joggers',p:30000,i:'lookbook/12.jpg',d:'Lookbook piece.'},
{id:113,n:'Sand Joggers',c:'Joggers',p:30000,i:'lookbook/13.jpg',d:'Lookbook piece.'},
{id:114,n:'Charcoal Cargo Joggers',c:'Joggers',p:30000,i:'lookbook/14.jpg',d:'Lookbook piece.'},
{id:115,n:'Black Joggers',c:'Joggers',p:30000,i:'lookbook/15.jpg',d:'Lookbook piece.'},
{id:116,n:'Olive Joggers',c:'Joggers',p:30000,i:'lookbook/16.jpg',d:'Lookbook piece.'},
{id:117,n:'Grey Wide Joggers',c:'Joggers',p:30000,i:'lookbook/17.jpg',d:'Lookbook piece.'},
{id:118,n:'White Snap Joggers',c:'Joggers',p:30000,i:'lookbook/18.jpg',d:'Lookbook piece.'},
{id:119,n:'Light Grey Wide Joggers',c:'Joggers',p:30000,i:'lookbook/19.jpg',d:'Lookbook piece.'},
{id:120,n:'Black Striped Joggers',c:'Joggers',p:30000,i:'lookbook/20.jpg',d:'Lookbook piece.'},
{id:121,n:'Green Thobe',c:'Thobes',p:80000,i:'lookbook/21.jpg',d:'Lookbook piece.'},
{id:122,n:'Grey Thobe',c:'Thobes',p:80000,i:'lookbook/22.jpg',d:'Lookbook piece.'},
{id:125,n:'White Thobe',c:'Thobes',p:80000,i:'lookbook/25.jpg',d:'Lookbook piece.'},
{id:126,n:'Charcoal Thobe',c:'Thobes',p:80000,i:'lookbook/26.jpg',d:'Lookbook piece.'},
{id:127,n:'Brown Thobe',c:'Thobes',p:80000,i:'lookbook/27.jpg',d:'Lookbook piece.'},
{id:128,n:'White Button Thobe',c:'Thobes',p:80000,i:'lookbook/28.jpg',d:'Lookbook piece.'},
{id:129,n:'Black Thobe',c:'Thobes',p:80000,i:'lookbook/29.jpg',d:'Lookbook piece.'},
{id:139,n:'Royal Blue Agbada',c:'Senator & Agbada',p:90000,i:'lookbook/39.jpg',d:'Lookbook piece.'},
{id:140,n:'Navy Agbada',c:'Senator & Agbada',p:90000,i:'lookbook/40.jpg',d:'Lookbook piece.'},
{id:142,n:'White Agbada',c:'Senator & Agbada',p:90000,i:'lookbook/42.jpg',d:'Lookbook piece.'},
{id:143,n:'Mint Green Agbada',c:'Senator & Agbada',p:90000,i:'lookbook/43.jpg',d:'Lookbook piece.'},
{id:144,n:'Cream Agbada',c:'Senator & Agbada',p:90000,i:'lookbook/44.jpg',d:'Lookbook piece.'},
{id:103,n:'Cream Senator',c:'Tailoring',p:35000,i:'lookbook/3.jpg',d:'Lookbook piece.'},
{id:130,n:'Beige Pleated Senator',c:'Tailoring',p:35000,i:'lookbook/30.jpg',d:'Lookbook piece.'},
{id:131,n:'Maroon Senator',c:'Tailoring',p:35000,i:'lookbook/31.jpg',d:'Lookbook piece.'},
{id:132,n:'Royal Blue Senator',c:'Tailoring',p:35000,i:'lookbook/32.jpg',d:'Lookbook piece.'},
{id:133,n:'Red Senator',c:'Tailoring',p:35000,i:'lookbook/33.jpg',d:'Lookbook piece.'},
{id:134,n:'Brown Senator',c:'Tailoring',p:35000,i:'lookbook/34.jpg',d:'Lookbook piece.'},
{id:135,n:'Purple Senator',c:'Tailoring',p:35000,i:'lookbook/35.jpg',d:'Lookbook piece.'},
{id:136,n:'White Embroidered Senator',c:'Tailoring',p:35000,i:'lookbook/36.jpg',d:'Lookbook piece.'}];
var SZ=['S','M','L','XL','XXL'];
var $=function(s){return document.querySelector(s)};
var N=function(n){return '₦'+n.toLocaleString('en-NG')};
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML}
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove('on')},2400)}
function wa(text){window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(text),'_blank','noopener')}

/* Shop */
var cat='All',q='';
var cats=['All'].concat(P.map(function(x){return x.c}).filter(function(v,i,a){return a.indexOf(v)===i}));
function filters(){$('#filters').innerHTML=cats.map(function(c){return '<button class="'+(c===cat?'on':'')+'" data-c="'+c+'">'+c+'</button>'}).join('')}
function products(){
 var l=P.filter(function(x){return (cat==='All'||x.c===cat)&&x.n.toLowerCase().indexOf(q)>-1});
 $('#products').innerHTML=l.length?l.map(function(x){
  var img=x.i?'<img class="ph" loading="lazy" src="images/'+x.i+'" alt="'+x.n+'">':'<div class="ph" role="img" aria-label="'+x.n+'">'+x.c+'</div>';
  return '<article class="card">'+img+'<div class="body"><h3>'+x.n+'</h3><small>'+x.d+'</small><span class="price">'+N(x.p)+'</span><div class="pick"><select aria-label="Size for '+x.n+'">'+SZ.map(function(s){return '<option>'+s+'</option>'}).join('')+'</select><button class="btn" data-add="'+x.id+'">Add to cart</button></div></div></article>'}).join(''):'<p class="empty">No products match. Try another word or order it as a custom piece.</p>'}
$('#filters').addEventListener('click',function(e){if(e.target.dataset.c){cat=e.target.dataset.c;filters();products()}});
$('#search').addEventListener('input',function(e){q=e.target.value.toLowerCase().trim();products()});
$('#products').addEventListener('click',function(e){var id=e.target.dataset.add;if(!id)return;
 var size=e.target.parentNode.querySelector('select').value,k=id+'-'+size,f=cart.filter(function(c){return c.k===k})[0];
 if(f)f.q++;else cart.push({k:k,id:+id,s:size,q:1});save('de_cart',cart);renderCart();toast('Added to cart')});

/* Cart */
var cart=load('de_cart',[]);
function find(id){return P.concat(L).filter(function(x){return x.id===id})[0]}
function total(){return cart.reduce(function(t,c){return t+find(c.id).p*c.q},0)}
function renderCart(){
 $('#cartCount').textContent=cart.reduce(function(t,c){return t+c.q},0);
 $('#cartTotal').textContent=N(total());
 $('#cartItems').innerHTML=cart.length?cart.map(function(c){var p=find(c.id);
  return '<div class="ci">'+(p.i?'<img src="images/'+p.i+'" alt="">':'<i></i>')+'<div><b>'+p.n+'</b><small>Size '+c.s+' &middot; '+N(p.p)+'</small><div class="qty"><button data-m="'+c.k+'" aria-label="Decrease">-</button>'+c.q+'<button data-p="'+c.k+'" aria-label="Increase">+</button></div></div><button class="rm" data-r="'+c.k+'">Remove</button></div>'}).join(''):'<p class="empty">Your cart is empty. Add a piece from the shop.</p>'}
$('#cartItems').addEventListener('click',function(e){var d=e.target.dataset;
 cart.forEach(function(c){if(d.p===c.k)c.q++;if(d.m===c.k)c.q--});
 cart=cart.filter(function(c){return c.q>0&&d.r!==c.k});save('de_cart',cart);renderCart()});
function addToCart(id,size){var k=id+'-'+size,f=cart.filter(function(c){return c.k===k})[0];if(f)f.q++;else cart.push({k:k,id:+id,s:size,q:1});save('de_cart',cart);renderCart();toast('Added to cart')}
var lbg=$('.lb-grid');if(lbg)lbg.addEventListener('click',function(e){var id=e.target.dataset.add;if(!id)return;addToCart(id,e.target.parentNode.querySelector('select').value)});
function drawer(o){$('#drawer').classList.toggle('on',o);$('#scrim').classList.toggle('on',o);$('#drawer').setAttribute('aria-hidden',!o)}
$('#openCart').onclick=function(){drawer(true)};$('#closeCart').onclick=$('#scrim').onclick=function(){drawer(false)};
document.addEventListener('keydown',function(e){if(e.key==='Escape')drawer(false)});
$('#checkout').addEventListener('submit',function(e){e.preventDefault();
 if(!cart.length){toast('Add something to your cart first');return}
 var f=e.target,t='*New order: DE-Reflector Fashion*\n\n';
 cart.forEach(function(c){var p=find(c.id);t+=c.q+' x '+p.n+' (size '+c.s+') - '+N(p.p*c.q)+'\n'});
 t+='\nTotal: '+N(total())+'\nName: '+f.name.value+'\nPhone: '+f.phone.value+'\nAddress: '+f.address.value;
 wa(t);cart=[];save('de_cart',cart);renderCart();f.reset();drawer(false);toast('Order ready in WhatsApp. Send it to confirm.')});

/* Custom order */
$('#customForm').addEventListener('submit',function(e){e.preventDefault();var f=e.target,v=function(n){return f[n].value||'-'};
 wa('*Custom order request*\n\nName: '+v('name')+'\nGarment: '+v('garment')+'\nFabric: '+v('fabric')+'\nColour: '+v('colour')+
 '\n\nMeasurements (inches)\nChest: '+v('chest')+'\nWaist: '+v('waist')+'\nShoulder: '+v('shoulder')+'\nSleeve: '+v('sleeve')+'\nLength: '+v('length')+
 '\n\nNeeded by: '+v('date')+'\nNotes: '+v('notes'));toast('Request ready in WhatsApp. Send it to confirm.')});

/* Reviews */
var seed=[{n:'Tunde A.',r:5,t:'My senator fit perfectly and was ready before the date they promised.',d:'Sample'},{n:'Ibrahim S.',r:5,t:'Neat stitching and the pleats on the pocket look sharp. Will order again.',d:'Sample'},{n:'Chidi O.',r:4,t:'Good quality fabric and fair price. Delivery took one extra day.',d:'Sample'}];
var revs=load('de_reviews',seed),rate=0;
function stars(n){return '★★★★★'.slice(0,n)+'☆☆☆☆☆'.slice(0,5-n)}
function renderRev(){var a=revs.reduce(function(t,r){return t+r.r},0)/(revs.length||1);
 $('#avg').textContent=revs.length+' review'+(revs.length>1?'s':'')+', average '+a.toFixed(1)+' out of 5';
var sp=$('#starsPreview');if(sp)sp.innerHTML='<span class="star" aria-hidden="true">'+stars(Math.round(a))+'</span><span>'+a.toFixed(1)+' out of 5 &middot; '+revs.length+' review'+(revs.length>1?'s':'')+'</span>';
 $('#reviewList').innerHTML=revs.map(function(r){return '<div class="rev"><span class="star" aria-label="'+r.r+' out of 5">'+stars(r.r)+'</span><b>'+esc(r.n)+'</b><p>'+esc(r.t)+'</p><small>'+esc(r.d)+'</small></div>'}).join('')}
function pickStars(){$('#starPick').innerHTML=[1,2,3,4,5].map(function(i){return '<button type="button" class="'+(i<=rate?'on':'')+'" data-s="'+i+'" aria-label="'+i+' star'+(i>1?'s':'')+'">★</button>'}).join('')}
$('#starPick').addEventListener('click',function(e){if(e.target.dataset.s){rate=+e.target.dataset.s;pickStars()}});
$('#reviewForm').addEventListener('submit',function(e){e.preventDefault();if(!rate){toast('Choose a star rating first');return}
 var f=e.target;revs.unshift({n:f.name.value,r:rate,t:f.text.value,d:new Date().toLocaleDateString('en-NG',{day:'numeric',month:'short',year:'numeric'})});
 save('de_reviews',revs);rate=0;f.reset();pickStars();renderRev();toast('Thanks, your review is posted')});

/* Contact + nav */
$('#contactForm').addEventListener('submit',function(e){e.preventDefault();wa('Hello DE-Reflector, I am '+e.target.name.value+'.\n'+e.target.msg.value);e.target.reset()});
$('#burger').onclick=function(){var o=$('#menu').classList.toggle('on');this.setAttribute('aria-expanded',o)};
$('#menu').onclick=function(){this.classList.remove('on')};
$('#yr').textContent=new Date().getFullYear();
filters();products();renderCart();renderRev();pickStars();
})();
