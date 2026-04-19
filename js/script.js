// ==================== DATA ====================
const MENU = {
  kebabs: [
    {id:'kb1',name:'German Donner Kebab',desc:'German bread, beef donner, lettuce, onion, cabbage, garlic & kebab sauce',emoji:'🥙',price:6.99},
    {id:'kb2',name:'Chicken Donner Kebab',desc:'German chicken donner, german bread, lettuce, onion, cabbage, garlic & kebab sauce',emoji:'🍗',price:7.99},
    {id:'kb3',name:'Mix Kebab',desc:'German bread with beef donner & chicken donner, lettuce, onion, cabbage, sauces',emoji:'🥩',price:7.99},
    {id:'kb4',name:'Vegetable Kebab',desc:'Vegetable patty with german bread, lettuce, onion, cabbage, garlic & kebab sauce',emoji:'🥗',price:6.99},
  ],
  'kebab-box': [
    {id:'kbx1',name:'German Donner Box',desc:'German beef donner with salad and sauce of your choice',emoji:'📦',price:6.99},
    {id:'kbx2',name:'Chicken Donner Box',desc:'Chicken donner with salad and sauce — generous portion!',emoji:'🐔',price:7.99},
    {id:'kbx3',name:'Mix Donner Box',desc:'Chicken & german donner combined with salad and sauce',emoji:'🎁',price:7.99},
  ],
  wraps: [
    {id:'wr1',name:'German Donner Wrap',desc:'Chips, cheese, lettuce, onion, garlic sauce & kebab sauce',emoji:'🌯',price:5.99,alt:'Hoagie',altPrice:6.99},
    {id:'wr2',name:'Shawarma',desc:'Tender shawarma meat with chips, cheese, lettuce, onion & sauce',emoji:'🥙',price:5.99,alt:'Hoagie',altPrice:6.99},
    {id:'wr3',name:'Mix Donner',desc:'Chicken & beef donner with chips, cheese, lettuce, onion & sauces',emoji:'🌮',price:5.99,alt:'Hoagie',altPrice:6.99},
    {id:'wr4',name:'Buttermilk Chicken',desc:'Crispy buttermilk chicken with chips, cheese, lettuce, onion & sauce',emoji:'🍗',price:5.99,alt:'Hoagie',altPrice:6.99},
    {id:'wr5',name:'Sweet Chilli Chicken',desc:'Glazed sweet chilli chicken with chips, cheese, lettuce, onion & sauce',emoji:'🌶️',price:5.99,alt:'Hoagie',altPrice:6.99},
    {id:'wr6',name:'Chilli Beef Wrap',desc:'Spicy chilli beef with chips, cheese, lettuce, onion & sauce',emoji:'🔥',price:5.99,alt:'Hoagie',altPrice:6.99},
  ],
  hotdogs: [
    {id:'hd1',name:'Classic Hot Dog',desc:'Served with ketchup, mustard, mayo or chilli sauce',emoji:'🌭',price:5.99},
    {id:'hd2',name:'Vegan Hot Dog',desc:'Plant-based sausage with ketchup, mustard, mayo or chilli sauce',emoji:'🌱',price:5.99},
    {id:'hd3',name:'Chilli Beef Hot Dog',desc:'Beef hot dog loaded with spicy chilli sauce — a real flavour punch!',emoji:'🔥',price:7.99},
  ],
  pizzas: [
    {id:'pz1',name:'Margherita Pizza',desc:'Classic tomato base with mozzarella cheese',emoji:'🍕',price:6.99,alt:'16"',altPrice:9.99},
    {id:'pz2',name:'German Donner Pizza',desc:'Topped with premium beef donner, salad & sauce',emoji:'🍕',price:8.99,alt:'16"',altPrice:13.99},
    {id:'pz3',name:'Chicken Donner Pizza',desc:'Loaded with chicken donner meat on tomato base',emoji:'🍕',price:8.99,alt:'16"',altPrice:13.99},
    {id:'pz4',name:'Mix Donner Pizza',desc:'Beef & chicken donner together on one pizza',emoji:'🍕',price:8.99,alt:'16"',altPrice:13.99},
    {id:'pz5',name:'Pepperoni Pizza',desc:'Classic pepperoni loaded pizza with mozzarella',emoji:'🍕',price:8.99,alt:'16"',altPrice:13.99},
    {id:'pz6',name:'Meat Feast Pizza',desc:'Pepperoni, ham & chicken on one glorious pizza',emoji:'🍕',price:8.99,alt:'16"',altPrice:14.99},
    {id:'pz7',name:'Hot & Spicy Pizza',desc:'Spicy chicken, spicy mince & chilli — handle with care!',emoji:'🌶️',price:8.99,alt:'16"',altPrice:13.99},
    {id:'pz8',name:'Sizzle Special Mix',desc:'Mix donner, spicy chicken & spicy mince — the ultimate!',emoji:'🔥',price:9.99,alt:'16"',altPrice:14.99},
    {id:'pz9',name:'Vegetable Pizza',desc:'Mushroom, onion, peppers, tomato & sweetcorn',emoji:'🌿',price:8.99,alt:'16"',altPrice:13.99},
  ],
  calzones: [
    {id:'cz1',name:'German Donner Calzone',desc:'Folded pizza filled with beef donner, topped with pizza sauce & cheese',emoji:'🥐',price:8.99},
    {id:'cz2',name:'Chicken Donner Calzone',desc:'Folded pizza with chicken donner, pizza sauce & mozzarella',emoji:'🥐',price:8.99},
    {id:'cz3',name:'Mix Donner Calzone',desc:'Folded pizza packed with beef & chicken donner',emoji:'🥐',price:8.99},
    {id:'cz4',name:'Spicy Chicken Calzone',desc:'Folded pizza with spicy chicken, pizza sauce & cheese',emoji:'🌶️',price:8.99},
    {id:'cz5',name:'Butter Milk Chicken Calzone',desc:'Crispy buttermilk chicken in a folded pizza — delicious!',emoji:'🥐',price:8.99},
    {id:'cz6',name:'Vegetable Calzone',desc:'Garden vegetable filled calzone with pizza sauce',emoji:'🌿',price:8.99},
  ],
  loaded: [
    {id:'lf1',name:'Loaded Fries — Donner',desc:'Thick-cut fries loaded with German donner meat, cheese & sauce',emoji:'🍟',price:6.99},
    {id:'lf2',name:'Loaded Fries — Chicken',desc:'Fries loaded with grilled chicken, cheese & garlic sauce',emoji:'🍟',price:6.99},
    {id:'lf3',name:'Loaded Nachos',desc:'Crispy nachos with donner meat, melted cheese, jalapeños & salsa',emoji:'🧀',price:7.49},
    {id:'lf4',name:'Cheese Fries',desc:'Golden fries smothered in melted cheese — simple perfection',emoji:'🧀',price:3.99},
    {id:'lf5',name:'Quesadilla',desc:'Grilled tortilla filled with donner meat, cheese & peppers',emoji:'🫔',price:6.99},
  ],
  kids: [
    {id:'km1',name:'Kids Chicken Nuggets',desc:'6 crispy chicken nuggets with dipping sauce & chips',emoji:'🐔',price:5.50},
    {id:'km2',name:'Kids Beef Burger',desc:'Small beef burger in a soft bun with chips & drink',emoji:'🍔',price:5.50},
    {id:'km3',name:'Kids Cheese Burger',desc:'Cheeseburger with chips — a kiddie classic!',emoji:'🧀',price:5.50},
    {id:'km4',name:'Kids Chicken Burger',desc:'Crispy chicken burger in a soft bun with chips',emoji:'🐓',price:5.50},
    {id:'km5',name:'Kids Mozzarella Sticks',desc:'Golden mozzarella sticks with marinara dip & chips',emoji:'🧀',price:5.50},
    {id:'km6',name:'Kids Fish Fingers',desc:'Crispy fish fingers with chips & tartar sauce',emoji:'🐟',price:5.50},
    {id:'km7',name:'Kids Cheese Pizza',desc:'Mini cheesy pizza — kids go crazy for it!',emoji:'🍕',price:5.50},
  ],
  desserts: [
    {id:'ds1',name:'Cookie Dough',desc:'Warm gooey cookie dough with vanilla ice cream & drizzle',emoji:'🍪',price:4.99},
    {id:'ds2',name:'Belgian Waffle',desc:'Crispy waffle with Nutella, strawberries & cream',emoji:'🧇',price:5.49},
    {id:'ds3',name:'Ferrero Sundae',desc:'Vanilla ice cream, Ferrero Rocher, Nutella sauce & whipped cream',emoji:'🍨',price:4.99},
    {id:'ds4',name:'Classic Shake',desc:'Thick milkshake — Vanilla, Chocolate, Strawberry or Banana',emoji:'🥤',price:3.99},
    {id:'ds5',name:'Choc Bar Shake',desc:'Milkshake blended with your favourite chocolate bar',emoji:'🍫',price:4.49},
    {id:'ds6',name:'Bubble Tea',desc:'Signature bubble tea in various fruit flavours',emoji:'🧋',price:3.99},
    {id:'ds7',name:'Churros',desc:'Warm cinnamon churros with chocolate dipping sauce',emoji:'🍩',price:4.49},
  ],
  drinks: [
    {id:'dr1',name:'Coca-Cola',desc:'Refreshing classic Coke — 330ml can',emoji:'🥤',price:1.50},
    {id:'dr2',name:'Diet Coke',desc:'Diet Coke — 330ml can',emoji:'🥤',price:1.50},
    {id:'dr3',name:'Irn Bru',desc:'Scotland\'s favourite fizzy drink — 330ml',emoji:'🧡',price:1.50},
    {id:'dr4',name:'Fanta Orange',desc:'Fanta Orange — 330ml can',emoji:'🍊',price:1.50},
    {id:'dr5',name:'Sprite',desc:'Crisp and refreshing Sprite — 330ml',emoji:'💚',price:1.50},
    {id:'dr6',name:'Rubicon Mango',desc:'Tropical mango drink — 330ml can',emoji:'🥭',price:1.50},
    {id:'dr7',name:'Pepsi Max',desc:'Zero sugar Pepsi Max — 330ml can',emoji:'🥤',price:1.50},
    {id:'dr8',name:'Diet Irn Bru',desc:'Diet Irn Bru — 330ml can',emoji:'🧡',price:1.50},
  ]
};

const MODIFIERS = {
  sauce: { label: 'Choose Your Sauce', type: 'radio', opts: [
    {n:'Garlic Sauce',p:0},{n:'Kebab Sauce',p:0},{n:'Chilli Sauce',p:0},
    {n:'Mayo',p:0},{n:'BBQ Sauce',p:0},{n:'Ketchup',p:0}
  ]},
  extras: { label: 'Add Extras (optional)', type: 'checkbox', opts: [
    {n:'Extra Cheese',p:0.80},{n:'Extra Meat',p:1.50},
    {n:'Jalapeños',p:0.50},{n:'Coleslaw',p:0.50}
  ]},
  dips: { label: 'Add a Dip', type: 'checkbox', opts: [
    {n:'Garlic Mayo Dip',p:0.50},{n:'Chilli Sauce Dip',p:0.50},
    {n:'BBQ Dip',p:0.50},{n:'Ketchup Dip',p:0.30}
  ]}
};

const RESTAURANT_LAT = 55.7868;
const RESTAURANT_LNG = -3.9907;
const MAX_DELIVERY_MILES = 5;

const TEAM_DATA = [
  {id:1,emoji:'👑',name:'Ahmad',role:'Owner',bio:'Founded German Sizzlers and built it into Motherwell\'s top takeaway', image: 'ahmad'},
  {id:2,emoji:'👩‍💼',name:'Sarah',role:'Co-Owner',bio:'Manages operations and ensures every customer is happy', image: 'sarah'},
  {id:3,emoji:'👨‍🍳',name:'Chef Marco',role:'Head Chef',bio:'15 years of kebab expertise — the master behind the donner', image: 'chef-marco'},
  {id:4,emoji:'🍳',name:'Chef Ali',role:'Sous Chef',bio:'Expert in pizzas and calzones — hand-stretches every base', image: 'chef-ali'},
  {id:5,emoji:'👩‍🍳',name:'Chef Emma',role:'Dessert Chef',bio:'Creates all our sundaes, waffles and bubble teas', image: 'chef-emma'},
  {id:6,emoji:'🛵',name:'Jake',role:'Delivery Lead',bio:'Fastest driver in ML5 — food arrives hot every time', image: 'jake'},
  {id:7,emoji:'😊',name:'Aisha',role:'Customer Service',bio:'Your first point of contact — always smiling, always helpful', image: 'aisha'},
  {id:8,emoji:'📱',name:'Kyle',role:'Social Media',bio:'Keeps our Instagram fresh with the latest offers and food shots', image: 'kyle'},
];

// ==================== STATE ====================
let cart = JSON.parse(localStorage.getItem('gs_cart') || '[]');
let menuAvailability = JSON.parse(localStorage.getItem('gs_menuAvailability') || '{}');
let orders = JSON.parse(localStorage.getItem('gs_orders') || '[]');
let orderType = 'delivery';
let deliveryFee = 2;
let payMethod = 'card';
let orderTiming = 'asap';
let currentModItem = null;
let heroSlide = 0, offerSlide = 0;
let orbitalAngle = 0, orbitalRunning = true, orbitalExpanded = null;
let lastOrderCount = orders.length;
let pollingInterval = null;

// ==================== CURSOR ====================
const curEl = document.getElementById('cur'), ringEl = document.getElementById('ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove', e=>{
  mx=e.clientX; my=e.clientY;
  curEl.style.left=mx+'px'; curEl.style.top=my+'px';
});
(function animRing(){
  rx+=(mx-rx)*.11; ry+=(my-ry)*.11;
  ringEl.style.left=rx+'px'; ringEl.style.top=ry+'px';
  requestAnimationFrame(animRing);
})();

// ==================== LOADER ====================
// Initialize Lottie animation when library is ready
function initLottie(){
  if(typeof lottie !== 'undefined' && document.getElementById('lottie-container')){
    try {
      lottie.loadAnimation({
        container: document.getElementById('lottie-container'),
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: './animation.json'
      });
    } catch(e) {
      console.log('Lottie animation error:', e);
    }
  } else {
    setTimeout(initLottie, 100);
  }
}
initLottie();

window.addEventListener('load',()=>{
  setTimeout(()=>{
    document.getElementById('loader').classList.add('hide');
    setTimeout(()=>document.getElementById('loader').style.display='none',800);
  },3400);
});

// ==================== RESTAURANT STATUS ====================
function getUKStatus(){
  try{
    const uk=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/London'}));
    const h=uk.getHours(),m=uk.getMinutes(),d=uk.getDay();
    const t=h*60+m;
    if(t>=15*60) return{open:true,msg:'Open Now · Closes '+( d===0?'11:50 PM':'12:00 AM')};
    return{open:false,msg:'Closed · Opens today at 3:00 PM'};
  }catch(e){return{open:true,msg:'Open Daily · 3:00 PM onwards'};}
}
function updateStatusBanner(){
  const s=getUKStatus();
  const b=document.getElementById('status-banner');
  b.className=s.open?'open':'closed';
  b.innerHTML=s.open?'<i class="fas fa-circle" style="color:#2ecc71;"></i> '+s.msg:'<i class="fas fa-circle" style="color:#e74c3c;"></i> '+s.msg;
  document.getElementById('ft-status').textContent=s.open?'✅ Open Now':'❌ Currently Closed';
  const co=document.getElementById('closed-overlay');
  if(!s.open) co.classList.add('show');
}
updateStatusBanner();
setInterval(updateStatusBanner,60000);

// ==================== NAVBAR ====================
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>60);
});

// ==================== PAGE ROUTING ====================
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>{p.classList.remove('active')});
  document.getElementById(id).classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
  document.getElementById('navLinks').classList.remove('open');
  if(id==='checkout') renderCheckout();
  if(id==='about') setTimeout(initOrbital,300);
  return false;
}

// ==================== HERO SLIDER ====================
const hSlides=document.querySelectorAll('.hero-slide');
const hDots=document.querySelectorAll('.h-dot');
function nextHero(){
  hSlides[heroSlide].classList.remove('active');
  hDots[heroSlide].classList.remove('active');
  heroSlide=(heroSlide+1)%hSlides.length;
  hSlides[heroSlide].classList.add('active');
  hDots[heroSlide].classList.add('active');
}
setInterval(nextHero,3200);

// ==================== OFFER CAROUSEL ====================
function goOffer(i){
  const track=document.getElementById('offer-track');
  const dots=document.querySelectorAll('.o-dot');
  offerSlide=i;
  track.style.transform=`translateX(-${i*100}%)`;
  dots.forEach((d,j)=>d.classList.toggle('active',i===j));
}
setInterval(()=>goOffer((offerSlide+1)%3),4000);

// ==================== MENU ====================
function switchTab(btn,section){
  document.querySelectorAll('.m-tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.menu-section').forEach(s=>s.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(section).classList.add('active');
}
function buildMenu(){
  Object.keys(MENU).forEach(cat=>{
    const grid=document.getElementById(cat+'-grid');
    if(!grid) return;
    grid.innerHTML='';
    MENU[cat].forEach(item=>{
      const hasAlt=item.alt;
      const isAvailable = menuAvailability[item.id] !== false; // default true
      const soldOutClass = !isAvailable ? 'sold-out' : '';
      const addButton = !isAvailable ? 
        `<button class="fd-btn" disabled style="opacity:0.5; cursor:not-allowed;">Sold Out</button>` : 
        `<button class="fd-btn" onclick="openModal('${item.id}')">Add +</button>`;
      grid.innerHTML+=`
      <div class="food-card-outer ${soldOutClass}">
        <div class="food-card-wrap" id="card-${item.id}">
          <div class="food-details">
            <div class="fd-name">${item.name}</div>
            ${hasAlt?`<div class="fd-size-row">
              <button class="sz-btn active" onclick="setSize('${item.id}',${item.price},this)">12" / Wrap · £${item.price.toFixed(2)}</button>
              <button class="sz-btn" onclick="setSize('${item.id}',${item.altPrice},this)">${item.alt} · £${item.altPrice.toFixed(2)}</button>
            </div>`:''}
            <div class="fd-desc">${item.desc}</div>
            <div class="fd-row">
              <div class="fd-price" id="price-${item.id}" data-base-price="${item.price}">£${item.price.toFixed(2)}</div>
              ${addButton}
            </div>
          </div>
          <div class="food-circle" style="background-image: url('/images/menu/${cat}/${item.id}.webp');"></div>
        </div>
        <div class="fc-label">${item.name}</div>
      </div>`;
    });
  });
}
function setSize(id,price,btn){
  btn.closest('.fd-size-row').querySelectorAll('.sz-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const priceEl = document.getElementById('price-'+id);
  priceEl.textContent = '£'+price.toFixed(2);
  priceEl.dataset.currentPrice = price; // store in DOM
}
function getAllItems(){return Object.values(MENU).flat();}
buildMenu();

// ==================== MODAL ====================
function openModal(itemId){
  const item = getAllItems().find(i => i.id === itemId);
  if (!item) return;
  
  const priceEl = document.getElementById('price-' + itemId);
  const selectedPrice = priceEl ? parseFloat(priceEl.dataset.currentPrice || item.price) : item.price;
  currentModItem = { ...item, selectedPrice: selectedPrice };
  
  document.getElementById('mod-title').textContent = item.emoji + ' ' + item.name;
  document.getElementById('mod-desc').textContent = item.desc;
  document.getElementById('mod-price').textContent = '£' + selectedPrice.toFixed(2);
  
  const modsHTML=Object.entries(MODIFIERS).map(([key,mod])=>`
    <div class="mod-section">
      <h4>${mod.label}</h4>
      ${mod.opts.map((o,i)=>`
        <div class="mod-opt" onclick="toggleMod(this,'${key}',${i},'${mod.type}')">
          <div class="mod-opt-left">
            <input type="${mod.type==='radio'?'radio':'checkbox'}" name="${key}" ${mod.type==='radio'&&i===0?'checked':''} style="pointer-events:none">
            <span>${o.n}</span>
          </div>
          <div class="mod-opt-price">${o.p>0?'+£'+o.p.toFixed(2):'Free'}</div>
        </div>`).join('')}
    </div>`).join('');
  document.getElementById('mod-options').innerHTML=modsHTML;
  // Select first sauce by default
  document.querySelector('.mod-opt')?.classList.add('selected');
  document.getElementById('mod-modal').classList.add('show');
  document.body.style.overflow = 'hidden';
  updateModalPrice();
}
function toggleMod(el,key,idx,type){
  if(type==='radio'){
    el.closest('.mod-section').querySelectorAll('.mod-opt').forEach(o=>o.classList.remove('selected'));
    el.classList.add('selected');
    el.querySelector('input').checked=true;
  } else {
    el.classList.toggle('selected');
    el.querySelector('input').checked=el.classList.contains('selected');
  }
  updateModalPrice();
}
function updateModalPrice(){
  let total=currentModItem.selectedPrice;
  document.querySelectorAll('.mod-opt.selected').forEach(o=>{
    const priceText=o.querySelector('.mod-opt-price').textContent;
    if(priceText.includes('+')) total+=parseFloat(priceText.replace('+£',''));
  });
  document.getElementById('mod-price').textContent='£'+total.toFixed(2);
}
function confirmAddToCart(){
  let total=currentModItem.selectedPrice;
  const mods=[];
  document.querySelectorAll('.mod-opt.selected').forEach(o=>{
    const priceText=o.querySelector('.mod-opt-price').textContent;
    const name=o.querySelector('span').textContent;
    const extra=priceText.includes('+')?parseFloat(priceText.replace('+£','')):0;
    total+=extra;
    mods.push(name+(extra>0?` (+£${extra.toFixed(2)})`:''));
  });
  cart.push({...currentModItem,finalPrice:total,qty:1,mods,cartId:Date.now()});
  saveCart();
  closeModal();
  updateCartUI();
  // Open cart
  setTimeout(()=>toggleCart(true),300);
}
function closeModal(){
  document.getElementById('mod-modal').classList.remove('show');
  document.body.style.overflow='';
  currentModItem=null;
}

// ==================== CART ====================
function toggleCart(forceOpen){
  const sb=document.getElementById('cart-sidebar');
  if(forceOpen===true) sb.classList.add('open');
  else sb.classList.toggle('open');
}
function saveCart(){localStorage.setItem('gs_cart',JSON.stringify(cart));}
function updateCartUI(){
  const count=cart.reduce((a,i)=>a+i.qty,0);
  document.getElementById('cart-count').textContent=count;
  renderCart();
}
function renderCart(){
  const container=document.getElementById('cart-items');
  if(cart.length===0){
    container.innerHTML=`<div class="cart-empty"><div class="ce-icon"><i class="fas fa-shopping-cart"></i></div><p>Your cart is empty.<br>Add some delicious items from the menu!</p></div>`;
    updateTotals();return;
  }
  container.innerHTML=cart.map(item=>`
    <div class="cart-item">
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        ${item.mods?.length?`<div class="ci-mods">${item.mods.join(' · ')}</div>`:''}
        <div class="ci-row">
          <div class="ci-qty">
            <button onclick="changeQty(${item.cartId},-1)"><i class="fas fa-minus"></i></button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${item.cartId},1)"><i class="fas fa-plus"></i></button>
          </div>
          <div class="ci-price">£${(item.finalPrice*item.qty).toFixed(2)}</div>
          <button class="ci-del" onclick="removeItem(${item.cartId})"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    </div>`).join('');
  updateTotals();
}
function changeQty(id,delta){
  const item=cart.find(i=>i.cartId===id);
  if(!item) return;
  item.qty+=delta;
  if(item.qty<=0) cart=cart.filter(i=>i.cartId!==id);
  saveCart(); updateCartUI();
}
function removeItem(id){
  cart=cart.filter(i=>i.cartId!==id);
  saveCart(); updateCartUI();
}
function updateTotals(){
  const sub=cart.reduce((a,i)=>a+(i.finalPrice*i.qty),0);
  const del=orderType==='delivery'?deliveryFee:0;
  const disc=orderType==='collection'?sub*.1:0;
  const total=sub+del-disc;
  document.getElementById('cart-sub').textContent='£'+sub.toFixed(2);
  document.getElementById('cart-del').textContent=orderType==='delivery'?'£'+del.toFixed(2):'FREE (Collection)';
  document.getElementById('cart-tot').textContent='£'+total.toFixed(2);
  const warn=document.getElementById('cart-min-warn');
  const btn=document.getElementById('btn-checkout');
  if(orderType==='delivery'&&sub<15){
    warn.style.display='block';
    btn.disabled=true;
  }else{warn.style.display='none';btn.disabled=false;}
}
function goCheckout(){
  if(cart.length===0) return;
  toggleCart();
  showPage('checkout');
}

// ==================== CHECKOUT ====================
function setOrderType(type){
  orderType=type;
  document.getElementById('tab-delivery').classList.toggle('active',type==='delivery');
  document.getElementById('tab-collection').classList.toggle('active',type==='collection');
  document.getElementById('delivery-section').style.display=type==='delivery'?'block':'none';
  document.getElementById('collection-section').style.display=type==='collection'?'block':'none';
  updateTotals();
  renderCheckout();
}
async function checkPostcode(){
  const raw=document.getElementById('postcode-input').value.trim().toUpperCase();
  const info=document.getElementById('delivery-info');
  info.style.display='block';
  info.className='delivery-info';
  info.innerHTML='<i class="fas fa-spinner fa-spin"></i> Checking postcode...';
  
  try {
    const response = await fetch(`https://api.postcodes.io/postcodes/${raw}`);
    const data = await response.json();
    if (!data.result) {
      info.className='delivery-info error';
      info.innerHTML=`<i class="fas fa-times-circle"></i> Invalid postcode. Please try again.`;
      return;
    }
    const userLat = data.result.latitude;
    const userLng = data.result.longitude;
    const distance = getDistanceFromLatLonInMiles(RESTAURANT_LAT, RESTAURANT_LNG, userLat, userLng);
    
    if (distance > MAX_DELIVERY_MILES) {
      deliveryFee = 0;
      info.className='delivery-info error';
      info.innerHTML=`<i class="fas fa-times-circle"></i> Sorry, we don't deliver to ${raw} (${distance.toFixed(1)} miles away). Max delivery radius is ${MAX_DELIVERY_MILES} miles.`;
    } else {
      deliveryFee = calculateDeliveryFee(distance);
      info.className='delivery-info success';
      info.innerHTML=`<i class="fas fa-check-circle"></i> ${raw} is within delivery area (${distance.toFixed(1)} miles). Delivery fee: £${deliveryFee.toFixed(2)}`;
      updateTotals();
      renderCheckout();
    }
  } catch (error) {
    info.className='delivery-info error';
    info.innerHTML=`<i class="fas fa-exclamation-triangle"></i> Error checking postcode. Please try again.`;
  }
}
function getDistanceFromLatLonInMiles(lat1, lon1, lat2, lon2) {
  const R = 3958.8;
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}
function deg2rad(deg) { return deg * (Math.PI/180); }
function calculateDeliveryFee(distanceMiles) {
  if (distanceMiles <= 2) return 0;
  if (distanceMiles <= 4) return 2.00;
  return 3.50;
}
function setPayMethod(method,el){
  payMethod=method;
  document.querySelectorAll('.pay-method').forEach(e=>e.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('card-fields').style.display=method==='card'?'block':'none';
  document.getElementById('cash-note').style.display=method==='cash'?'block':'none';
}
function renderCheckout(){
  const sub=cart.reduce((a,i)=>a+(i.finalPrice*i.qty),0);
  const del=orderType==='delivery'?deliveryFee:0;
  const disc=orderType==='collection'?sub*.1:0;
  const has20=sub>=20;
  const off20=has20?sub*.2:0;
  const total=sub+del-disc-off20;
  document.getElementById('co-sub').textContent='£'+sub.toFixed(2);
  document.getElementById('co-del-val').textContent=orderType==='delivery'?'£'+del.toFixed(2):'FREE';
  const discRow=document.getElementById('co-disc-row');
  if(disc>0){discRow.style.display='flex';document.getElementById('co-disc-lbl').textContent='Collection 10% Off';document.getElementById('co-disc-val').textContent='-£'+disc.toFixed(2);}
  else if(off20>0){discRow.style.display='flex';document.getElementById('co-disc-lbl').textContent='20% Off (£20+ order)';document.getElementById('co-disc-val').textContent='-£'+off20.toFixed(2);}
  else discRow.style.display='none';
  document.getElementById('co-total').textContent='£'+total.toFixed(2);
  document.getElementById('co-items-list').innerHTML=cart.map(i=>`<div class="co-item"><span>${i.emoji} ${i.name} ×${i.qty}</span><strong>£${(i.finalPrice*i.qty).toFixed(2)}</strong></div>`).join('');
  const s=getUKStatus();
  const statusEl=document.getElementById('co-restaurant-status');
  if(statusEl) statusEl.innerHTML=`<div class="delivery-info ${s.open?'success':''}" style="display:block;text-align:center;max-width:400px;margin:14px auto 0">${s.open?'✅ We\'re open! Order will be started immediately.':'❌ We\'re currently closed. Opening at 3:00 PM.'}</div>`;
}
function setOrderTiming(type) {
  orderTiming = type;
  document.getElementById('tab-asap').classList.toggle('active', type==='asap');
  document.getElementById('tab-later').classList.toggle('active', type==='later');
  document.getElementById('later-section').style.display = type==='later' ? 'block' : 'none';
  if (type === 'later') setDateTimeMinMax();
}

function setDateTimeMinMax() {
  const now = new Date();
  const ukTime = new Date(now.toLocaleString('en-US', {timeZone: 'Europe/London'}));
  const year = ukTime.getFullYear();
  const month = String(ukTime.getMonth() + 1).padStart(2, '0');
  const day = String(ukTime.getDate()).padStart(2, '0');
  const hours = ukTime.getHours();
  const minutes = ukTime.getMinutes();
  
  let minHour = 15, minMinute = 0;
  if (hours >= 15) {
    let prepTime = new Date(ukTime.getTime() + 30 * 60000);
    minHour = prepTime.getHours();
    minMinute = prepTime.getMinutes();
  }
  minMinute = Math.ceil(minMinute / 15) * 15;
  if (minMinute === 60) { minHour++; minMinute = 0; }
  
  const minDateTime = `${year}-${month}-${day}T${String(minHour).padStart(2,'0')}:${String(minMinute).padStart(2,'0')}`;
  
  const maxDate = new Date(ukTime);
  maxDate.setDate(maxDate.getDate() + 7);
  const maxYear = maxDate.getFullYear();
  const maxMonth = String(maxDate.getMonth() + 1).padStart(2, '0');
  const maxDay = String(maxDate.getDate()).padStart(2, '0');
  const maxDateTime = `${maxYear}-${maxMonth}-${maxDay}T23:50`;
  
  const input = document.getElementById('scheduled-time');
  input.min = minDateTime;
  input.max = maxDateTime;
  input.value = minDateTime;
}
function placeOrder(){
  const fname=document.getElementById('fname')?.value;
  const phone=document.getElementById('phone')?.value;
  if(!fname||!phone){alert('Please fill in your name and phone number');return;}
  const sub=cart.reduce((a,i)=>a+(i.finalPrice*i.qty),0);
  const del=orderType==='delivery'?deliveryFee:0;
  const disc=orderType==='collection'?sub*.1:0;
  const off20=sub>=20?sub*.2:0;
  const orderId='GS-'+Date.now().toString().slice(-6);
  const order={
    id:orderId,items:[...cart],status:'new',
    type:orderType,total:(sub+del-disc-off20).toFixed(2),
    customer:{name:fname,phone},
    postcode:document.getElementById('postcode-input')?.value||'',
    time:new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}),
    scheduledTime: orderTiming === 'later' ? document.getElementById('scheduled-time').value : 'ASAP'
  };
  orders.push(order);
  localStorage.setItem('gs_orders',JSON.stringify(orders));
  localStorage.setItem('gs_last_order',orderId);
  cart=[];saveCart();updateCartUI();
  document.getElementById('conf-order-id').textContent=orderId;
  showPage('confirmation');
}

// ==================== ORDER TRACKING ====================
function trackOrder(){
  const id=document.getElementById('track-input').value.trim().toUpperCase()||localStorage.getItem('gs_last_order');
  const order=orders.find(o=>o.id===id);
  const res=document.getElementById('track-result');
  if(!order){res.style.display='none';alert('Order not found. Please check your order ID.');return;}
  res.style.display='block';
  document.getElementById('tr-id').textContent=order.id;
  document.getElementById('tr-items').textContent=order.items.map(i=>`${i.emoji} ${i.name} ×${i.qty}`).join(' · ');
  const statuses=['new','preparing','ready','delivery','delivered'];
  const labels=['Order Placed','Preparing','Ready','Out for Delivery','Delivered'];
  const emojis=['<i class="fas fa-clipboard"></i>','<i class="fas fa-utensils"></i>','<i class="fas fa-check-circle"></i>','<i class="fas fa-motorcycle"></i>','<i class="fas fa-home"></i>'];
  const currentIdx=statuses.indexOf(order.status);
  document.getElementById('track-steps').innerHTML=statuses.map((s,i)=>`
    <div class="track-step ${i<currentIdx?'done':i===currentIdx?'active':'pending'}">
      <div class="ts-icon">${emojis[i]}</div>
      <div class="ts-info"><h4>${labels[i]}</h4><p>${i===currentIdx?'Current status':i<currentIdx?'Completed':'Awaiting'}</p></div>
    </div>`).join('');
}

// ==================== ADMIN ====================
function adminLogin(){
  if(document.getElementById('admin-pass').value==='admin123'){
    document.getElementById('admin-login-screen').style.display='none';
    document.getElementById('admin-dashboard').style.display='block';
    renderAdminOrders();
    startOrderPolling();
  }else{alert('Incorrect password');}
}
function toggleMenuManagement() {
  const panel = document.getElementById('menu-management-panel');
  panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
  if (panel.style.display === 'block') renderMenuAvailability();
}

function renderMenuAvailability() {
  const container = document.getElementById('menu-availability-list');
  const allItems = getAllItems();
  container.innerHTML = allItems.map(item => {
    const isAvailable = menuAvailability[item.id] !== false;
    return `
      <div style="display:flex; align-items:center; justify-content:space-between; padding:12px; border-bottom:1px solid rgba(201,144,58,.1);">
        <span><span style="font-size:1.5rem; margin-right:10px;">${item.emoji}</span> ${item.name}</span>
        <label style="display:flex; align-items:center; gap:10px;">
          <span style="font-size:.7rem; color:var(--tdim);">${isAvailable ? 'Available' : 'Sold Out'}</span>
          <input type="checkbox" ${isAvailable ? 'checked' : ''} onchange="toggleItemAvailability('${item.id}', this.checked)">
        </label>
      </div>
    `;
  }).join('');
}

function toggleItemAvailability(itemId, isAvailable) {
  menuAvailability[itemId] = isAvailable;
  localStorage.setItem('gs_menuAvailability', JSON.stringify(menuAvailability));
  renderMenuAvailability();
  buildMenu(); // refresh menu display
}
function updateOrderStatus(orderId,newStatus){
  const order=orders.find(o=>o.id===orderId);
  if(order){order.status=newStatus;localStorage.setItem('gs_orders',JSON.stringify(orders));renderAdminOrders();}
}
function renderAdminOrders(){
  const today=orders;
  const revenue=today.reduce((a,o)=>a+parseFloat(o.total),0);
  document.getElementById('ad-total-orders').textContent=today.length;
  document.getElementById('ad-revenue').textContent='£'+revenue.toFixed(2);
  document.getElementById('ad-pending').textContent=today.filter(o=>o.status==='new'||o.status==='preparing').length;
  document.getElementById('ad-delivered').textContent=today.filter(o=>o.status==='delivered').length;
  const statusLabels={new:'New Order',preparing:'Preparing',ready:'Ready',delivery:'Out for Delivery',delivered:'Delivered'};
  const list=document.getElementById('admin-orders-list');
  if(today.length===0){list.innerHTML='<p style="color:var(--tdim);text-align:center;padding:40px">No orders yet.</p>';return;}
  list.innerHTML=today.slice().reverse().map(o=>`
    <div class="order-card">
      <div class="oc-head">
        <div class="oc-id">${o.id}</div>
        <div class="oc-status ${o.status}">${statusLabels[o.status]||o.status}</div>
      </div>
      <div class="oc-items">${o.items.map(i=>`${i.name} ×${i.qty}`).join(' · ')}</div>
      <div class="oc-meta">
        <span><i class="fas fa-user"></i> <strong>${o.customer.name}</strong></span>
        <span><i class="fas fa-phone"></i> <strong>${o.customer.phone}</strong></span>
        <span>${o.type==='delivery'?'<i class="fas fa-motorcycle"></i>':'<i class="fas fa-person-walking"></i>'} <strong>${o.type}</strong></span>
        <span>£<strong>${o.total}</strong></span>
        <span><i class="fas fa-clock"></i> <strong>${o.time}</strong></span>
      </div>
      <div class="oc-actions">
        <button class="oc-btn" onclick="updateOrderStatus('${o.id}','preparing')">Preparing</button>
        <button class="oc-btn" onclick="updateOrderStatus('${o.id}','ready')">Ready</button>
        <button class="oc-btn" onclick="updateOrderStatus('${o.id}','delivery')">Out for Delivery</button>
        <button class="oc-btn" onclick="updateOrderStatus('${o.id}','delivered')">Delivered <i class="fas fa-check"></i></button>
      </div>
    </div>`).join('');
}

function startOrderPolling() {
  if (pollingInterval) clearInterval(pollingInterval);
  pollingInterval = setInterval(() => {
    const currentOrders = JSON.parse(localStorage.getItem('gs_orders') || '[]');
    if (currentOrders.length > lastOrderCount) {
      document.getElementById('new-notif').classList.add('show');
      document.getElementById('notif-sound').play();
      setTimeout(() => document.getElementById('new-notif').classList.remove('show'), 5000);
      orders = currentOrders;
      renderAdminOrders();
      lastOrderCount = currentOrders.length;
    }
  }, 10000);
}

// ==================== OWNERS ====================
const OWNERS = [
  {emoji:'👑',name:'Ahmad',role:'Owner & Founder',badge:'Founder',bio:'The driving force behind German Sizzlers. Ahmad started the business with a vision to bring authentic, quality food to Motherwell. His dedication to freshness and flavour is what sets German Sizzlers apart.', image: 'ahmad'},
  {emoji:'👩‍💼',name:'Sarah',role:'Co-Owner & Manager',badge:'Co-Founder',bio:'Sarah manages the day-to-day operations with precision and heart. From staff scheduling to customer satisfaction, she ensures every visit and delivery meets the German Sizzlers standard of excellence.', image: 'sarah'},
  {emoji:'👨‍🍳',name:'Chef Marco',role:'Head Chef',badge:'Culinary Lead',bio:'With 15+ years of kebab mastery, Chef Marco is the genius behind every perfect donner. He sources the finest German-style meat and oversees all kitchen quality standards with passion and pride.', image: 'chef-marco'},
];
function buildOwners(){
  const grid=document.getElementById('owners-grid');
  if(!grid) return;
  grid.innerHTML=OWNERS.map((o,i)=>`
    <div class="owner-card ${i===0?'focused':''}" onmouseenter="focusOwner(${i})" id="owner-${i}">
      <div class="owner-card-badge">${o.badge}</div>
      <div class="owner-avatar" style="background-image: url('/images/team/${o.image}.webp');"></div>
      <div class="owner-name">${o.name}</div>
      <div class="owner-role">${o.role}</div>
      <div class="owner-bio">${o.bio}</div>
    </div>`).join('');
}
function focusOwner(idx){
  document.querySelectorAll('.owner-card').forEach((c,i)=>{
    c.classList.remove('focused','shrunk');
    if(i===idx) c.classList.add('focused');
    else c.classList.add('shrunk');
  });
}
buildOwners();

// ==================== ORBITAL TIMELINE ====================
let orbitalInit=false;
function initOrbital(){
  if(orbitalInit) return;
  orbitalInit=true;
  const container=document.getElementById('orbital-container');
  if(!container) return;
  const radius=170;
  const nodes=TEAM_DATA.map((m,i)=>{
    const el=document.createElement('div');
    el.className='orbit-node';
    el.id='orbit-node-'+m.id;
    el.innerHTML=`<div class="orbit-dot" style="background-image: url('images/team/${m.image}.webp');"></div><div class="orbit-label">${m.name}</div><div class="orbit-popup"><div class="op-image" style="background-image: url('images/team/${m.image}.webp');"></div><div class="op-name">${m.name}</div><div class="op-role">${m.role}</div><div class="op-bio">${m.bio}</div></div>`;
    el.addEventListener('click',e=>{
      e.stopPropagation();
      if(orbitalExpanded===m.id){orbitalExpanded=null;el.classList.remove('expanded');orbitalRunning=true;}
      else{
        document.querySelectorAll('.orbit-node').forEach(n=>n.classList.remove('expanded'));
        orbitalExpanded=m.id;el.classList.add('expanded');orbitalRunning=false;
      }
    });
    container.appendChild(el);
    return {el,i};
  });
  container.addEventListener('click',()=>{
    document.querySelectorAll('.orbit-node').forEach(n=>n.classList.remove('expanded'));
    orbitalExpanded=null;orbitalRunning=true;
  });
  function animate(){
    if(orbitalRunning) orbitalAngle=(orbitalAngle+0.35)%360;
    nodes.forEach(({el,i})=>{
      const angle=((i/nodes.length)*360+orbitalAngle)*(Math.PI/180);
      const x=radius*Math.cos(angle);
      const y=radius*Math.sin(angle);
      const opacity=0.45+0.55*((1+Math.sin(angle))/2);
      const zIdx=Math.round(100+50*Math.cos(angle));
      el.style.left=`calc(50% + ${x}px)`;
      el.style.top=`calc(50% + ${y}px)`;
      el.style.opacity=orbitalExpanded===TEAM_DATA[i].id?1:opacity;
      el.style.zIndex=zIdx;
      // Popup positioning — flip if on left side
      const popup=el.querySelector('.orbit-popup');
      if(popup) popup.style.left=x<0?'auto':'50px', popup.style.right=x<0?'50px':'auto';
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// ==================== INIT ====================
updateCartUI();

// Add admin link to nav for demo
document.addEventListener('keydown',e=>{
  if(e.ctrlKey&&e.shiftKey&&e.key==='A') showPage('admin');
});