import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import './App.css'

function App() {
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [cart, setCart] = useState([]);

  const DISCOUNT_LIMIT = 5000;
  const DISCOUNT_PERCENT = 10;

  // Add product
  const addProduct = () => {
    if (!productName || price <= 0 || quantity <= 0) return;

    const newProduct = {
      id: Date.now(),
      name: productName,
      price: Number(price),
      quantity: Number(quantity),
    };

    setCart([...cart, newProduct]);
    setProductName("");
    setPrice("");
    setQuantity("");
  };

  // Remove product
  const removeProduct = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Total Price (Derived State)
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Discount Calculation
  const discount =
    totalPrice > DISCOUNT_LIMIT
      ? (totalPrice * DISCOUNT_PERCENT) / 100
      : 0;

  // Final Amount
  const finalAmount = totalPrice - discount;

  return (
    <div className="container mt-5">
      <div className="card shadow-lg">
        <div className="card-header bg-dark text-white text-center">
          <h3>
            <i className="bi bi-cart-check me-2"></i>
            Product Price Calculator
          </h3>
        </div>

        <div className="card-body">
          {/* Product Form */}
          <div className="row g-2 mb-4">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Product Name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
              />
            </div>

            <div className="col-md-3">
              <input
                type="number"
                className="form-control"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>

            <div className="col-md-3">
              <input
                type="number"
                className="form-control"
                placeholder="Quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>

            <div className="col-md-2 d-grid">
              <button className="btn btn-success" onClick={addProduct}>
                <i className="bi bi-plus-circle"></i> Add
              </button>
            </div>
          </div>

          {/* Cart Table */}
          {cart.length === 0 ? (
            <p className="text-center text-muted">
              No products added to cart
            </p>
          ) : (
            <table className="table table-bordered text-center">
              <thead className="table-secondary">
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>₹{item.price}</td>
                    <td>{item.quantity}</td>
                    <td>₹{item.price * item.quantity}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeProduct(item.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Price Summary */}
        <div className="card-footer">
          <div className="row text-center">
            <div className="col-md-4">
              <h6>Total Price</h6>
              <strong>₹{totalPrice}</strong>
            </div>

            <div className="col-md-4 text-success">
              <h6>Discount</h6>
              <strong>₹{discount}</strong>
            </div>

            <div className="col-md-4 text-primary">
              <h6>Final Payable</h6>
              <strong>₹{finalAmount}</strong>
            </div>
          </div>

          {totalPrice > DISCOUNT_LIMIT && (
            <p className="text-center text-success mt-2">
              🎉 {DISCOUNT_PERCENT}% discount applied!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
