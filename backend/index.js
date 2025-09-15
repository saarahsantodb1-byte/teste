// 📁 backend/index.js
// Express backend básico para o site de compras

const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// Simulação de produto
const products = [
  { id: 1, name: 'Camiseta', price: 49.90 },
  { id: 2, name: 'Tênis', price: 199.90 },
  { id: 3, name: 'Calça Jeans', price: 129.90 }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
