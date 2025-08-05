import { useState } from 'react';
import './App.css';
import LandingPage from './Components/LandingPage';
import ProductList from './Components/ProductList';
import img1 from './assets/image1.webp';
import img2 from './assets/image2.jpg';
import img3 from './assets/image3.avif';
import img4 from './assets/image4.jpg';

function App() {
  const [showProduct, setShowProduct] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const [products, setProducts] = useState([
    { id: 1, title: 'Classic Milk Tea', imgURL: img1, price: 50, quantity: 0 },
    { id: 2, title: 'Strawberry Milk Tea', imgURL: img2, price: 50, quantity: 0 },
    { id: 3, title: 'Taro Milk Tea', imgURL: img3, price: 50, quantity: 0 },
    { id: 4, title: 'Wintermelon Milk Tea', imgURL: img4, price: 50, quantity: 0 }
  ]);

  const handleAdd = (id: number) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, quantity: p.quantity + 1 } : p))
    );
  };

  const handleMinus = (id: number) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === id && p.quantity > 0 ? { ...p, quantity: p.quantity - 1 } : p
      )
    );
  };

  const total = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

  return (
    <>
      {showProduct ? (
        <>
          <header className="navbar">
            <h1>MilkTea</h1>
            <nav>
              <button onClick={() => setShowSummary(true)}>Show Details</button>
              <p className="total">Total: ₱{total}</p>
            </nav>
          </header>

          {showSummary && (
            <div className="summary-modal">
              <h2>Receipt</h2>
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {products
                    .filter(p => p.quantity > 0)
                    .map(p => (
                      <tr key={p.id}>
                        <td>{p.title}</td>
                        <td>₱{p.price}</td>
                        <td>{p.quantity}</td>
                        <td>₱{p.price * p.quantity}</td>
                      </tr>
                    ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={3}><strong>Total</strong></td>
                    <td><strong>₱{total}</strong></td>
                  </tr>
                </tfoot>
              </table>
              <button onClick={() => setShowSummary(false)}>Close</button>
            </div>
          )}

          <div className="app-container">
            {products.map(p => (
              <ProductList
                key={p.id}
                title={p.title}
                imgURL={p.imgURL}
                description="lame keyoh"
                price={p.price}
                rating="5.5"
                quantity={p.quantity}
                onAdd={() => handleAdd(p.id)}
                onMinus={() => handleMinus(p.id)}
              />
            ))}
          </div>
        </>
      ) : (
        <LandingPage onGetStarted={() => setShowProduct(true)} />
      )}
    </>
  );
}

export default App;
