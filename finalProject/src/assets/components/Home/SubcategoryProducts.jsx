import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import './SubcategoryProducts.css';

function SubcategoryProducts() {
  const { id } = useParams(); // URL'den subcategory id'sini al
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:8080/api/subcategories/${id}`)
      .then(res => setProducts(res.data.products))
      .catch(err => console.error("Ürünler alınamadı:", err));
  }, [id]);

  return (
    <div className="subcategory-container">
      <h3 className="subcategory-title"> Kategoriye Ait Ürünler</h3>
      <div className="product-grid">
        {products.map(prod => (
          <div className="product-card" key={prod.id}>
            <img src={prod.image} alt={prod.name} className="product-image" />
            <h4 className="product-name">{prod.name}</h4>
            <p className="product-description">{prod.description}</p>
            <p className="product-price">₺{prod.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SubcategoryProducts;
