let menuItems = [];
let cart = {};

// Load menu from backend
async function loadMenu() {
  const res = await fetch('/api/menu');
  menuItems = await res.json();
  renderMenu();
  renderCart();
}

// Render menu cards
function renderMenu() {
  const menuDiv = document.getElementById('menu');
  menuDiv.innerHTML = '';

  menuItems.forEach(item => {
    const div = document.createElement('div');
    div.className = 'menu-item';

    const qty = cart[item.id]?.quantity || 0;

    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p class="price">₹${item.price}</p>

      <div class="menu-actions">
        ${
          qty === 0
            ? `<button class="add-btn" onclick="addToCart(${item.id})">Add</button>`
            : `
              <div class="menu-qty">
                <button onclick="dec(${item.id})">−</button>
                <span>${qty}</span>
                <button onclick="inc(${item.id})">+</button>
              </div>
            `
        }
      </div>
    `;

    menuDiv.appendChild(div);
  });
}

// Add item to cart
function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  cart[id] = { ...item, quantity: 1 };
  renderMenu();
}

// Increase quantity
function inc(id) {
  cart[id].quantity++;
  renderMenu();
}

// Decrease quantity
function dec(id) {
  cart[id].quantity--;
  if (cart[id].quantity <= 0) {
    delete cart[id];
  }
  renderMenu();
}


// Checkout → go to cart page
document.getElementById('checkout-btn').addEventListener('click', () => {
  if (Object.keys(cart).length === 0) {
    alert('Your cart is empty!');
    return;
  }

  // Save cart for cart page
  localStorage.setItem('cart', JSON.stringify(cart));

  // Redirect to cart page
  window.location.href = 'cart.html';
});

// Initial load
window.onload = loadMenu;
