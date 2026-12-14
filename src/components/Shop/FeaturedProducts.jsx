
import './FeaturedProducts.css';
import { useState, useEffect } from 'react';
import './FeaturedProducts.css';

function FeaturedProducts() {
  const [message, setMessage] = useState('');

useEffect(() => {
  if (!message) return;

  const timer = setTimeout(() => {
    setMessage('');
  }, 3000);

  return () => clearTimeout(timer);
}, [message]);
 const products = [
  {
    id: 1,
    name: 'Vitamin C Brightening Serum',
    price: 35,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600'
  },
  {
    id: 2,
    name: 'Hydrating Face Cream',
    price: 29,
    image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600'
  },
  {
    id: 3,
    name: 'Rose Face Oil',
    price: 42,
    image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600'
  },
  {
    id: 4,
    name: 'Gentle Facial Cleanser',
    price: 24,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600'
  },
  {
    id: 5,
    name: 'Daily Sunscreen SPF 50',
    price: 31,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600'
  },
  {
    id: 6,
    name: 'Luxury Night Cream',
    price: 45,
    image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=600'
},
  {
    id: 7,
    name: 'Collagen Face Mask',
    price: 19,
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600'
  },
  {
    id: 8,
    name: 'Hyaluronic Acid Serum',
    price: 38,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600'
  },
  {
    id: 9,
    name: 'Refreshing Body Lotion',
    price: 27,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600'
  },
  {
    id: 10,
    name: 'Glow Repair Cream',
    price: 33,
    image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600'
  }
];
const addToCart = (product) => {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];

  const existingProduct = cart.find(
    (item) => item.id === product.id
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
  return (
    <section className="featured-section">
      {message && (
  <div className="success-toast">
    <i className="bi bi-check-circle-fill"></i>
    <span>{message}</span>
  </div>
)}
      <div className="container">
        <div className="section-heading text-center">
          <span>HANDPICKED FOR YOU</span>
          <h2>Trending Beauty Products</h2>
          <p>Explore our most loved skincare essentials.</p>
        </div>
         </div>

     <div className="featured-products">
  {[...products, ...products].map((product, index) => (
    <div className="featured-card" key={`${product.id}-${index}`}>

      <div className="featured-image">
        <img src={product.image} alt={product.name} />

        <button
          className="quick-view-btn"
         onClick={() => addToCart(product)}
        >
          <i className="bi bi-bag-plus"></i>
          Add to Cart
        </button>
      </div>

      <div className="featured-info">
        <h4>{product.name}</h4>
        <span>${product.price}</span>
      </div>

    </div>
  ))}
</div>

    </section>
  );
}
export default FeaturedProducts;
