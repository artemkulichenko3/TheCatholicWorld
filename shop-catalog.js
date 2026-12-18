/* The Catholic World — storefront catalog v55. No payment processor is connected. */
'use strict';
const SHOP_PRODUCTS = [
  {id:'ultimate', image:'ultimate.svg', price:79.99, group:'Digital collections', preorder:true, featured:true,
   name:'The Ultimate Catholic Collection',
   subtitle:'All four digital collections in one package',
   description:'One complete digital library: spoken prayers, sung prayers and sacred chants, spiritual audio teachings, and inspirational faith-story videos. The personal guidance service and real candle are not included.',
   inclusions:['Spoken Catholic Prayers Collection','Sung Prayers & Sacred Chants','Spiritual Teachings Audio Collection','Inspirational Faith Stories Video Collection'],
   comparison:114.96},
  {id:'spoken', image:'audio.jpg', price:19.99, release:100, group:'Digital collections',preorder:true,
   name:'Spoken Catholic Prayers Collection',
   subtitle:'Prayerful narration · A digital audio collection',
   description:'A collection of Catholic prayers read aloud with a calm, warm voice. Suitable for morning and evening reflection, quiet moments and personal prayer. The final recording list and release date will be confirmed before payments open.',
   inclusions:['Calm, expressive spoken prayers','Digital audio for personal listening','The available languages will be confirmed before release']},
  {id:'sung', image:'chant.jpg', price:24.99, release:100, group:'Digital collections',preorder:true,
   name:'Sung Prayers & Sacred Chants',
   subtitle:'Sung prayers, Gregorian chant and sacred hymns',
   description:'A collection of sung Catholic prayers and sacred chants, featuring reverberant choral performances inspired by the atmosphere of a great cathedral. The final recordings and track list will be confirmed before payments open.',
   inclusions:['Sung prayers and Gregorian chant','Reverberant choir sound','Downloadable digital audio']},
  {id:'teachings', image:'teachings.svg', price:29.99, release:100, group:'Digital collections',preorder:true,
   name:'Spiritual Teachings Audio Collection',
   subtitle:'Spoken reflections on faith, love and forgiveness',
   description:'Thoughtful audio reflections about faith, hope, mercy, forgiveness and the challenges of daily life. Designed for attentive listening and quiet reflection, not as a substitute for personal pastoral care.',
   inclusions:['Spoken spiritual reflections','Themes of faith, love and forgiveness','Downloadable digital audio']},
  {id:'stories', image:'stories.svg', price:39.99, release:170, group:'Digital collections',preorder:true,
   name:'Inspirational Faith Stories Video Collection',
   subtitle:'Cinematic stories with meaningful lessons',
   description:'A collection of short, emotionally engaging video stories exploring compassion, hope, sacrifice and faith. Each story combines cinematic imagery with a meaningful message. The full film list and release date will be confirmed before payments open.',
   inclusions:['Inspirational short video stories','Cinematic imagery and sound','Downloadable digital video']},
  {id:'candle', image:'real-candle.jpg', price:4.99, group:'Personal services',preorder:false,
   name:'Light a Real Candle',
   subtitle:'A real candle for your personal prayer intention',
   description:'Share your prayer intention for a real candle-lighting service. Payment covers the physical candle and the service of lighting it, never a promised spiritual result. Order intake and fulfillment details will be confirmed before checkout opens.',
   inclusions:['One real candle-lighting service','A private prayer intention','Fulfillment details confirmed before checkout']},
  {id:'guidance', image:'support.jpg', price:29.99, group:'Personal services',preorder:false,
   name:'Personal Spiritual Guidance & Prayer',
   subtitle:'A personal audio response and an individual prayer',
   description:'Describe the situation you are facing. Receive a personal audio response with spiritual encouragement and guidance prepared in consultation with a Catholic priest, together with an individual spoken prayer. The finished material is narrated audio, not a recording of the priest speaking. This service is not confession or emergency counseling.',
   inclusions:['Personal response to your situation','Guidance prepared in consultation with a priest','One individually written spoken prayer','Private digital delivery']}
];
const SHOP_CATEGORIES=['All products','Digital collections','Personal services'];
let shopCategory='All products';
let bag=[];
const shop$=id=>document.getElementById(id);
const shopModal=shop$('modal');
let shopOpen=null;
try{bag=JSON.parse(localStorage.getItem('tcwPreviewBagV55')||'[]').filter(id=>SHOP_PRODUCTS.some(p=>p.id===id))}catch(e){}
function shopText(text){return window.tcwI18n ? window.tcwI18n.translate(text):text}
function shopMoney(n){return '$'+n.toFixed(2)}
function priceDetail(p){
  if(p.comparison){return `<div class="futurePrice">${shopText('Individual collection total')}: <s>${shopMoney(p.comparison)}</s></div><span class="saving">${shopText('Bundle savings')}: ${shopMoney(p.comparison-p.price)} (30%)</span>`}
  if(p.release){return `<div class="futurePrice">${shopText('Planned release price')}: ${shopMoney(p.release)}</div>`}
  return '';
}
function shopPrice(p){return `<div class="price">${shopMoney(p.price)} <small>USD</small></div>${priceDetail(p)}`}
function shopCta(p){return p.preorder?'Pre-order now':'Order now'}
function shopRender(){
 const q=shop$('search').value.toLocaleLowerCase().trim();
 let items=SHOP_PRODUCTS.filter(p=>(shopCategory==='All products'||p.group===shopCategory)&&
  [p.name,p.subtitle,p.description,shopText(p.name),shopText(p.subtitle),shopText(p.description)].join(' ').toLocaleLowerCase().includes(q));
 const sort=shop$('sort').value;
 if(sort!=='default')items.sort((a,b)=>(a.price-b.price)*(sort==='low'?1:-1));
 shop$('heading').textContent=shopCategory;
 shop$('count').textContent=items.length+' '+(items.length===1?'product':'products');
 shop$('grid').innerHTML=items.map(p=>`<article class="card ${p.featured?'featured':''}" data-product="${p.id}">
  <div class="photo" role="button" tabindex="0" onclick="shopDetails('${p.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();shopDetails('${p.id}')}">
   <img src="${p.image}" alt="${p.name}" loading="lazy">
  </div><div class="info"><span class="tag">${p.featured?'BEST VALUE':p.preorder?'SPECIAL PRE-ORDER':'PERSONAL SERVICE'}</span>
   <div class="category">${p.group}</div><h3>${p.name}</h3><p>${p.subtitle}</p>${shopPrice(p)}</div>
  <div class="actions"><button class="primary" onclick="shopOrder('${p.id}')">${shopCta(p)}</button>
   <button class="description" onclick="shopDetails('${p.id}')">View full description →</button>
  </div></article>`).join('')||'<p>No matching products.</p>';
}
function shopChoose(cat){shopCategory=cat;document.querySelectorAll('[data-cat]').forEach(b=>b.classList.toggle('active',b.dataset.cat===cat));shopRender()}
function shopShow(html,purchaseId=null,view=null){
 shopOpen=view;
 shop$('content').innerHTML=html;
 const bar=shop$('purchaseBar');
 const p=SHOP_PRODUCTS.find(x=>x.id===purchaseId);
 bar.hidden=!p;
 bar.innerHTML=p?`<div class="barPrice">${shopMoney(p.price)}<small>USD</small></div><button class="primary" onclick="shopOrder('${p.id}')">${shopCta(p)}</button>`:'';
 if(!shopModal.open)shopModal.showModal();
 shop$('content').scrollTop=0;
}
function shopDetails(id){
 const p=SHOP_PRODUCTS.find(x=>x.id===id);if(!p)return;
 const notes=p.inclusions.map(s=>`<li>${s}</li>`).join('');
 const exclusions=p.id==='ultimate'?`<p class="exclusions"><strong>Not included:</strong> Light a Real Candle; Personal Spiritual Guidance & Prayer.</p>`:'';
 const release=p.preorder?'<p class="caution">Release dates and pre-order terms will be confirmed before checkout opens.</p>':'';
 shopShow(`<img src="${p.image}" alt="${p.name}"><div class="category">${p.group}</div><h2>${p.name}</h2><p class="shopLead">${p.subtitle}</p><p>${p.description}</p>
 <h3>What is included</h3><ul class="shopIncludes">${notes}</ul>${exclusions}${release}
 <div class="modalPrice">${shopPrice(p)}</div><p class="caution">Checkout is not available yet. No payment or order will be created.</p>`,id,{type:'details',id});
}
function shopOrder(id){
 const p=SHOP_PRODUCTS.find(x=>x.id===id);if(!p)return;
 let service='';
 if(id==='candle')service='<p>Order form preview</p><label>Your name<input disabled placeholder="Your name"></label><label>Prayer intention<textarea disabled placeholder="Your intention"></textarea></label><label>Email<input disabled type="email" placeholder="Your email"></label>';
 if(id==='guidance')service='<p>Order form preview</p><label>Your name<input disabled placeholder="Your name"></label><label>Your situation<textarea disabled placeholder="Describe your situation"></textarea></label><label>Your language<input disabled placeholder="Preferred language"></label><label>Email<input disabled type="email" placeholder="Your email"></label>';
 shopShow(`<h2>${p.name}</h2><div class="modalPrice">${shopPrice(p)}</div>${service}<p>Checkout is not available yet. No payment or order will be created.</p>
 <button class="primary" onclick="shopAdd('${p.id}')">Save to preview bag</button>
 <button class="description" onclick="shopDetails('${p.id}')">View full description</button>`,null,{type:'order',id});
}
function shopUpdateBag(){shop$('cart').textContent='Bag ('+bag.length+')';try{localStorage.setItem('tcwPreviewBagV55',JSON.stringify(bag))}catch(e){}}
function shopAdd(id){if(!bag.includes(id))bag.push(id);shopUpdateBag();shopCart()}
function shopRemove(id){bag=bag.filter(x=>x!==id);shopUpdateBag();shopCart()}
function shopCart(){
 const rows=bag.map(id=>SHOP_PRODUCTS.find(p=>p.id===id)).filter(Boolean);
 shopShow('<h2>Your preview bag</h2>'+(rows.length?rows.map(p=>`<div class="cartrow"><span>${p.name}<br>${shopMoney(p.price)}</span><button onclick="shopRemove('${p.id}')">Remove</button></div>`).join('')+
 `<h3>Estimated total: ${shopMoney(rows.reduce((s,p)=>s+p.price,0))}</h3>`:'<p>Your bag is empty.</p>')+
 '<p>Checkout is not available yet. No order or payment is created.</p>',null,{type:'cart'});
}
window.shopDetails=shopDetails;
window.shopOrder=shopOrder;
window.shopAdd=shopAdd;
window.shopRemove=shopRemove;
function shopRefreshModal(){
 if(!shopModal.open||!shopOpen)return;
 if(shopOpen.type==='details')shopDetails(shopOpen.id);
 else if(shopOpen.type==='order')shopOrder(shopOpen.id);
 else shopCart();
}
window.addEventListener('tcw:languagechange',()=>{shopRender();shopUpdateBag();shopRefreshModal()});
document.querySelectorAll('[data-cat]').forEach(b=>b.addEventListener('click',()=>shopChoose(b.dataset.cat)));
shop$('search').addEventListener('input',shopRender);
shop$('sort').addEventListener('change',shopRender);
shop$('cart').addEventListener('click',shopCart);
shop$('theme').addEventListener('click',()=>{const r=document.documentElement;r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('tcwShopTheme',r.dataset.theme)}catch(e){}});
shopUpdateBag();shopRender();
