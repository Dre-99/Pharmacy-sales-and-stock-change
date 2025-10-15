const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let inventory = {}; // { drugName: { quantity: Number, sales: Number } }

app.get('/api/inventory', (req, res) => {
  res.json(inventory);
});

app.post('/api/add-stock', (req, res) => {
  const { drugName, quantity } = req.body;
  if (!drugName || isNaN(quantity)) {
    return res.status(400).json({ error: 'Invalid input' });
  }
  if (!inventory[drugName]) {
    inventory[drugName] = { quantity: 0, sales: 0 };
  }
  inventory[drugName].quantity += Number(quantity);
  res.json({ message: 'Stock updated', inventory });
});

app.post('/api/sell', (req, res) => {
  const { drugName, quantity } = req.body;
  if (!drugName || isNaN(quantity) || !inventory[drugName]) {
    return res.status(400).json({ error: 'Invalid input' });
  }
  if (inventory[drugName].quantity < quantity) {
    return res.status(400).json({ error: 'Not enough stock' });
  }
  inventory[drugName].quantity -= Number(quantity);
  inventory[drugName].sales += Number(quantity);
  res.json({ message: 'Sale recorded', inventory });
});

app.use(express.static('public'));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
