async function loadOrders() {
  const res = await fetch('/api/orders');
  const orders = await res.json();

  const ordersDiv = document.getElementById('orders');
  ordersDiv.innerHTML = '';

  if (orders.length === 0) {
    ordersDiv.innerHTML = '<p>No orders yet.</p>';
    return;
  }

  orders.forEach(order => {
    const div = document.createElement('div');
    div.style.border = '1px solid #ddd';
    div.style.padding = '10px';
    div.style.marginBottom = '10px';

    let itemsHtml = '';
    order.items.forEach(item => {
      itemsHtml += `<li>${item.name} × ${item.quantity}</li>`;
    });

    div.innerHTML = `
      <p><strong>Order ID:</strong> ${order.id}</p>
      <p><strong>Date:</strong> ${order.date}</p>
      <ul>${itemsHtml}</ul>
      <p><strong>Total:</strong> ₹${order.total}</p>
    `;

    ordersDiv.appendChild(div);
  });
}

loadOrders();
setInterval(loadOrders, 3000); // refresh every 3 seconds
