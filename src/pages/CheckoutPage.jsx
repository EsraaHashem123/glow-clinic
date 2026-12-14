
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CheckoutPage.css';

function CheckoutPage() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem('cart')) || []
  );

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    governorate: '',
    city: '',
    address: '',
    notes: ''
  });

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = cartItems.length > 0 ? 5 : 0;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const order = {
      customer: formData,
      products: cartItems,
      total: total,
      date: new Date().toLocaleString()
    };

    localStorage.setItem('lastOrder', JSON.stringify(order));
    localStorage.removeItem('cart');

    window.dispatchEvent(new Event('cartUpdated'));

    navigate('/order-success');
  };

  if (cartItems.length === 0) {
    return (
      <section className="checkout-section">
        <div className="container text-center">
          <i className="bi bi-bag" style={{ fontSize: '50px' }}></i>
          <h3>Your Cart Is Empty</h3>
          <p>Please add products before checkout.</p>
          <button
            className="checkout-submit"
            onClick={() => navigate('/shop')}
          >
            Go To Shop
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-section">
      <div className="container">

        <div className="checkout-heading">
          <span>COMPLETE YOUR ORDER</span>
          <h2>Checkout</h2>
          <p>Just a few details before your beauty essentials arrive.</p>
        </div>

        <div className="checkout-layout">

          <form className="checkout-form" onSubmit={handleSubmit}>
            <h4>Billing Information</h4>

            <div className="row g-3">

              <div className="col-12">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="col-md-6">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  required
                />
              </div>

              <div className="col-md-6">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone"
                  required
                />
              </div>

              <div className="col-md-6">
                <label>Governorate</label>
                <input
                  type="text"
                  name="governorate"
                  value={formData.governorate}
                  onChange={handleChange}
                  placeholder="Governorate"
                  required
                />
              </div>

              <div className="col-md-6">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                  required
                />
              </div>

              <div className="col-12">
                <label>Full Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Street, building and apartment number"
                  rows="3"
                  required
                ></textarea>
              </div>

              <div className="col-12">
                <label>Order Notes (Optional)</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any special instructions?"
                  rows="2"
                ></textarea>
              </div>

            </div>

            <button type="submit" className="checkout-submit">
              Confirm Order
              <i className="bi bi-arrow-right"></i>
            </button>
          </form>

          <div className="checkout-summary">
            <h4>Your Order</h4>

            {cartItems.map((item) => (
              <div className="checkout-product" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h6>{item.name}</h6>
                  <p>Quantity: {item.quantity}</p>
                </div>

                <strong>
                  ${(item.price * item.quantity).toFixed(2)}
                </strong>
              </div>
            ))}

            <div className="checkout-total-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="checkout-total-row">
              <span>Shipping</span>
              <span>${shipping.toFixed(2)}</span>
            </div>

            <div className="checkout-total-row final-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <div className="payment-note">
              <i className="bi bi-shield-check"></i>
              Cash on Delivery
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default CheckoutPage;
