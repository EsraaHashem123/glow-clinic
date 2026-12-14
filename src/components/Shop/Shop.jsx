import { useState, useEffect } from 'react';
import './Shop.css';
import FeaturedProducts from './FeaturedProducts';


function Shop() {
    const [sortOrder, setSortOrder] = useState('default');
    const [message, setMessage] = useState('');

useEffect(() => {
  if (!message) return;

  const timer = setTimeout(() => {
    setMessage('');
  }, 3000);

  return () => clearTimeout(timer);
}, [message]);

const addToCart = (product) => {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];

  const existingProduct = cart.find(
    (item) => item.name === product.name
  );

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  localStorage.setItem('cart', JSON.stringify(cart));

  window.dispatchEvent(new Event('cartUpdated'));

  setMessage(`${product.name} added to cart!`);
};
  const products = [
    {
      id: 1,
      name: 'Vitamin C Serum',
      description: 'Brightening serum for glowing skin.',
      price: 25,
      image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600'
    },
    {
      id: 2,
      name: 'Hydrating Face Cream',
      description: 'Deep hydration for soft and smooth skin.',
      price: 30,
      image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600'
    },
    {
      id: 3,
      name: 'Facial Cleanser',
      description: 'Gentle cleanser for everyday skincare.',
      price: 18,
      image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600'
    },
    {
      id: 4,
      name: 'Sunscreen SPF 50',
      description: 'Daily protection against harmful UV rays.',
      price: 22,
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600'
    },
    {
      id: 5,
      name: 'Rose Face Toner',
      description: 'Refresh and balance your skin.',
      price: 20,
      image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600'
    },
    {
      id: 6,
      name: 'Body Lotion',
      description: 'Nourishing lotion for silky smooth skin.',
      price: 28,
      image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600'
    }
  ];
const sortedProducts = [...products].sort((a, b) => {
  if (sortOrder === 'low-high') {
    return a.price - b.price;
  }

  if (sortOrder === 'high-low') {
    return b.price - a.price;
  }

  return 0;
});
  return (
    <>
    <section className="shop-section" id="shop">
      {message && (
  <div className="success-toast">
    <i className="bi bi-check-circle-fill"></i>
    <span>{message}</span>
  </div>
)}
      <div className="container">
        <div className="section-heading text-center">
          <span>OUR PRODUCTS</span>
          <h2>Beauty & Skincare Shop</h2>
          <p>
            Discover our carefully selected beauty
            products for your daily skincare routine.
          </p>
        </div>
<div className="shop-toolbar">
  <label htmlFor="sort-products">Sort By:</label>

  <select
    id="sort-products"
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
  >
    <option value="default">Default</option>
    <option value="low-high">Price: Low to High</option>
    <option value="high-low">Price: High to Low</option>
  </select>
</div>
        <div className="row g-4">
         {sortedProducts.map((product) => (
            <div className="col-md-6 col-lg-4" key={product.id}>
              <div className="product-card">

                <img
                  src={product.image}
                  alt={product.name}/>
                
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p>{product.description}</p>

                  <div className="product-bottom">
                    <span>${product.price}</span>
                    <button
  className="add-cart-btn"
  onClick={() => addToCart(product)}
>
  <i className="bi bi-bag-plus"></i>
  Add to Cart
</button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>

  <FeaturedProducts />

    </>
  );
}

export default Shop;
