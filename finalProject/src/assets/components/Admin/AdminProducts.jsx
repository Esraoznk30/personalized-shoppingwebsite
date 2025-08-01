import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminProducts.css';
import { Link } from 'react-router-dom';

function AdminProducts() {
  const [product, setProduct] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    subcategoryId: ''
  });

  const [subcategories, setSubcategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
   
  const handleDelete = (id) => {
    if (window.confirm('Bu ürünü silmek istediğinize emin misiniz?')) {
      axios.delete(`http://localhost:8080/api/products/${id}`)
        .then(() => {
          alert('Ürün başarıyla silindi.');
          // Ürünler listesini güncelle:
          setProducts(prevProducts => prevProducts.filter(prod => prod.id !== id));
        })
        .catch(() => alert('Ürün silinirken bir hata oluştu!'));
    }
  };
 
  useEffect(() => {
    axios.get('http://localhost:8080/api/products')
      .then(res => {
        setProducts(res.data);
        setIsLoading(false);
      })
      .catch(err => {
        setError('Ürünler alınırken bir hata oluştu.');
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    axios.get('http://localhost:8080/api/subcategories')
      .then(res => setSubcategories(res.data))
      .catch(err => console.error('Alt kategoriler alınamadı:', err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const postData = {
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      subcategory: { id: parseInt(product.subcategoryId) }
    };

    axios.post('http://localhost:8080/api/products', postData)
      .then(() => {
        alert('Ürün başarıyla eklendi!');
        setProduct({ name: '', description: '', price: '', image: '', subcategoryId: '' });
        return axios.get('http://localhost:8080/api/products');
      })
      .then(res => setProducts(res.data))
      .catch(() => alert('Ürün eklenirken bir hata oluştu!'));
  };

  return (
    <div className="admin-page-wrapper">
      {/* Sol taraf: Form */}
      <div className="admin-products-container">
        <h3>Yeni Ürün Ekle</h3>
        <form onSubmit={handleSubmit} className="admin-product-form">
          <label>Ürün Adı:</label>
          <input type="text" name="name" value={product.name} onChange={handleChange} required />

          <label>Açıklama:</label>
          <textarea name="description" value={product.description} onChange={handleChange} required></textarea>

          <label>Fiyat:</label>
          <input type="number" name="price" value={product.price} onChange={handleChange} required />

          <label>Resim URL:</label>
          <input type="text" name="image" value={product.image} onChange={handleChange} required />

          <label>Alt Kategori Seçin:</label>
          <select name="subcategoryId" value={product.subcategoryId} onChange={handleChange} required>
            <option value="">-- Seçiniz --</option>
            {subcategories.map(sub => (
              <option key={sub.id} value={sub.id}>{sub.name}</option>
            ))}
          </select>

          <button type="submit">Ürünü Kaydet</button>
        </form>
      </div>

      {/* Sağ taraf: Ürün listesi */}
      <div className="product-list-container">
        <h2>Ekli Ürünler</h2>
        {isLoading && <p>Yükleniyor...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <div className="product-grid">
          {products.map(prod => (
            <div className="product-card" key={prod.id}>
              <img src={prod.image} alt={prod.name} className="product-image" />
              <h3>{prod.name}</h3>
              <p>Fiyat: {prod.price} TL</p>
              <button 
                className="delete-button" 
                onClick={() => handleDelete(prod.id)}
              >
                Ürünü Sil
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminProducts;
