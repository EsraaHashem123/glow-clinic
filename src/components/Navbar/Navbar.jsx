
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const [currentUser, setCurrentUser] = useState(
    () => JSON.parse(localStorage.getItem('currentUser')) || null
  );

  useEffect(() => {
    const updateCart = () => {
      setCartItems(JSON.parse(localStorage.getItem('cart')) || []);
    };

    const updateUser = () => {
      setCurrentUser(JSON.parse(localStorage.getItem('currentUser')) || null);
    };

    updateCart();

    window.addEventListener('cartUpdated', updateCart);
    window.addEventListener('authUpdated', updateUser);

    return () => {
      window.removeEventListener('cartUpdated', updateCart);
      window.removeEventListener('authUpdated', updateUser);
    };
  }, []);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity, 0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity, 0
  );

  const removeItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    window.dispatchEvent(new Event('authUpdated'));
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top glow-navbar">
      <div className="container">

        <Link className="navbar-brand glow-logo" to="/">
          <span className="logo-icon">G</span>
          Glow Clinic
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">

          <ul className="navbar-nav mx-auto align-items-lg-center gap-lg-3">

            <li>
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li>
              <a className="nav-link" href="/#about">About Us</a>
            </li>

            <li>
              <a className="nav-link" href="/#services">Services</a>
            </li>

            <li>
              <a className="nav-link" href="/#doctors">Our Doctors</a>
            </li>

            <li>
              <a className="nav-link" href="/#contact">Contact</a>
            </li>

            <li>
              <Link className="nav-link" to="/shop">Shop</Link>
            </li>

          </ul>

          <div className="navbar-actions">

            {/* Cart */}
            <div className="cart-dropdown-wrapper">

              <button
                className="cart-icon-btn"
                onClick={() => setShowCart(!showCart)}
              >
                <svg
  xmlns="http://www.w3.org/2000/svg"
  width="23"
  height="23"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="1.7"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <path d="M6 7h12l1 14H5L6 7Z" />
  <path d="M9 7a3 3 0 0 1 6 0" />
</svg>
                <span className="cart-count">{cartCount}</span>
              </button>

              {showCart && (
                <div className="mini-cart">

                  <div className="mini-cart-header">
                    <h5>Shopping Cart</h5>
                    <button onClick={() => setShowCart(false)}>
                      <i className="bi bi-x-lg"></i>
                    </button>
                  </div>

                  {cartItems.length === 0 ? (
                    <div className="mini-cart-empty">
                      <i className="bi bi-bag"></i>
                      <p>Your cart is empty</p>
                    </div>
                  ) : (
                    <>
                      <div className="mini-cart-products">

                        {cartItems.map((item) => (
                          <div className="mini-cart-item" key={item.id}>

                            <img src={item.image} alt={item.name} />

                            <div className="mini-cart-info">
                              <h6>{item.name}</h6>
                              <p>
                                ${Number(item.price).toFixed(2)} × {item.quantity}
                              </p>
                            </div>

                            <button
                              className="mini-cart-remove"
                              onClick={() => removeItem(item.id)}
                            >
                              <i className="bi bi-trash"></i>
                            </button>

                          </div>
                        ))}

                      </div>

                      <div className="mini-cart-total">
                        <span>Total:</span>
                        <strong>${totalPrice.toFixed(2)}</strong>
                      </div>

                      <Link
                        to="/cart"
                        className="mini-cart-button"
                        onClick={() => setShowCart(false)}
                      >
                        View Cart
                      </Link>
                    </>
                  )}

                </div>
              )}

            </div>

            {/* Login / User */}
            {currentUser ? (
              <div className="user-actions">
                <span className="user-name">
                  <i className="bi bi-person-circle"></i>
                  Hello, {currentUser.fullName.split(' ')[0]}
                </span>

                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="login-btn">
                <i className="bi bi-person"></i>
                Login
              </Link>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
