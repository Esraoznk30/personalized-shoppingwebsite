import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa"; // Kalp ikonu
import Homepage from "../Homepage/Homepage";
import axios from "axios";
import './ProductDetails.css';

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        // Ürün bilgisi çek
        axios.get(`http://localhost:8080/api/products/${id}`)
            .then((response) => {
                setProduct(response.data);
                setIsLoading(false);

                // Favorilere eklenmiş mi kontrol et (isteğe bağlı)
                checkIfFavorite(response.data.id);
            })
            .catch((err) => {
                setError("Ürün detayları alınırken bir hata oluştu.");
                console.error(err);
                setIsLoading(false);
            });
    }, [id]);

    const checkIfFavorite = (productId) => {
        const userId = localStorage.getItem("userId");
        if (!userId) return; // Eğer kullanıcı giriş yapmamışsa favori kontrolü yapma

        axios.get(`http://localhost:8080/api/favorites/${userId}/${productId}`)
            .then((response) => {
                if (response.data) {
                    setIsFavorite(true);
                }
            })
            .catch((error) => {
                console.error("Favori kontrolü yapılırken hata:", error);
            });
    };

    const toggleFavorite = async () => {
        const userId = localStorage.getItem("userId");

        if (!userId) {
            alert("Favorilere eklemek için giriş yapmalısınız.");
            return;
        }

        if (!isFavorite) {
            try {
                const response = await axios.post(`http://localhost:8080/api/favorites/${userId}/${product.id}`);
                console.log("Favorilere eklendi:", response.data);

                setIsFavorite(true); // Başarılı olunca kalbi kırmızı yap
                alert("Ürün favorilere eklendi!");
            } catch (error) {
                console.error("Favorilere eklenirken hata oluştu:", error);
                alert("Ürün favorilere eklenemedi.");
            }
        } else {
            alert("Bu ürün zaten favorilerde.");
        }
    };

    const addToCart = async (product) => {
        const userId = localStorage.getItem("userId");

        if (!userId) {
            alert("Sepete eklemek için giriş yapmalısınız.");
            return;
        }

        try {
            const response = await fetch(`http://localhost:8080/api/cart/add/${userId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    product: {
                        id: product.id
                    },
                    quantity: 1,
                }),
            });

            if (response.ok) {
                alert(`${product.name} sepete eklendi!`);
                navigate("/sepetim");
            } else {
                const errorMessage = await response.text();
                console.error("Sepete eklerken bir hata oluştu:", errorMessage);
                alert(errorMessage || "Sepet güncellenemedi.");
            }
        } catch (error) {
            console.error("Sepete eklerken bir hata oluştu:", error);
            alert("Bir hata oluştu, lütfen tekrar deneyin.");
        }
    };

    if (isLoading) return <p>Yükleniyor...</p>;
    if (error) return <p className="error-message">{error}</p>;
    if (!product) return <p>Ürün bulunamadı.</p>;

    return (
        <div className="product-detail-container">
            <Homepage />
            <div className="product-detail">
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-detail-image"
                />
                <div className="product-detail-info">
                    <h2>{product.name}</h2>
                    <p><strong>Fiyat:</strong> {product.price} TL</p>
                    <p><strong>Açıklama:</strong> {product.description}</p>
                </div>
            </div>

            <div>
                {/* Sepete Ekle Butonu */}
                <button
                    className="add-to-cart-button"
                    onClick={() => addToCart(product)}  // Burada ürünü fonksiyona gönderiyoruz
                >
                    Sepete Ekle
                </button>

                {/* Kalp simgesi */}
                <FaHeart
                    onClick={toggleFavorite}
                    style={{
                        fontSize: "2rem",
                        color: isFavorite ? "red" : "gray",
                        cursor: "pointer",
                        transition: "color 0.3s"
                    }}
                />
            </div>
        </div>
    );
}

export default ProductDetails;
