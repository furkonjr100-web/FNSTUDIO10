// =======================
// DATA PRODUK
// =======================
const products = [
  { id:1, name:"Polly cotton sablon A3+A3", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A3+A4", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A3+A5", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A3+A6", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A3+A7", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A3", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A4+A4", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A4+A5", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A4+A6", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A4+A7", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A4", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A5+A5", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A5+A6", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A5+A7", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A5", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A6+A6", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A6+A7", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A6", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A7+A7", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:1, name:"Polly cotton sablon A7", price:55000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },

  { id:4, name:"Spanduk/Banner Per Meter 280 gsm", price:25000, category:"cetak costum", img:"banner_22122025.png" },
  { id:4, name:"Spanduk/Banner Per Meter 340 gsm", price:25000, category:"cetak costum", img:"banner_22122025.png" },
  { id:4, name:"Spanduk/Banner Per Meter 440", price:25000, category:"cetak costum", img:"banner_22122025.png" },

  { id:3, name:"Stiker Hologram 4x8 34pcs", price:33000, category:"sablon pakaian", img:"sablon_baju.png" },
  { id:3, name:"Stiker Hologram 7x14 10pcs", price:28000, category:"sablon pakaian", img:"sablon_baju.png" },
  { id:3, name:"Stiker Hologram 10x14 12pcs", price:26000, category:"sablon pakaian", img:"sablon_baju.png" },

  { id:6, name:"Kartu Nama 1 sisi, laminating kilat", price:45000, category:"cetak costum", img:"kartu_nama.png" },
  { id:6, name:"Kartu Nama 2 sisi, laminating kilat", price:45000, category:"cetak costum", img:"kartu_nama.png" },
  { id:6, name:"Kartu Nama 2 sisi, laminating doof", price:45000, category:"cetak costum", img:"kartu_nama.png" },

  { id:2, name:"Stempel 3,2X6,7 cm", price:70000, category:"stempel", img:"Stempel_2_2025.jpeg" },
  { id:2, name:"Stempel 5cm Bulat", price:70000, category:"stempel", img:"Stempel_2_2025.jpeg" },
  { id:2, name:"Stempel 4,3X7,8 cm", price:88000, category:"stempel", img:"Stempel_2_2025.jpeg" },
  { id:2, name:"Stempel 5,3X7,8 cm", price:92000, category:"stempel", img:"Stempel_2_2025.jpeg" },
  { id:2, name:"Stempel 6,6X8,5 cm", price:121000, category:"stempel", img:"Stempel_2_2025.jpeg" },
  { id:2, name:"Stempel 7,8x10,3", price:144000, category:"stempel", img:"Stempel_2_2025.jpeg" },

  { id:5, name:"Cetak Foto+Bingkai 6R 15X20", price:17000, category:"cetak costum", img:"foto+bingkai.png" },
  { id:5, name:"Cetak Foto+Bingkai 10R 20X30", price:22000, category:"cetak costum", img:"foto+bingkai.png" },
  { id:5, name:"Cetak Foto+Bingkai kaca 10R 20X25", price:46000, category:"cetak costum", img:"foto+bingkai.png" },

  { id:7, name:"Sablon Topi jaring costum", price:30000, category:"cetak costum", img:"sablon_topi.png" },
  { id:7, name:"Sablon Topi baseball costum", price:30000, category:"cetak costum", img:"sablon_topi.png" },

  { id:2, name:"Stempel Plastik/Kertas", price:60000, category:"stempel", img:"Stempel_2_2025.jpeg" },
  { id:3, name:"Sablon Baju/Topi", price:55000, category:"sablon pakaian", img:"sablon_baju.png" },
  { id:6, name:"Kartu Nama", price:45000, category:"cetak costum", img:"kartu_nama.png" },
];

// =======================
// INIT
// =======================
document.addEventListener('DOMContentLoaded', () => {

  const produkGrid = document.getElementById('produk-grid');
  const filterCategory = document.getElementById('filter-category');
  const searchInput = document.getElementById('search');

  const cartBtn = document.getElementById('cart-btn');
  const cartModal = document.getElementById('cart-modal');
  const closeCart = document.getElementById('close-cart');
  const cartItemsEl = document.getElementById('cart-items');
  const cartCountEl = document.getElementById('cart-count');
  const cartTotalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');

  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  // MODAL GAMBAR
  const imageModal = document.getElementById('image-modal');
  const modalImg = document.getElementById('modal-img');
  const closeImage = document.getElementById('close-image');

  let cart = JSON.parse(localStorage.getItem('cart') || '[]');

  // =======================
  // FORMAT RUPIAH
  // =======================
  function formatRupiah(number){
    return 'Rp ' + number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  // =======================
  // RENDER PRODUK
  // =======================
  function renderProducts(list){
    produkGrid.innerHTML = '';
    if(list.length === 0){
      produkGrid.innerHTML = '<p>Tidak ada produk.</p>';
      return;
    }

    list.forEach(p => {
      const card = document.createElement('div');
      card.className = 'card';

      card.innerHTML = `
        <img src="${p.img}" data-img="${p.img}">
        <div class="meta">
          <h3>${p.name}</h3>
          <div class="price">${formatRupiah(p.price)}</div>
        </div>
        <p style="color:#777">Kategori: ${p.category}</p>
        <div class="card-actions">
          <button class="btn" data-id="${p.id}">Lihat</button>
          <button class="btn primary" data-add="${p.id}">Tambah</button>
        </div>
      `;

      produkGrid.appendChild(card);
    });
  }

  // =======================
  // FILTER
  // =======================
  function applyFilter(){
    const cat = filterCategory.value;
    const q = searchInput.value.toLowerCase();

    const filtered = products.filter(p => {
      return (cat === 'all' || p.category === cat) &&
             (p.name.toLowerCase().includes(q));
    });

    renderProducts(filtered);
  }

  // =======================
  // CART
  // =======================
  function saveCart(){
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
  }

  function updateCartUI(){
  cartCountEl.textContent = cart.reduce((s,i)=>s+i.qty,0);
  cartItemsEl.innerHTML = '';

  let total = 0;

  cart.forEach(item => {
    const prod = products.find(p => p.id === item.id);

    const row = document.createElement('div');
    row.className = 'cart-item';

    row.innerHTML = `
      <img src="${prod.img}">
      
      <div style="flex:1">
        <div><strong>${prod.name}</strong></div>
        <div>${item.qty} x ${formatRupiah(prod.price)}</div>
      </div>

      <button class="btn remove-btn" data-remove="${item.id}">
        Hapus
      </button>
    `;

    cartItemsEl.appendChild(row);
    total += prod.price * item.qty;
  });

  cartTotalEl.textContent = formatRupiah(total);

  // tombol hapus
  document.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = +btn.dataset.remove;

      cart = cart.filter(item => item.id !== id);

      saveCart();
    });
  });
}

  function addToCart(id){
    const idx = cart.findIndex(c => c.id === id);
    if(idx > -1) cart[idx].qty++;
    else cart.push({id, qty:1});

    saveCart();
    cartModal.setAttribute('aria-hidden','false');
  }

  // =======================
  // EVENT PRODUK (FIX SEMUA)
  // =======================
  produkGrid.addEventListener('click', (e) => {

    const img = e.target.closest('[data-img]');
    const add = e.target.closest('[data-add]')?.dataset.add;

    // klik gambar → buka modal
    if(img){
      modalImg.src = img.dataset.img;
      imageModal.setAttribute('aria-hidden','false');
      return;
    }

    // tambah ke cart
    if(add){
      addToCart(+add);
      return;
    }
  });

  // =======================
  // MODAL GAMBAR
  // =======================
  closeImage.addEventListener('click', () => {
    imageModal.setAttribute('aria-hidden','true');
  });

  imageModal.addEventListener('click', (e) => {
    if(e.target === imageModal){
      imageModal.setAttribute('aria-hidden','true');
    }
  });

  // =======================
  // CART MODAL
  // =======================
  cartBtn.addEventListener('click', () => {
    cartModal.setAttribute('aria-hidden','false');
  });

  closeCart.addEventListener('click', () => {
    cartModal.setAttribute('aria-hidden','true');
  });

  cartModal.addEventListener('click', (e) => {
    if(e.target === cartModal){
      cartModal.setAttribute('aria-hidden','true');
    }
  });

  // =======================
  // FILTER EVENT
  // =======================
  filterCategory.addEventListener('change', applyFilter);
  searchInput.addEventListener('input', applyFilter);

  // =======================
  // NAV MOBILE
  // =======================
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('active');
  });

  // =======================
  // FORM WA
  // =======================
  const contactForm = document.getElementById('contact-form');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;

    const text = `Halo FN Studio, saya ingin order:

Nama: ${name}
Email: ${email}
No WA: ${phone}

Pesan:
${message}`;

    const url = "https://wa.me/6283111689329?text=" + encodeURIComponent(text);
    window.open(url, '_blank');
  });

  // =======================
  // INIT LOAD
  // =======================
  renderProducts(products);
  applyFilter();
  updateCartUI();

  document.getElementById('year').textContent = new Date().getFullYear();

});