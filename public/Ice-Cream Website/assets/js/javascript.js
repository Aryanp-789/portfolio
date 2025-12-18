// ---- Shared State via localStorage ----
const LS_KEYS = {
  CART: 'aa_cart',
  REVIEWS: 'aa_reviews',
  NEWSLETTER: 'aa_newsletter',
  ORDER_CONFIRMED: 'aa_order_confirmed'   // ✅ new flag
};

const MENU = [
  {id:1, name:'FIG & HONEY', price:79, category:'cones', popular:true, img:'assets/img/honey.jpg'},
  {id:2, name:'DARK MOUSSE CRISP', price:99, category:'cones', popular:true, img:'assets/img/mousse.jpg'},
  {id:3, name:'ALMOND ROCKY ROAD', price:99, category:'cones', popular:true, img:'assets/img/almond.jpg'},
  {id:4, name:'PINA', price:99, category:'cones', popular:true, img:'assets/img/pina.jpg'},
  {id:5, name:'Mango Magic Sundae', price:149, category:'sundaes', new:true, img:'assets/img/sundae 1.png'},
  {id:6, name:'Strawberry Dream Sundae', price:159, category:'sundaes', img:'assets/img/sundae 2.png'},
  {id:7, name:'Cookies & Cream Shake', price:169, category:'shakes', popular:true, img:'assets/img/shake 1.jpg'},
  {id:8, name:'Cold Brew Caramel Coffee Milkshakes ', price:139, category:'shakes', img:'assets/img/shake 2.jpg'},
];

function readLS(key, fallback){ try{ return JSON.parse(localStorage.getItem(key)) ?? fallback }catch{ return fallback } }
function writeLS(key, value){ localStorage.setItem(key, JSON.stringify(value)) }

// ---- Cart helpers ----
function getCart(){ 
  return readLS(LS_KEYS.CART, []) 
}

function setCart(c){ 
  writeLS(LS_KEYS.CART, c); 
  renderMiniCart && renderMiniCart(); 
}

function addToCart(itemId){
  const cart = getCart();
  const i = cart.findIndex(x => x.id === itemId);
  if(i >= 0){ 
    cart[i].qty += 1; 
  } else {
    const m = MENU.find(m => m.id === itemId);
    if(!m) return;
    cart.push({id:m.id, name:m.name, price:m.price, qty:1});
  }
  setCart(cart);

  renderMiniCart();     
  renderOrderPage();    
}
function changeQty(id, delta){
  const cart = getCart()
    .map(ci => ci.id===id? {...ci, qty: Math.max(1, ci.qty + delta)} : ci)
    .filter(ci => ci.qty>0);
  setCart(cart);

  renderMiniCart();
  renderOrderPage();
}
function removeItem(id){
  setCart(getCart().filter(ci => ci.id!==id));

  renderMiniCart();
  renderOrderPage();
}
function clearCart(){
  setCart([]);
  renderMiniCart();
  renderOrderPage();
}

// ---- Mini Cart UI (header) ----
function renderMiniCart(){
  const el = document.querySelector('[data-cart-count]');
  if(!el) return;
  const count = getCart().reduce((s,i)=>s+i.qty,0);
  el.textContent = count;
}

// ---- Menu Page rendering + filters ----
function renderMenuPage(){
  const grid = document.getElementById('menu-grid');
  if(!grid) return;
  const filter = new URLSearchParams(location.search).get('cat') || 'all';
  const cats = ['all','cones','sundaes','shakes'];
  cats.forEach(c => {
    const btn = document.querySelector(`[data-filter="${c}"]`);
    if(btn){ btn.classList.toggle('btn', true); btn.classList.toggle('secondary', filter!==c); }
  });
  const items = MENU.filter(m => filter==='all' ? true : m.category===filter);
  grid.innerHTML = items.map(m => `
    <div class="menu-item">
      <img src="${m.img}" alt="${m.name}" loading="lazy">
      <h3>${m.name} ${m.new?'<span class="tag new">NEW</span>':''} ${m.popular?'<span class="tag popular">POPULAR</span>':''}</h3>
      <p class="price">₹${m.price}</p>
      <div class="actions">
        <button class="btn" onclick="addToCart(${m.id})">Add to Cart</button>
        <a href="order.html" class="btn secondary">Buy</a>
      </div>
    </div>
  `).join('');
}

// ---- Order Page rendering ----
function renderOrderPage(){
  const wrap = document.getElementById('cart-wrap');
  const summary = document.getElementById('order-summary');
  if(!wrap || !summary) return;
  const cart = getCart();
  if(cart.length===0){
    wrap.innerHTML = `<p>Your cart is empty 🛒. <a href="menu.html" class="btn">Browse Menu</a></p>`;
    summary.innerHTML = "";
    return;
  }
  wrap.innerHTML = cart.map(ci => `
    <div class="cart-item">
      <div><strong>${ci.name}</strong></div>
      <div>₹${ci.price}</div>
      <div class="qty">
        <button onclick="changeQty(${ci.id}, -1)">−</button>
        <span style="padding:0 8px;font-weight:700">${ci.qty}</span>
        <button onclick="changeQty(${ci.id}, +1)">+</button>
      </div>
      <div><button onclick="removeItem(${ci.id})" class="btn secondary">Remove</button></div>
    </div>
  `).join('');
  const total = cart.reduce((s,i)=>s + i.price * i.qty, 0);
  summary.innerHTML = `
    <p><strong>Subtotal:</strong> ₹${total}</p>
    <label><input type="radio" name="pay" value="upi" checked> UPI</label><br>
    <label><input type="radio" name="pay" value="cod"> Cash on Delivery</label>
    <hr>
    <a href="d_address.html" class="btn" id="checkout
    -btn">Checkout</a>
    <button class="btn secondary" onclick="clearCart()">Clear Cart</button>
  `;
}

// ---- On every page load ----
document.addEventListener('DOMContentLoaded', () => {
  // ✅ If an order was confirmed, clear cart once and reset flag
  if(localStorage.getItem(LS_KEYS.ORDER_CONFIRMED))clearCart();{    

    localStorage.removeItem(LS_KEYS.ORDER_CONFIRMED);
  }

  renderMiniCart();
  renderMenuPage();
  renderOrderPage();
  renderReviews && renderReviews();
  initReviewForm && initReviewForm();
  initNewsletter && initNewsletter();

});

