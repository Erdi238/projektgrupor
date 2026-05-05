/* ===== Luxe Living — shared JS ===== */

const U = (id, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const PRODUCTS = [
  { id:1, name:"Heritage Tote", cat:"bags", price:1890, img:U("photo-1584917865442-de89df76afd3"), desc:"Hand-finished calfskin tote with the signature gold-tone clasp." },
  { id:2, name:"Marbled Silk Scarf", cat:"women", price:420, img:U("photo-1601924994987-69e26d50dc26"), desc:"Hand-rolled silk twill, printed in a heritage Italian atelier." },
  { id:3, name:"Tailored Wool Coat", cat:"women", price:2650, img:U("photo-1539533018447-63fcce2678e3"), desc:"Double-breasted, fully canvassed coat in pure virgin wool." },
  { id:4, name:"Crested Loafers", cat:"men", price:790, img:U("photo-1614252369475-531eba835eb1"), desc:"Polished calfskin loafers with the house metal crest." },
  { id:5, name:"Cashmere Crewneck", cat:"men", price:980, img:U("photo-1620799140408-edc6dcb6d633"), desc:"12-ply Mongolian cashmere, knit in Scotland." },
  { id:6, name:"Eternity Bracelet", cat:"jewelry", price:3450, img:U("photo-1611591437281-460bfbe1220a"), desc:"18k yellow gold bracelet with pavé brilliant-cut diamonds." },
  { id:7, name:"Bouclé Mini Bag", cat:"bags", price:2290, img:U("photo-1548036328-c9fa89d128fa"), desc:"Wool-bouclé top-handle bag with leather lining." },
  { id:8, name:"Pearl Drop Earrings", cat:"jewelry", price:1180, img:U("photo-1535632787350-4e68ef0ac584"), desc:"South Sea pearls suspended from white-gold settings." },
  { id:9, name:"Velvet Evening Dress", cat:"women", price:3890, img:U("photo-1566174053879-31528523f8ae"), desc:"Floor-length silk velvet gown, cut on the bias." },
  { id:10, name:"Suede Chelsea Boots", cat:"men", price:1090, img:U("photo-1638247025967-b4e38f787b76"), desc:"Italian suede boots with hand-stitched leather sole." },
  { id:11, name:"Signet Ring", cat:"jewelry", price:2150, img:U("photo-1605100804763-247f67b3557e"), desc:"Solid 18k gold signet, hand-engraved to order." },
  { id:12, name:"Crocodile Wallet", cat:"bags", price:2890, img:U("photo-1627123424574-724758594e93"), desc:"Glazed alligator bifold." },
  { id:13, name:"Linen Throw", cat:"home", price:380, img:U("photo-1522771739844-6a9f6d5f14af"), desc:"Stonewashed Belgian linen throw in warm sand." },
  { id:14, name:"Hand-Blown Vase", cat:"home", price:540, img:U("photo-1493106641515-6b5631de4bb9"), desc:"Sculpted Murano glass vase, signed by the artisan." },
  { id:15, name:"Ceramic Tea Set", cat:"home", price:690, img:U("photo-1610701596007-11502861dcfa"), desc:"Six-piece porcelain set with brushed-gold rims." },
  { id:16, name:"Leather Belt", cat:"men", price:490, img:U("photo-1624222247344-550fb60583dc"), desc:"Saddle-stitched calfskin belt with palladium buckle." },
];

const fmt = n => "£" + n.toLocaleString("en-GB");
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];

const state = {
  cart: JSON.parse(localStorage.getItem("ll_cart") || "[]"),
  wish: JSON.parse(localStorage.getItem("ll_wish") || "[]"),
};
const persist = () => {
  localStorage.setItem("ll_cart", JSON.stringify(state.cart));
  localStorage.setItem("ll_wish", JSON.stringify(state.wish));
};

const Auth = {
  current(){ try { return JSON.parse(localStorage.getItem("ll_user") || "null"); } catch { return null; } },
  users(){ try { return JSON.parse(localStorage.getItem("ll_users") || "[]"); } catch { return []; } },
  saveUsers(arr){ localStorage.setItem("ll_users", JSON.stringify(arr)); },
  signup(email, password){
    email = (email||"").trim().toLowerCase();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid email");
    if((password||"").length < 6) throw new Error("Password must be at least 6 characters");
    const users = Auth.users();
    if(users.some(u => u.email === email)) throw new Error("An account already exists for this email");
    users.push({ email, password });
    Auth.saveUsers(users);
    localStorage.setItem("ll_user", JSON.stringify({ email }));
  },
  signin(email, password){
    email = (email||"").trim().toLowerCase();
    const user = Auth.users().find(u => u.email === email && u.password === password);
    if(!user) throw new Error("Incorrect email or password");
    localStorage.setItem("ll_user", JSON.stringify({ email }));
  },
  signout(){ localStorage.removeItem("ll_user"); },
};

let toastT;
function toast(msg){
  let t = $("#toast");
  if(!t){ t = document.createElement("div"); t.id="toast"; t.className="toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(()=>t.classList.remove("show"), 2200);
}

const NAV = [
  { href:"women.html", label:"Women" },
  { href:"men.html", label:"Men" },
  { href:"bags.html", label:"Bags" },
  { href:"jewelry.html", label:"Jewelry" },
  { href:"home.html", label:"Home" },
  { href:"stories.html", label:"Stories" },
];
const ANN = [
  "Complimentary delivery on all orders",
  "Discover the new Spring Collection",
  "Sign in to enjoy exclusive member benefits",
];

function injectChrome(){
  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  const headerHTML = `
    <div class="announcement">
      <button class="ann-arrow" data-ann="-1" aria-label="Previous">‹</button>
      <div class="ann-track" id="annTrack">
        ${ANN.map((t,i)=>`<span class="${i===0?'active':''}">${t}</span>`).join("")}
      </div>
      <button class="ann-arrow" data-ann="1" aria-label="Next">›</button>
    </div>
    <header class="header" id="header">
      <div class="header-inner">
        <nav class="nav-desktop">
          ${NAV.map(n=>`<a href="${n.href}" class="${page===n.href?'active':''}">${n.label}</a>`).join("")}
        </nav>
        <button class="icon-btn" id="menuBtn" aria-label="Menu"><span></span><span></span><span></span></button>
        <a href="index.html" class="brand">LUXE LIVING</a>
        <div class="header-actions">
          <a href="auth.html" class="icon-btn" aria-label="Account">${Auth.current() ? "♛" : "♢"}</a>
          <button class="icon-btn" id="wishBtn" aria-label="Wishlist">♡<span class="badge" id="wishCount">0</span></button>
          <button class="icon-btn" id="cartBtn" aria-label="Bag">◇<span class="badge" id="cartCount">0</span></button>
        </div>
      </div>
    </header>
  `;

  const drawersHTML = `
    <div class="backdrop" id="backdrop"></div>
    <aside class="drawer" id="menuDrawer">
      <div class="drawer-head"><span>Menu</span><button class="close-btn" data-close>×</button></div>
      <nav class="drawer-nav">
        ${NAV.map(n=>`<a href="${n.href}">${n.label}</a>`).join("")}
        <a href="auth.html">Account</a>
      </nav>
    </aside>
    <aside class="drawer right" id="cartDrawer">
      <div class="drawer-head"><span>Shopping Bag</span><button class="close-btn" data-close>×</button></div>
      <div class="cart-body" id="cartBody"></div>
      <div class="cart-foot">
        <div class="cart-total"><span>Total</span><span id="cartTotal">£0</span></div>
        <button class="btn btn-dark full">Checkout</button>
      </div>
    </aside>
    <aside class="drawer right" id="wishDrawer">
      <div class="drawer-head"><span>Wishlist</span><button class="close-btn" data-close>×</button></div>
      <div class="cart-body" id="wishBody"></div>
    </aside>
  `;

  const footerHTML = `
    <footer class="footer">
      <div class="foot-cols">
        <div><h4>Client Services</h4><a href="#">Contact us</a><a href="#">Order tracking</a><a href="#">Returns</a><a href="#">FAQ</a></div>
        <div><h4>The House</h4><a href="#">About</a><a href="#">Sustainability</a><a href="#">Careers</a><a href="#">Press</a></div>
        <div><h4>Legal</h4><a href="#">Privacy</a><a href="#">Cookies</a><a href="#">Terms</a></div>
        <div><h4>Country</h4><select><option>United Kingdom (£)</option><option>United States ($)</option><option>France (€)</option><option>Japan (¥)</option></select></div>
      </div>
      <div class="foot-bottom">
        <span>© <span id="year"></span> Luxe Living. All rights reserved.</span>
        <span class="brand-mini">LUXE LIVING</span>
      </div>
    </footer>
  `;

  document.body.insertAdjacentHTML("afterbegin", headerHTML);
  document.body.insertAdjacentHTML("beforeend", drawersHTML);
  document.body.insertAdjacentHTML("beforeend", footerHTML);
  $("#year").textContent = new Date().getFullYear();

  const backdrop = $("#backdrop");
  const closeAll = ()=>{ $$(".drawer.open").forEach(d=>d.classList.remove("open")); backdrop.classList.remove("open"); document.body.style.overflow=""; };
  const open = id => { $("#"+id).classList.add("open"); backdrop.classList.add("open"); document.body.style.overflow="hidden"; };
  backdrop.addEventListener("click", closeAll);
  document.addEventListener("keydown", e => { if(e.key==="Escape") closeAll(); });
  $$("[data-close]").forEach(b=>b.addEventListener("click", closeAll));
  $("#menuBtn").addEventListener("click", ()=>open("menuDrawer"));
  $("#cartBtn").addEventListener("click", ()=>{ renderCart(); open("cartDrawer"); });
  $("#wishBtn").addEventListener("click", ()=>{ renderWish(); open("wishDrawer"); });

  let lastY = 0;
  window.addEventListener("scroll", ()=>{
    const y = window.scrollY, h = $("#header");
    if(y > lastY && y > 120) h.classList.add("hide"); else h.classList.remove("hide");
    lastY = y;
  });

  const annSpans = $$("#annTrack span");
  let annI = 0;
  const showAnn = i => { annI=(i+annSpans.length)%annSpans.length; annSpans.forEach((s,k)=>s.classList.toggle("active", k===annI)); };
  setInterval(()=>showAnn(annI+1), 4500);
  $$(".ann-arrow").forEach(b=>b.addEventListener("click", ()=>showAnn(annI + +b.dataset.ann)));

  updateCounts();
}

function addToCart(id, qty=1){
  const p = PRODUCTS.find(x=>x.id===id); if(!p) return;
  const ex = state.cart.find(i=>i.id===id);
  if(ex) ex.qty += qty; else state.cart.push({id, qty});
  persist(); updateCounts(); toast(`${p.name} added to bag`);
}
function removeFromCart(id){ state.cart = state.cart.filter(i=>i.id!==id); persist(); updateCounts(); renderCart(); }
function changeQty(id, d){
  const it = state.cart.find(i=>i.id===id); if(!it) return;
  it.qty += d; if(it.qty<=0) return removeFromCart(id);
  persist(); updateCounts(); renderCart();
}
function toggleWish(id){
  const i = state.wish.indexOf(id);
  if(i>-1){ state.wish.splice(i,1); toast("Removed from wishlist"); }
  else { state.wish.push(id); toast("Added to wishlist"); }
  persist(); updateCounts();
  $$(`.p-icon[data-wish="${id}"]`).forEach(b=>b.classList.toggle("active", state.wish.includes(id)));
}
function updateCounts(){
  const c = $("#cartCount"), w = $("#wishCount");
  if(c) c.textContent = state.cart.reduce((s,i)=>s+i.qty,0);
  if(w) w.textContent = state.wish.length;
}
function renderCart(){
  const body = $("#cartBody"); if(!body) return;
  if(!state.cart.length){
    body.innerHTML = `<div class="cart-empty">Your bag is empty.</div>`;
    $("#cartTotal").textContent = fmt(0); return;
  }
  body.innerHTML = state.cart.map(i=>{
    const p = PRODUCTS.find(x=>x.id===i.id);
    return `<div class="cart-item">
      <div class="cart-thumb"><img src="${p.img}" alt="${p.name}"></div>
      <div class="cart-info">
        <div class="p-cat">${p.cat}</div>
        <h5>${p.name}</h5>
        <div class="qty"><button data-q="-1" data-id="${p.id}">−</button><span>${i.qty}</span><button data-q="1" data-id="${p.id}">+</button></div>
        <button class="cart-remove" data-rm="${p.id}">Remove</button>
      </div>
      <div>${fmt(p.price * i.qty)}</div>
    </div>`;
  }).join("");
  $("#cartTotal").textContent = fmt(state.cart.reduce((s,i)=>s + PRODUCTS.find(p=>p.id===i.id).price * i.qty, 0));
  body.onclick = e => {
    if(e.target.dataset.q) changeQty(+e.target.dataset.id, +e.target.dataset.q);
    if(e.target.dataset.rm) removeFromCart(+e.target.dataset.rm);
  };
}
function renderWish(){
  const body = $("#wishBody"); if(!body) return;
  if(!state.wish.length){ body.innerHTML = `<div class="cart-empty">Your wishlist is empty.</div>`; return; }
  body.innerHTML = state.wish.map(id=>{
    const p = PRODUCTS.find(x=>x.id===id);
    return `<div class="cart-item">
      <div class="cart-thumb"><img src="${p.img}" alt="${p.name}"></div>
      <div class="cart-info">
        <div class="p-cat">${p.cat}</div>
        <h5>${p.name}</h5>
        <button class="cart-remove" data-wadd="${p.id}">Add to bag</button>
        <button class="cart-remove" data-wrm="${p.id}">Remove</button>
      </div>
      <div>${fmt(p.price)}</div>
    </div>`;
  }).join("");
  body.onclick = e => {
    if(e.target.dataset.wadd) addToCart(+e.target.dataset.wadd);
    if(e.target.dataset.wrm){ toggleWish(+e.target.dataset.wrm); renderWish(); }
  };
}

function renderProductGrid(targetSel, filter){
  const grid = $(targetSel); if(!grid) return;
  const list = filter ? PRODUCTS.filter(p=>p.cat===filter) : PRODUCTS;
  grid.innerHTML = list.map(p=>`
    <div class="product">
      <div class="product-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <div class="product-actions">
          <button class="p-icon ${state.wish.includes(p.id)?'active':''}" data-wish="${p.id}" aria-label="Wishlist">♡</button>
        </div>
        <button class="p-quick" data-add="${p.id}">Add to bag</button>
      </div>
      <div class="p-cat">${p.cat}</div>
      <h4>${p.name}</h4>
      <div class="p-price">${fmt(p.price)}</div>
    </div>
  `).join("");
  grid.onclick = e => {
    const t = e.target;
    if(t.dataset.add) addToCart(+t.dataset.add);
    if(t.dataset.wish){ toggleWish(+t.dataset.wish); }
  };
}

document.addEventListener("DOMContentLoaded", injectChrome);




