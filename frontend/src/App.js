// 📁 frontend/src/App.js
// Frontend React básico consumindo a API de produtos

import React, { useEffect, useState } from 'react';

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Loja Online</h1>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} - R$ {p.price.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
