require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data storage
let products = [
  {
    id: 1,
    name: "Diamond Ring",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=400&q=80",
    description: "Beautiful diamond ring with 18k gold",
  },
  {
    id: 2,
    name: "Pearl Necklace",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=400&q=80",
    description: "Elegant pearl necklace with silver chain",
  },
  {
    id: 3,
    name: "Sapphire Earrings",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&w=400&q=80",
    description: "Blue sapphire earrings with diamond accents",
  },
  {
    id: 4,
    name: "Gold Bracelet",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=400&q=80",
    description: "22k gold bracelet with intricate design",
  },
  {
    id: 5,
    name: "Ruby Pendant",
    price: 179.99,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=400&q=80",
    description: "Ruby pendant with diamond border",
  },
  {
    id: 6,
    name: "Silver Anklet",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=400&q=80",
    description: "Delicate silver anklet with charms",
  },

  {
    id: 7,
    name: "Kundan Choker",
    price: 329.99,
    image: "https://images.unsplash.com/photo-1623091411395-09e79fdbfcf3?auto=format&fit=crop&w=400&q=80",
    description: "Traditional kundan choker necklace",
  },


];


let cart = [];

// Validation middleware
const validateCartItem = (req, res, next) => {
  const { productId, quantity } = req.body;
  
  if (!productId || !quantity) {
    return res.status(400).json({
      error: "productId and quantity are required"
    });
  }
  
  if (typeof quantity !== 'number' || quantity <= 0) {
    return res.status(400).json({
      error: "quantity must be a positive number"
    });
  }
  
  next();
};

// Routes
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/cart', (req, res) => {
  res.json(cart);
});

app.post('/api/cart', validateCartItem, (req, res) => {
  const { productId, quantity } = req.body;
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  
  const existingItemIndex = cart.findIndex(item => item.product.id === productId);
  
  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity = quantity;
  } else {
    cart.push({ product, quantity });
  }
  
  res.status(201).json(cart);
});

app.delete('/api/cart/:productId', (req, res) => {
  const { productId } = req.params;
  cart = cart.filter(item => item.product.id !== parseInt(productId));
  res.json(cart);
});

app.put('/api/cart/:productId', validateCartItem, (req, res) => {
  const { productId } = req.params;
  const { quantity } = req.body;
  
  const itemIndex = cart.findIndex(item => item.product.id === parseInt(productId));
  
  if (itemIndex === -1) {
    return res.status(404).json({ error: "Item not found in cart" });
  }
  
  cart[itemIndex].quantity = quantity;
  res.json(cart);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log`(Server running on port ${PORT})`;
});