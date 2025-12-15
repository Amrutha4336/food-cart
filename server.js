const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Menu database
const menuItems = [
  { id: 1,  name: 'Bumpy Cake', price: 220, image: '/images/Bumpy Cake.jpg' },
  { id: 2,  name: 'Cherry Vanilla Fizz', price: 180, image: '/images/Cherry Vanilla Fizz.jpg' },
  { id: 3,  name: 'Chick fil a nuggets', price: 260, image: '/images/Chick fil a nuggets.jpg' },
  { id: 4,  name: 'Chilis molten lava cake', price: 240, image: '/images/Chilis molten lava cake.jpg' },
  { id: 5,  name: 'Chocolate Raspberry Martini', price: 210, image: '/images/Chocolate Raspberry Martini.jpg' },
  { id: 6,  name: 'Coffee', price: 80, image: '/images/Coffee.jpg' },
  { id: 7,  name: 'Crockpot Baked Ziti', price: 280, image: '/images/Crockpot Baked Ziti.jpg' },
  { id: 8,  name: 'Croissant', price: 120, image: '/images/Croissant.jpg' },
  { id: 9,  name: 'Cupcakes', price: 150, image: '/images/Cupcakes.jpg' },
  { id: 10, name: 'Dump and Bake Meatball Casserole', price: 300, image: '/images/Dump and Bake Meatball Casserole.jpg' },
  { id: 11, name: 'Hostess Cupcakes', price: 160, image: '/images/hostess cupcakes.jpg' },
  { id: 12, name: 'Iced Coffee', price: 110, image: '/images/Iced Coffee.jpg' },
  { id: 13, name: 'Lemon Olive Oil Cake', price: 230, image: '/images/Lemon Olive Oil Cake.jpg' },
  { id: 14, name: 'Love Potion Cocktail', price: 200, image: '/images/Love Potion Cocktail.jpg' },
  { id: 15, name: 'Mocha', price: 130, image: '/images/Mocha.jpg' },
  { id: 16, name: 'Olive Garden Fried Lasagna', price: 320, image: '/images/Olive Garden Fried Lasagna.jpg' },
  { id: 17, name: 'Pepperoni Pizza Crescent Rolls', price: 260, image: '/images/Pepperoni pizza crescent rolls.jpg' },
  { id: 18, name: 'Red Velvet Martini', price: 210, image: '/images/Red Velvet Martini.jpg' },
  { id: 19, name: 'Rose Sangria Mocktail', price: 190, image: '/images/Rose Sangria Mocktail.jpg' },
  { id: 20, name: 'Strawberry Biscuits', price: 170, image: '/images/Strawberry Biscuits.jpg' },
  { id: 21, name: 'Sweet Potato Hash Browns', price: 160, image: '/images/Sweet potato hash browns.jpg' },
  { id: 22, name: 'Tea', price: 70, image: '/images/Tea.jpg' }
];

// Store all orders here
const orders = [];

// API: get menu
app.get('/api/menu', (req, res) => {
  res.json(menuItems);
});

// API: place order (NEW BACKEND FEATURE)
app.post('/api/order', (req, res) => {
  const { cart, total } = req.body;

  if (!Array.isArray(cart) || cart.length === 0) {
    return res.status(400).json({ message: 'Cart empty' });
  }

  const order = {
    id: Date.now(),
    items: cart,
    total,
    date: new Date().toLocaleString()
  };

  // Save order
  orders.push(order);

  console.log('New Order Received:', order);

  res.json({
    message: 'Order placed successfully',
    orderId: order.id
  });
});

app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
