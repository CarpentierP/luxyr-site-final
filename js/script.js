// Luxyr - script.js
document.addEventListener('DOMContentLoaded', function(){
  // Theme handling
  const themeToggle = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('luxyr_theme');
  if(saved){ document.documentElement.setAttribute('data-theme', saved); }
  else {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  }
  function updateToggle(){
    if(!themeToggle) return;
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    themeToggle.textContent = cur === 'dark' ? '☀️' : '🌙';
  }
  updateToggle();
  if(themeToggle){
    themeToggle.addEventListener('click', function(){
      const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('luxyr_theme', next);
      updateToggle();
    });
  }

  // Mobile menu
  const menuToggle = document.querySelector('.menu-toggle');
  const navUl = document.querySelector('.nav ul');
  if(menuToggle && navUl){
    menuToggle.addEventListener('click', ()=>{
      navUl.style.display = navUl.style.display === 'flex' ? 'none' : 'flex';
      navUl.style.flexDirection = 'column';
    });
  }

  // Generate products if available
  if(window.LUXYR_PRODUCTS){
    const grid = document.getElementById('productsGrid');
    if(grid){
      grid.innerHTML = '';
      window.LUXYR_PRODUCTS.forEach(p=>{
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <div class="thumb"><img src="${p.img}" alt="${p.name}"></div>
          <h4>${p.name}</h4>
          <p>${p.description}</p>
          <div class="meta"><span class="price">${p.price.toFixed(2)} €</span><button class="btn primary add-to-cart" data-id="${p.id}">Ajouter</button></div>
        `;
        grid.appendChild(card);
      });
    }
  }

  // Cart (localStorage)
  const cartKey = 'luxyr_cart';
  function getCart(){ return JSON.parse(localStorage.getItem(cartKey) || '[]'); }
  function saveCart(c){ localStorage.setItem(cartKey, JSON.stringify(c)); }
  function addToCart(id){
    const prod = (window.LUXYR_PRODUCTS || []).find(x=>x.id===id);
    if(!prod) return;
    const cart = getCart();
    const found = cart.find(i=>i.id===id);
    if(found) found.qty++;
    else cart.push({id:prod.id,name:prod.name,price:prod.price,qty:1});
    saveCart(cart);
    alert(prod.name + ' ajouté au panier');
  }
  document.addEventListener('click', function(e){
    const t = e.target;
    if(t && t.classList && t.classList.contains('add-to-cart')){
      const id = Number(t.dataset.id);
      addToCart(id);
    }
  });

  // Cart modal UI
  const cartModal = document.getElementById('cartModal');
  const closeCart = document.getElementById('closeCart');
  const cartList = document.getElementById('cartList');
  const cartTotal = document.getElementById('cartTotal');
  function renderCart(){
    if(!cartList) return;
    const cart = getCart();
    cartList.innerHTML = '';
    let total = 0;
    cart.forEach(it=>{
      total += it.price * it.qty;
      const li = document.createElement('li');
      li.style.display='flex'; li.style.justifyContent='space-between'; li.style.padding='0.4rem 0';
      li.innerHTML = `<div><strong>${it.name}</strong><div class="kv">${it.qty} × ${it.price.toFixed(2)} €</div></div><div>${(it.price*it.qty).toFixed(2)} €</div>`;
      cartList.appendChild(li);
    });
    if(cartTotal) cartTotal.textContent = total.toFixed(2) + ' €';
  }
  if(closeCart) closeCart.addEventListener('click', ()=>{ if(cartModal) cartModal.classList.remove('show'); });
});