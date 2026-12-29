const products = window.BM3DIFY_PRODUCTS || [];
const config = window.BM3DIFY_CONFIG || {};
const cart = [];
const money = n => "₹" + Number(n).toLocaleString("en-IN");
const grid = document.getElementById("productGrid");
const toast = document.getElementById("toast");
function notify(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2200)}
function renderProducts(filter="all"){
  grid.innerHTML="";
  products.filter(p=>filter==="all"||p.category===filter).forEach(p=>{
    const card=document.createElement("article");card.className="product-card";
    card.innerHTML=`<div class="product-visual"><span class="product-tag">${p.tag}</span><div class="product-art" aria-hidden="true">${p.symbol}</div></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.description}</p></div><span class="product-price">${money(p.price)}</span></div><button class="add-button" type="button">Add to bag +</button>`;
    card.querySelector("button").addEventListener("click",()=>addToCart(p.id));grid.appendChild(card);
  });
}
function addToCart(id){const p=products.find(x=>x.id===id);if(!p)return;const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({...p,qty:1});renderCart();notify(`${p.name} added to your bag`)}
function renderCart(){
  const count=cart.reduce((s,p)=>s+p.qty,0),total=cart.reduce((s,p)=>s+p.price*p.qty,0);
  document.getElementById("cartCount").textContent=count;document.getElementById("drawerCount").textContent=`(${count})`;document.getElementById("cartSubtotal").textContent=money(total);
  const box=document.getElementById("cartItems");box.innerHTML="";
  if(!cart.length){box.innerHTML='<p class="empty-bag">Your bag is waiting for something lovely.</p>';return}
  cart.forEach(p=>{const row=document.createElement("div");row.className="cart-line";row.innerHTML=`<div><b>${p.name}</b><small>${money(p.price)} × ${p.qty}</small></div><div><b>${money(p.price*p.qty)}</b><br><button class="remove-item">Remove</button></div>`;row.querySelector("button").addEventListener("click",()=>{cart.splice(cart.findIndex(x=>x.id===p.id),1);renderCart()});box.appendChild(row)});
}
function openCart(){document.getElementById("cartOverlay").classList.add("open");document.getElementById("cartOverlay").setAttribute("aria-hidden","false")}
function closeCart(){document.getElementById("cartOverlay").classList.remove("open");document.getElementById("cartOverlay").setAttribute("aria-hidden","true")}
document.getElementById("cartOpen").addEventListener("click",openCart);document.getElementById("cartClose").addEventListener("click",closeCart);
document.getElementById("cartOverlay").addEventListener("click",e=>{if(e.target.id==="cartOverlay")closeCart()});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)}));
document.getElementById("checkoutButton").addEventListener("click",()=>{
  if(!cart.length){notify("Your bag is empty");return}
  const number=(config.whatsappNumber||"").replace(/\D/g,"");
  if(!number||number.includes("XXXXXXXXXX")){notify("Add your WhatsApp number in config.js first");return}
  const lines=cart.map(p=>`${p.name} × ${p.qty} — ${money(p.price*p.qty)}`).join("\n");
  const total=cart.reduce((s,p)=>s+p.price*p.qty,0);
  const message=`Hello BM3Dify! I'd like to enquire about:\n${lines}\nEstimated subtotal: ${money(total)}\nPlease confirm availability, delivery and final price.`;
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.getElementById("mainNav");nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",nav.classList.contains("open"))});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
const wa=(config.whatsappNumber||"").replace(/\D/g,"");if(wa&&!wa.includes("XXXXXXXXXX"))document.getElementById("whatsappLink").href=`https://wa.me/${wa}`;else document.getElementById("whatsappLink").href="#contact";
const email=config.email||"hello@bm3dify.com";document.getElementById("emailLink").href=`mailto:${email}`;
const insta=config.instagramUrl||"#";document.getElementById("instagramLink").href=insta;document.getElementById("footerInstagram").href=insta;
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();