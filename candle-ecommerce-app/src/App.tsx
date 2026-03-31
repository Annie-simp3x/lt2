import React, { useState } from 'react';
import './App.css';

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  imageUrl: string;
}

const mockProducts: Product[] = [
  { id: 1, name: 'Flower Candle', category: 'Flower-designed', description: 'Beautiful flower-shaped candle', price: 19.99, imageUrl: 'https://via.placeholder.com/150' },
  { id: 2, name: 'Scented Candle', category: 'Scented', description: 'Relaxing lavender scent', price: 15.99, imageUrl: 'https://via.placeholder.com/150' },
  { id: 3, name: 'Bear Candle', category: 'Bear-shaped', description: 'Cute bear-shaped candle', price: 22.99, imageUrl: 'https://via.placeholder.com/150' },
  { id: 4, name: 'Classic Candle', category: 'Classic', description: 'Timeless classic candle', price: 12.99, imageUrl: 'https://via.placeholder.com/150' },
];

function App() {
  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (productId: number) => {
    setCart(cart.filter(p => p.id !== productId));
  };

  const cartTotal = cart.reduce((total, p) => total + p.price, 0).toFixed(2);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Candle E-Commerce</h1>
      </header>

      <main>
        <section>
          <h2>Products</h2>
          <div style={{ display: 'flex', gap: '20px' }}>
            {mockProducts.map(product => (
              <div key={product.id} style={{ border: '1px solid #ddd', padding: '10px', width: '200px' }}>
                <img src={product.imageUrl} alt={product.name} style={{ width: '100%' }} />
                <h3>{product.name}</h3>
                <p><i>{product.category}</i></p>
                <p>{product.description}</p>
                <p>${product.price.toFixed(2)}</p>
                <button onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginTop: '40px' }}>
          <h2>Shopping Cart</h2>
          {cart.length === 0 ? 
            <p>Cart is empty</p> :
            <ul>
              {cart.map((item, idx) => (
                <li key={idx}>
                  {item.name} - ${item.price.toFixed(2)} {' '}
                  <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </li>
              ))}
            </ul>
          }
          <p><b>Total:</b> ${cartTotal}</p>
          <button disabled={cart.length === 0} onClick={() => alert('Checkout functionality coming soon!')}>Checkout</button>
        </section>
      </main>
    </div>
  );
}

export default App;
