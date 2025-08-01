import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Home.css';
import { Link } from 'react-router-dom';

function Home() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.error("Kategoriler alınamadı:", err));
  }, []);

  return (
    <div className="home-container">
      
      <h2 className="home-title">Kategoriler</h2>
      <div className="category-grid">
        {categories.map(category => (
          <div key={category.id} className="category-card">
            <div className="card-content">
              <h3>{category.name}</h3>
              {category.subcategories && category.subcategories.length > 0 && (
                <div className="subcategory-dropdown">
                  {category.subcategories.map(sub => (
                    <Link
                      key={sub.id}
                      to={`/subcategory/${sub.id}`}
                      className="subcategory-item"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
