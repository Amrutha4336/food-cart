const cart = JSON.parse(localStorage.getItem('cart')) || {};
const cartItemsDiv = document.getElementById('cart-items');

let subtotal = 0;
const items = Object.values(cart);

// Render cart items
if (items.length === 0) {
  cartItemsDiv.innerHTML = '<p>Your cart is empty.</p>';
} else {
  items.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';

    div.innerHTML = `
      <span class="cart-item-name">
        ${item.name} × ${item.quantity}
      </span>
      <span class="cart-item-price">
        ₹${item.price * item.quantity}
      </span>
    `;

    subtotal += item.price * item.quantity;
    cartItemsDiv.appendChild(div);
  });
}

// Bill calculation
const tax = Math.round(subtotal * 0.05);
const total = subtotal + tax;

document.getElementById('subtotal').textContent = subtotal;
document.getElementById('tax').textContent = tax;
document.getElementById('total').textContent = total;

// ✅ FINAL CHECKOUT → BACKEND
document.getElementById('final-checkout-btn').addEventListener('click', async () => {
  if (items.length === 0) {
    alert('Cart is empty!');
    return;
  }

  try {
    const res = await fetch('/api/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cart: items,
        total: total
      })
    });

    const data = await res.json();

    alert(data.message);

    localStorage.removeItem('cart');
    window.location.href = 'menu.html';
  } catch (err) {
    alert('Something went wrong!');
    console.error(err);
  }
});
