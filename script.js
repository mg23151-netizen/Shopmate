const products = [
 {id:1,name:"Everyday Comfort Sneakers",category:"Fashion",price:8900,old:10900,emoji:"👟",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",rating:"★★★★★",tag:"BEST SELLER",desc:"Lightweight everyday sneakers designed for comfort and casual style."},
 {id:2,name:"Classic Urban Backpack",category:"Fashion",price:5900,old:7200,emoji:"🎒",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",rating:"★★★★☆",tag:"POPULAR",desc:"A practical backpack for study, work and everyday travel."},
 {id:3,name:"Wireless Headphones",category:"Electronics",price:12500,old:14900,emoji:"🎧",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",rating:"★★★★★",tag:"TRENDING",desc:"Enjoy your favourite audio with a comfortable wireless design."},
 {id:4,name:"Smart Watch",category:"Electronics",price:15900,old:18900,emoji:"⌚",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",rating:"★★★★☆",tag:"NEW",desc:"A stylish smart watch concept for everyday activity and notifications."},
 {id:5,name:"Daily Glow Skincare Set",category:"Beauty",price:6800,old:7900,emoji:"🧴",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",rating:"★★★★★",tag:"SELF CARE",desc:"A simple skincare set for your daily self-care routine."},
 {id:6,name:"Classic Perfume",category:"Beauty",price:7500,old:8900,emoji:"🌸",image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",rating:"★★★★☆",tag:"FAVOURITE",desc:"A fresh fragrance option for everyday use and special occasions."},
 {id:7,name:"Minimal Desk Lamp",category:"Home",price:4200,old:5100,emoji:"💡",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",rating:"★★★★☆",tag:"SMART PICK",desc:"A clean, modern desk lamp for study and work spaces."},
 {id:8,name:"Ceramic Coffee Mug Set",category:"Home",price:3200,old:3900,emoji:"☕",image:"https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=85",rating:"★★★★★",tag:"GIFT IDEA",desc:"A matching mug set to brighten your home coffee moments."}
];
const money = n => "LKR " + Number(n).toLocaleString("en-LK");
let cart = JSON.parse(localStorage.getItem("sm_cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("sm_wishlist") || "[]");
let lastOrder = JSON.parse(localStorage.getItem("sm_lastOrder") || "null");
const $ = id => document.getElementById(id);
const payable=()=>{const sub=cart.reduce((s,i)=>s+i.price*i.qty,0);return localStorage.getItem("sm_reward")?Math.max(0,sub-500):sub;};
function save(){localStorage.setItem("sm_cart",JSON.stringify(cart));localStorage.setItem("sm_wishlist",JSON.stringify(wishlist));}
function toast(message){const t=$("toast");t.textContent=message;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2600);}
function productCard(p){
 const img=p.image?`<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.parentElement.classList.add('image-fallback')">`:"";
 return `<article class="product-card"><div class="product-image">${img}<span class="image-emoji">${p.emoji}</span><span class="product-tag">${p.tag}</span><button class="wish-btn" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p class="product-desc">${p.desc}</p><div class="product-rating">${p.rating} <span style="color:#aaa">(${Math.floor(p.id*13+18)} reviews)</span></div><div class="product-price">${money(p.price)} <small>${money(p.old)}</small></div><p class="product-desc">✓ In stock</p><button class="add-btn" data-add="${p.id}">Add to bag +</button></div></article>`;
}
function renderProducts(){
 const query=$("productSearch").value.toLowerCase().trim(),cat=$("categoryFilter").value,sort=$("sortProducts").value;
 let list=products.filter(p=>(cat==="All"||p.category===cat)&&(p.name.toLowerCase().includes(query)||p.category.toLowerCase().includes(query)||p.desc.toLowerCase().includes(query)));
 if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("productGrid").innerHTML=list.map(productCard).join("");
 $("noProducts").classList.toggle("hidden",list.length>0);
}
function renderRecommendations(){
 const last=JSON.parse(localStorage.getItem("sm_lastViewedCategory")||"null");
 let picks=last?products.filter(p=>p.category===last):products.filter(p=>[1,3,5,7].includes(p.id));
 if(picks.length<4)picks=picks.concat(products.filter(p=>!picks.includes(p))).slice(0,4);
 $("recommendationGrid").innerHTML=picks.slice(0,4).map(productCard).join("");
 $("recommendationNote").textContent=last?`Because you explored ${last}, here are ${last.toLowerCase()} picks and a few more. Demo recommendations.`:"Popular picks selected for new SHOPMATE visitors. Demo recommendations.";
}
function renderLoyalty(){
 const points=Number(localStorage.getItem("sm_points")||0);
 $("loyaltyPoints").textContent=points;
 $("loyaltyProgress").style.width=Math.min(points,100)+"%";
 $("loyaltyStatus").textContent=points>=100?"Reward unlocked! Claim your LKR 500 demo reward.":`${points} points collected · ${Math.max(0,100-points)} more points to unlock a reward`;
 $("redeemReward").disabled=points<100;
 $("redeemStatus").textContent=points>=100?"You can claim your reward":"Available at 100 points";
}

function renderCart(){
 $("cartCount").textContent=cart.reduce((s,i)=>s+i.qty,0);$("wishCount").textContent=wishlist.length;
 $("cartSubtotal").textContent=money(cart.reduce((s,i)=>s+i.price*i.qty,0));
 $("cartItems").innerHTML=cart.length?cart.map(i=>`<div class="cart-item"><div class="cart-thumb">${i.emoji}</div><div><b>${i.name}</b><small>${money(i.price)}</small><div class="qty-controls"><button data-qty="${i.id}" data-change="-1">−</button><span>${i.qty}</span><button data-qty="${i.id}" data-change="1">+</button></div></div><button class="remove-item" data-remove="${i.id}">Remove</button></div>`).join(""):'<p class="empty-state">Your bag is waiting for something lovely. 🛍️</p>';
 $("checkoutTotal").textContent=money(payable());
}
function open(id){$(id).classList.remove("hidden");document.body.style.overflow="hidden";}
function close(id){$(id).classList.add("hidden");document.body.style.overflow="";}
function handleProductGridClick(e){
 const add=e.target.closest("[data-add]");const wish=e.target.closest("[data-wish]");
 if(add){const p=products.find(x=>x.id===Number(add.dataset.add));localStorage.setItem("sm_lastViewedCategory",JSON.stringify(p.category));const found=cart.find(x=>x.id===p.id);found?found.qty++:cart.push({...p,qty:1});save();renderCart();renderRecommendations();toast(p.name+" added to your bag.");}
 if(wish){const id=Number(wish.dataset.wish);wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);save();renderProducts();renderCart();renderRecommendations();renderLoyalty();toast(wishlist.includes(id)?"Added to wishlist.":"Removed from wishlist.");}
}
$("productGrid").addEventListener("click",handleProductGridClick);
$("recommendationGrid").addEventListener("click",handleProductGridClick);
$("cartItems").addEventListener("click",e=>{
 const qty=e.target.closest("[data-qty]"),remove=e.target.closest("[data-remove]");
 if(qty){const item=cart.find(x=>x.id===Number(qty.dataset.qty));item.qty+=Number(qty.dataset.change);if(item.qty<1)cart=cart.filter(x=>x.id!==item.id);}
 if(remove)cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));save();renderCart();
});
$("productSearch").addEventListener("input",renderProducts);$("categoryFilter").addEventListener("change",renderProducts);$("sortProducts").addEventListener("change",renderProducts);
document.querySelectorAll("[data-category]").forEach(b=>b.addEventListener("click",()=>{$("categoryFilter").value=b.dataset.category;$("shop").scrollIntoView();renderProducts();}));
$("cartOpen").onclick=()=>open("cartDrawer");$("wishlistOpen").onclick=()=>{const names=wishlist.map(id=>products.find(p=>p.id===id)?.name).filter(Boolean);toast(names.length?"Wishlist: "+names.join(", "):"Your wishlist is empty.");};
$("loginOpen").onclick=()=>open("loginModal");$("reviewOpen").onclick=()=>open("reviewModal");
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>close(b.dataset.close));
document.querySelectorAll(".modal-overlay").forEach(el=>el.addEventListener("click",e=>{if(e.target===el)close(el.id)}));
$("checkoutOpen").onclick=()=>{if(!cart.length){toast("Your shopping bag is empty.");return;}close("cartDrawer");open("checkoutModal");};
$("checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();const data=new FormData(e.target);const order={id:"SM"+Math.floor(100000+Math.random()*900000),customer:data.get("customer"),address:data.get("address"),phone:data.get("phone"),payment:data.get("payment"),items:cart,total:payable(),status:"Order received"};
 lastOrder=order;localStorage.setItem("sm_lastOrder",JSON.stringify(order));const earned=Math.floor(order.total/1000);localStorage.setItem("sm_points",String(Number(localStorage.getItem("sm_points")||0)+earned));localStorage.removeItem("sm_reward");cart=[];save();renderCart();renderLoyalty();e.target.reset();close("checkoutModal");toast("Demo order placed! Your ID is "+order.id);$("trackingId").value=order.id;$("trackingResult").textContent="";$("tracking").scrollIntoView({behavior:"smooth"});
});
$("trackingForm").addEventListener("submit",e=>{e.preventDefault();const id=$("trackingId").value.trim().toUpperCase();if(lastOrder&&id===lastOrder.id){$("trackingResult").textContent=`✓ ${id} — ${lastOrder.status}. This is a simulated order tracking result.`;}else{$("trackingResult").textContent="No demo order found for this ID. Place a demo order first and use its order ID."; }});
$("loginForm").addEventListener("submit",e=>{e.preventDefault();const name=new FormData(e.target).get("user");close("loginModal");e.target.reset();toast("Welcome, "+name+"! Demo sign-in successful.");$("loginOpen").textContent="Hi, "+name.split(" ")[0];});
$("reviewForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.target);const card=document.createElement("article");card.className="review-card";const stars="★".repeat(Number(d.get("rating")))+"☆".repeat(5-Number(d.get("rating")));const star=document.createElement("div");star.className="stars";star.textContent=stars;const p=document.createElement("p");p.textContent="“"+d.get("review")+"”";const b=document.createElement("b");b.textContent=d.get("reviewer");const sm=document.createElement("small");sm.textContent="Customer review (demo)";card.append(star,p,b,sm);$("reviewGrid").prepend(card);close("reviewModal");e.target.reset();toast("Thank you for your feedback!");});
$("contactForm").addEventListener("submit",e=>{e.preventDefault();e.target.reset();toast("Thank you! Your demo inquiry has been recorded on this page.");});
$("newsletterForm").addEventListener("submit",e=>{e.preventDefault();e.target.reset();toast("Thank you for subscribing (demo)!");});
$("redeemReward").onclick=()=>{const points=Number(localStorage.getItem("sm_points")||0);if(localStorage.getItem("sm_reward"))toast("A reward is already waiting for your next order.");else if(points>=100){localStorage.setItem("sm_reward","1");localStorage.setItem("sm_points",String(points-100));renderLoyalty();renderCart();toast("LKR 500 off will apply to your next demo order.");}else toast("Collect 100 points to unlock your reward.");};
$("shareWebsite").onclick=()=>{const data={title:"SHOPMATE | Smart Social Shopping",text:"Discover products, group deals and rewards at SHOPMATE.",url:location.href};if(navigator.share)navigator.share(data).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(data.url).then(()=>toast("SHOPMATE link copied!"));else toast(data.url);};
$("shareGroup").onclick=()=>{const msg="Join me on SHOPMATE for our group shopping deals! Shop smart. Shop together.";if(navigator.share)navigator.share({title:"SHOPMATE Group Deal",text:msg}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(msg).then(()=>toast("Group deal invitation copied!")).catch(()=>toast(msg));else toast(msg);};
$("menuToggle").onclick=()=>$("mainNav").classList.toggle("open");
$("mainNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));
$("year").textContent=new Date().getFullYear();
$("chatToggle").onclick=()=>$("chatPanel").classList.toggle("hidden");$("chatClose").onclick=()=>$("chatPanel").classList.add("hidden");
function botReply(q){const s=q.toLowerCase();if(s.includes("group"))return "Choose a group deal, invite your friends and unlock the special group price when the target is reached. This is a demo feature.";if(s.includes("payment"))return "Our checkout demo shows Cash on Delivery, card, online banking and digital wallet options. No real payment is processed.";if(s.includes("contact"))return "You can contact our proposed team at Sejinthanseji@gmail.com or +94 76 408 2186. See the Contact section.";if(s.includes("track"))return "After placing a demo order, use the order ID shown in the confirmation message in the Track Your Order section.";if(s.includes("product")||s.includes("shop"))return "Browse the Shop section, search for a product or filter by category. Add products to your shopping bag.";return "Thanks for your question! Please explore our FAQ and Contact sections. This is a basic demo assistant."; }
function sendChat(q){const box=$("chatMessages");const u=document.createElement("p");u.className="user-message";u.textContent=q;box.append(u);const b=document.createElement("p");b.className="bot-message";b.textContent=botReply(q);box.append(b);box.scrollTop=box.scrollHeight;}
$("chatForm").addEventListener("submit",e=>{e.preventDefault();const q=$("chatInput").value.trim();if(q){sendChat(q);$("chatInput").value="";}});
document.querySelectorAll("[data-chat]").forEach(b=>b.onclick=()=>sendChat(b.dataset.chat));
renderProducts();renderCart();renderRecommendations();renderLoyalty();
