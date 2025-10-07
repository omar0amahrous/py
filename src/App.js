import React from 'react';
import './App.css';

function ProductCard({ title, description, image, alt, isWomen }) {
  return (
    <div className={`product-card ${isWomen ? 'women' : ''}`}>
      <img src={image} alt={alt} />
      <div className="product-content">
        <h2 className="product-title">{title}</h2>
        <p className="product-description">{description}</p>
        <a href="#" className="shop-now">
          Shop Now
        </a>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="container">
      <div className="featured-badge">
        <span>Featured</span>
      </div>
      <h1>New Arrival</h1>
      <div className="grid">
        <ProductCard
          title="PlayStation 5"
          description="Black and White version of the PS5 coming out on sale."
          image="/img/ps.jpeg"
          alt="PlayStation 5"
        />
        <div className="right-column">
          <ProductCard
            title="Women's Collections"
            description="Featured woman collections that give you another vibe."
            image="/img/collection.jpeg"
            alt="Women's Collections"
            isWomen={true}
          />
          <div className="small-grid">
            <ProductCard
              title="Speakers"
              description="Amazon wireless speakers"
              image="/img/speaker.jpg"
              alt="Speakers"
            />
            <ProductCard
              title="Perfume"
              description="GUCCI INTENSE OUD EDP"
              image="/img/perfume.jpg"
              alt="Perfume"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;