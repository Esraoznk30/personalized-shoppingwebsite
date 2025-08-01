import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Product.css';
import Homepage from '../Homepage/Homepage';

function Product() {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Backend'den ürünleri çekiyoruz
    useEffect(() => {
        axios
            .get('http://localhost:8080/api/products')
            .then(response => {
                // Gelen veriyi state'e kaydediyoruz
                console.log(response.data);
                setProducts(response.data);  // response.data, API'den gelen JSON verisidir
                setIsLoading(false); // Veriler yüklendikten sonra isLoading'i false yapıyoruz
            })
            .catch(error => {
                console.error('Error fetching products:', error);
                setIsLoading(false); // Hata durumunda da isLoading'i false yapıyoruz
                setError('Veri alınırken bir hata oluştu.');
            });
    }, []);  // Sadece component mount olduğunda çalışır

    if (isLoading) return <p className="loading-message">Ürünler yükleniyor...</p>;
    if (error) return <p className="error-message">{error}</p>;

    return (
        <div>
            {/* Navbar */}
            <Homepage />

            {/* Ürün Listesi */}
            <div className="product-container">
                <h1>Ürünlerimiz</h1>

                <div className="product-grid">
                    {products.map((product) => (
                        <div className="product-card" key={product.id}>
                            <img
                                src={product.image}
                                alt={product.name}
                                className="product-image"
                            />
                            <h3>{product.name}</h3>  {/* Burada products.name yerine product.name kullanılmalı */}
                            <p>Fiyat: {product.price} TL</p>
                            
                            <Link
                                to={`/urun-detay/${product.id}`}
                                className="details-link"
                            >
                                Detaylar
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Product;
