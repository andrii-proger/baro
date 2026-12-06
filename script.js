const products=[
{name:'Пальто класичного крою',category:'Пальта',price:2890,old:3290,img:'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=700&q=80',tag:'NEW'},
{name:'Жакет базовий',category:'Жакети',price:1790,img:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80'},
{name:'Джинси прямого крою',category:'Джинси',price:1490,img:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80'},
{name:'Кардиган м’який',category:'Кардигани',price:1390,img:'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=700&q=80'},
{name:'Пальто oversize',category:'Пальта',price:3190,img:'https://images.unsplash.com/photo-1548624149-f1b4e3c6a3f2?auto=format&fit=crop&w=700&q=80'},
{name:'Жакет вільного крою',category:'Жакети',price:1890,img:'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=700&q=80'},
{name:'Джинси wide leg',category:'Джинси',price:1590,img:'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?auto=format&fit=crop&w=700&q=80'},
{name:'Кардиган на ґудзиках',category:'Кардигани',price:1290,img:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80'}
];
let filter='Усі',cart=[];
function renderProducts(){const q=document.getElementById('search').value.toLowerCase();const list=products.map((p,i)=>({...p,i})).filter(p=>(filter==='Усі'||p.category===filter)&&p.name.toLowerCase().includes(q));document.getElementById('products').innerHTML=list.map(p=>`<article class="product"><div class="product-photo"><img src="${p.img}" alt="${p.name}">${p.tag?`<span class="tag">${p.tag}</span>`:''}<button class="add" onclick="addToCart(${p.i})">Додати в кошик +</button></div><h3>${p.name}</h3><div class="price">${p.price.toLocaleString('uk-UA')} грн ${p.old?`<span class="old">${p.old} грн</span>`:''}</div></article>`).join('')||'<p>Нічого не знайдено.</p>'}
function setFilter(v){filter=v;document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b.textContent===v));renderProducts()}
function addToCart(i){cart.push(products[i]);document.getElementById('cart-count').textContent=cart.length;renderCart();toast('Додано до кошика')}
function renderCart(){const el=document.getElementById('cart-items');el.innerHTML=cart.length?cart.map((p,i)=>`<div class="cartitem"><img src="${p.img}" alt=""><div style="flex:1"><strong>${p.name}</strong><br><small>${p.price.toLocaleString('uk-UA')} грн</small><br><button style="border:0;background:none;padding:8px 0;color:#777;font-size:11px" onclick="removeItem(${i})">Видалити</button></div></div>`).join(''):'<p class="empty">Твій кошик поки порожній.</p>';document.getElementById('cart-total').textContent=cart.reduce((s,p)=>s+p.price,0).toLocaleString('uk-UA')+' грн'}
function removeItem(i){cart.splice(i,1);document.getElementById('cart-count').textContent=cart.length;renderCart()}
function toggleCart(){document.getElementById('drawer').classList.toggle('open')}
let toastTimer;function toast(t){const el=document.getElementById('toast');el.textContent=t;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2300)}
renderProducts();renderCart();

const menuToggle=document.getElementById('menu-toggle');
const mainNav=document.getElementById('main-nav');
function closeMobileMenu(){
  if(!menuToggle||!mainNav)return;
  mainNav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded','false');
  menuToggle.setAttribute('aria-label','Відкрити меню');
  menuToggle.textContent='☰';
}
if(menuToggle&&mainNav){
  menuToggle.addEventListener('click',()=>{
    const isOpen=mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded',String(isOpen));
    menuToggle.setAttribute('aria-label',isOpen?'Закрити меню':'Відкрити меню');
    menuToggle.textContent=isOpen?'×':'☰';
  });
  mainNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMobileMenu));
  document.addEventListener('click',event=>{
    if(!mainNav.contains(event.target)&&!menuToggle.contains(event.target))closeMobileMenu();
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape')closeMobileMenu();
  });
  window.addEventListener('resize',()=>{
    if(window.innerWidth>800)closeMobileMenu();
  });
}
