// local depolamayı kontrol ediyor sepet için
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

// Sepete ürün eklemek için fonksiyon yazdık
function addToCart({ id, name, price, image }) {
  const existing = cartItems.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cartItems.push({ id, name, price, image, quantity: 1 });
  }
  saveCart();
  updateCartDisplay();
}

// local depolamaya kaydettik
function saveCart() {
  localStorage.setItem('cartItems', JSON.stringify(cartItems));
}

// cart.htmli güncelleme
function updateCartDisplay() {
  const itemsBox = document.querySelector('.cart-items');
  const subtotalEl = document.getElementById('subtotal');
  const taxEl = document.getElementById('tax');
  const totalEl = document.getElementById('total-price');

  if (!itemsBox || !subtotalEl || !taxEl || !totalEl) return;

  itemsBox.innerHTML = '';
  let subtotal = 0;

  // sepet boşken gösterilicek yazıyı tanımladık
  if (cartItems.length === 0) {
    itemsBox.innerHTML = '<p>Your cart is empty. <a href="products.html">Continue shopping</a></p>';
    subtotalEl.textContent = '0 €';
    taxEl.textContent = '0 €';
    totalEl.textContent = '0 €';
    return;
  }

  // sepete eklenen her ürün için kart oluşturma
  cartItems.forEach((item, idx) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div class="item-info">
        <img src="${item.image}" alt="${item.name}" class="item-image" />
        <div class="item-details">
          <h2 class="item-title">${item.name}</h2>
          <p class="item-price">€${item.price.toFixed(2)}</p>
        </div>
      </div>
      <div class="item-actions">
        <button onclick="decreaseQuantity(${idx})" class="quantity-btn decrease"><i class="fa-solid fa-minus"></i></button>
        <span class="quantity">${item.quantity}</span>
        <button onclick="increaseQuantity(${idx})" class="quantity-btn increase"><i class="fa-solid fa-plus"></i></button>
        <button onclick="removeItem(${idx})" class="remove-btn"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
    itemsBox.appendChild(div);
  });

  // Sepet toplamı ve vergi hesaplama
  const tax = subtotal * 0.18;
  const total = subtotal + tax;

  subtotalEl.textContent = '€' + subtotal.toFixed(2);
  taxEl.textContent = '€' + tax.toFixed(2);
  totalEl.textContent = '€' + total.toFixed(2);

  
  saveCart();
}

// adet kontrolü
function increaseQuantity(index) {
  cartItems[index].quantity++;
  saveCart();
  updateCartDisplay();
}

function decreaseQuantity(index) {
  if (cartItems[index].quantity > 1) {
    cartItems[index].quantity--;
    saveCart();
    updateCartDisplay();
  } else {
    removeItem(index);
  }
}

// sepetten çıkarma
function removeItem(index) {
  cartItems.splice(index, 1);
  saveCart();
  updateCartDisplay();
}

// sepeti temizleme
function clearCart() {
  cartItems = [];
  saveCart();
  updateCartDisplay();
}

// products.html için sepete ekleme tuşunun fonksiyonu
function attachAddToCartHandlers() {
  const buttons = document.querySelectorAll('.add-to-cart-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = parseFloat(btn.dataset.price);
      const image = btn.dataset.image;
      addToCart({ id, name, price, image });
      alert(`${name} added to the cart!`);
    });
  });
}

// sayfayı başlatma
document.addEventListener('DOMContentLoaded', () => {
  updateCartDisplay();
  attachAddToCartHandlers();
});

