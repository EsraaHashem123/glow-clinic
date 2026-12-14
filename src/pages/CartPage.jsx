
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CartPage.css';

function CartPage() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState(
    () => JSON.parse(localStorage.getItem('cart')) || []
  );

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  // Shipping
  const shipping = cartItems.length > 0 ? 5 : 0;

  // Total
  const total = subtotal + shipping;

  // Update quantity
  const updateQuantity = (id, change) => {
    const updatedCart = cartItems
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + change }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCartItems(updatedCart);

    localStorage.setItem('cart', JSON.stringify(updatedCart));

    window.dispatchEvent(new Event('cartUpdated'));
  };

  // Remove product
  const removeItem = (id) => {
    const updatedCart = cartItems.filter(
      (item) => item.id !== id
    );

    setCartItems(updatedCart);

    localStorage.setItem('cart', JSON.stringify(updatedCart));

    window.dispatchEvent(new Event('cartUpdated'));
  };

  return (
    <section className="cart-section">
      <div className="container">

        {/* Heading */}
        <div className="cart-heading">
          <span>YOUR SHOPPING BAG</span>

          <h2>Shopping Cart</h2>

          <p>Review your favorite beauty essentials.</p>
        </div>

        <div className="cart-content">

          {/* Cart Products */}
          <div className="cart-items">

            <h4>Your Products</h4>

            {cartItems.length === 0 ? (

              <div className="empty-cart">
                <i className="bi bi-bag"></i>

                <h3>Your Cart Is Empty</h3>

                <p>
                  Looks like you haven't added anything yet.
                </p>

                <button
                  className="checkout-btn"
                  onClick={() => navigate('/shop')}
                >
                  Continue Shopping
                </button>
              </div>

            ) : (

              cartItems.map((item) => (

                <div className="cart-product" key={item.id}>

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-product-info">

                    <h5>{item.name}</h5>

                    <p>
                      ${Number(item.price).toFixed(2)}
                    </p>

                    {/* Quantity */}
                    <div className="quantity-controls">

                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </button>

                    </div>

                    {/* Remove */}
                    <button
                      className="remove-btn"
                      onClick={() => removeItem(item.id)}
                    >
                      <i className="bi bi-trash"></i>
                      Remove
                    </button>

                  </div>

                </div>

              ))

            )}

          </div>

          {/* Order Summary */}
          <div className="cart-summary">

            <h4>Order Summary</h4>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>

              <span>
                {shipping === 0
                  ? 'Free'
                  : `$${shipping.toFixed(2)}`}
              </span>
            </div>

            <hr />

            <div className="summary-row total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button
              className="checkout-btn"
              disabled={cartItems.length === 0}
              onClick={() => navigate('/checkout')}
            >
              Proceed To Checkout
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}

export default CartPage;
