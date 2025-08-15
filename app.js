const bestSellers = [
  {id:1,name:'Ayam Potong 1kg',price:45000,img:'assets/slide_ayam.svg',desc:'Ayam segar beku, siap masak'},
  {id:2,name:'Ikan Fillet 500g',price:38000,img:'assets/slide_ikan.svg',desc:'Fillet premium tanpa tulang'},
  {id:3,name:'Daging Sapi 250g',price:62000,img:'assets/slide_daging.svg',desc:'Steak beef empuk, vakum'},
  {id:4,name:'Sayur Campur 1kg',price:26000,img:'assets/slide_sayur.svg',desc:'Mix sayuran beku siap saji'},
  {id:5,name:'Dimsum Ayam 20pcs',price:30000,img:'assets/slide_dimsum.svg',desc:'Cemilan beku favorit'}
];

const products = [
  {id:1,name:'Ayam Potong 1kg',price:45000,img:'assets/prod_ayam.svg',desc:'Ayam segar beku, siap masak'},
  {id:2,name:'Ikan Fillet 500g',price:38000,img:'assets/prod_ikan.svg',desc:'Fillet premium tanpa tulang'},
  {id:3,name:'Daging Sapi 250g',price:62000,img:'assets/prod_daging.svg',desc:'Steak beef empuk, vakum'},
  {id:4,name:'Sayur Campur 1kg',price:26000,img:'assets/prod_sayur.svg',desc:'Mix sayuran beku siap saji'},
  {id:5,name:'Dimsum Ayam 20pcs',price:30000,img:'assets/prod_dimsum.svg',desc:'Cemilan beku favorit'}
];

const slidesEl = document.getElementById('slides');
const dotsEl = document.getElementById('dots');
bestSellers.forEach((p,i)=>{
  const slide = document.createElement('div');
  slide.className = 'slide';
  slide.innerHTML = `<img src="${p.img}" alt="${p.name}"><div class="caption">${p.name} — Rp${p.price.toLocaleString()}</div>`;
  slidesEl.appendChild(slide);
  const dot = document.createElement('button');
  dot.addEventListener('click', ()=> goTo(i));
  dotsEl.appendChild(dot);
});
let index = 0;
function updateSlider(){ slidesEl.style.transform = `translateX(-${index*100}%)`; [...dotsEl.children].forEach((d,i)=> d.classList.toggle('active', i===index));}
function goTo(i){ index = (i+bestSellers.length)%bestSellers.length; updateSlider();}
document.querySelector('.nav.prev').addEventListener('click',()=>goTo(index-1));
document.querySelector('.nav.next').addEventListener('click',()=>goTo(index+1));
let auto = setInterval(()=>goTo(index+1), 4500);
slidesEl.addEventListener('pointerdown', ()=> clearInterval(auto));
updateSlider();

const grid = document.getElementById('productGrid');
products.forEach(p=>{
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <div class="img-wrap"><img src="${p.img}" alt="${p.name}"></div>
    <div class="content">
      <h4>${p.name}</h4>
      <p class="muted">${p.desc}</p>
      <div class="price">Rp${p.price.toLocaleString()}</div>
      <div class="actions">
        <button class="btn" data-add="${p.id}">Tambah ke Keranjang</button>
        <button class="btn primary" data-buy="${p.id}">Checkout</button>
      </div>
    </div>`;
  grid.appendChild(card);
});

let cart = JSON.parse(localStorage.getItem('lb_cart')||'[]');
const cartCount = document.getElementById('cartCount');
const cartDrawer = document.getElementById('cart');
const openCart = document.getElementById('openCart');
const openCart2 = document.getElementById('openCart2');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');

function saveCart(){ localStorage.setItem('lb_cart', JSON.stringify(cart)); updateCartUI(); }
function updateCartUI(){
  const count = cart.reduce((s,i)=>s+i.qty,0);
  cartCount.textContent = count;
  cartItems.innerHTML = '';
  cart.forEach(item=>{
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <div class="meta"><div><strong>${item.name}</strong></div><div class="muted">Rp${item.price.toLocaleString()}</div></div>
      <div class="qty"><button data-dec="${item.id}">–</button><div>${item.qty}</div><button data-inc="${item.id}">+</button></div>
      <div>Rp${(item.price*item.qty).toLocaleString()}</div>`;
    cartItems.appendChild(row);
  });
  const total = cart.reduce((s,i)=> s + i.price*i.qty, 0);
  cartTotal.textContent = 'Rp' + total.toLocaleString();
}
function toggleCart(open=true){ cartDrawer.style.display = open ? 'block' : 'none'; cartDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');}
openCart.addEventListener('click', ()=> toggleCart(true));
openCart2.addEventListener('click', ()=> toggleCart(true));
closeCart.addEventListener('click', ()=> toggleCart(false));

document.addEventListener('click', e=>{
  if(e.target.matches('[data-add]')){
    const id = Number(e.target.getAttribute('data-add'));
    const p = products.find(x=>x.id===id);
    const found = cart.find(x=>x.id===id);
    if(found) found.qty++; else cart.push({id:p.id, name:p.name, price:p.price, qty:1});
    saveCart();
    e.target.animate([{transform:'scale(1)'},{transform:'scale(1.07)'},{transform:'scale(1)'}], {duration:300});
  }
  if(e.target.matches('[data-buy]')){
    const id = Number(e.target.getAttribute('data-buy'));
    const p = products.find(x=>x.id===id);
    const found = cart.find(x=>x.id===id);
    if(found) found.qty++; else cart.push({id:p.id, name:p.name, price:p.price, qty:1});
    saveCart();
    toggleCart(true);
  }
  if(e.target.matches('[data-inc]')){
    const id = Number(e.target.getAttribute('data-inc'));
    const it = cart.find(i=>i.id===id); if(it){ it.qty++; saveCart(); }
  }
  if(e.target.matches('[data-dec]')){
    const id = Number(e.target.getAttribute('data-dec'));
    const idx = cart.findIndex(i=>i.id===id);
    if(idx>-1){ cart[idx].qty--; if(cart[idx].qty<=0) cart.splice(idx,1); saveCart(); }
  }
});
updateCartUI();

document.getElementById('checkoutBtn').addEventListener('click', ()=>{
  if(cart.length===0){ alert('Keranjang kosong.'); return; }
  const summary = cart.map(i=> `${i.name} x${i.qty} — Rp${(i.price*i.qty).toLocaleString()}`).join('\n');
  alert('Checkout berhasil (demo)!\n\nRingkasan:\n' + summary + '\n\nKami akan menghubungi Anda untuk pembayaran.');
  cart = []; saveCart(); toggleCart(false);
});

const defaultTestimonials = [
  {name:'Rina', msg:'Produknya lengkap dan fresh, pengiriman cepat!'},
  {name:'Budi', msg:'Dimsumnya enak banget, anak-anak suka.'},
  {name:'Sari', msg:'Harga bersahabat, kualitas mantap.'}
];
let testimonials = JSON.parse(localStorage.getItem('lb_testimonials')||'null') || defaultTestimonials.slice();
const testimonialList = document.getElementById('testimonialList');
function renderTestimonials(){
  testimonialList.innerHTML = '';
  testimonials.forEach(t=>{
    const el = document.createElement('div');
    el.className = 'testimonial';
    el.innerHTML = `<div class="name">★ ${t.name}</div><div>${t.msg}</div>`;
    testimonialList.appendChild(el);
  });
}
function saveTestimonials(){ localStorage.setItem('lb_testimonials', JSON.stringify(testimonials)); renderTestimonials(); }
renderTestimonials();

document.getElementById('testimonialForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('tName').value.trim() || 'Pelanggan';
  const msg = document.getElementById('tMsg').value.trim();
  if(!msg){ return; }
  testimonials.unshift({name, msg});
  if(testimonials.length>20) testimonials.pop();
  saveTestimonials();
  e.target.reset();
  alert('Terima kasih atas testimoninya!');
});

document.getElementById('feedbackForm').addEventListener('submit',(e)=>{
  e.preventDefault();
  const name = document.getElementById('fName').value.trim() || 'Anonim';
  const message = document.getElementById('fMessage').value.trim();
  if(!message){ return; }
  const feedbacks = JSON.parse(localStorage.getItem('lb_feedbacks')||'[]');
  feedbacks.unshift({name, message, time: new Date().toISOString()});
  localStorage.setItem('lb_feedbacks', JSON.stringify(feedbacks));
  document.getElementById('feedbackStatus').textContent = 'Terima kasih! Masukan Anda sudah tersimpan (lokal).';
  e.target.reset();
});
