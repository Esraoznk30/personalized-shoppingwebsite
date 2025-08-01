import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Homepage from "../Homepage/Homepage";
import './Favorite.css';

function Favorite() {
  const [favorites, setFavorites] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId"); // Giriş yapan kullanıcının id'sini alıyoruz
  const [cartItems, setCartItems] = useState([]);
 
  useEffect(() => {
    if (!userId) {
      setError("Lütfen giriş yapın.");
      return;
    }

    fetchFavorites();
  }, [userId]);

  const fetchFavorites = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/favorites/${userId}`);
      if (response.ok) {
        const data = await response.json();
        setFavorites(data);
      } else {
        setError("Favoriler yüklenirken bir hata oluştu.");
      }
    } catch (err) {
      setError("Bir hata oluştu, lütfen tekrar deneyin.");
    }
  };

  const removeFromFavorites = async (productId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/favorites/${userId}/${productId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Favoriler listesinden ürünü kaldır
        setFavorites((prevFavorites) => prevFavorites.filter((product) => product.id !== productId));
      } else {
        alert("Favoriden ürün silinemedi.");
      }
    } catch (err) {
      console.error("Favoriden ürün silinirken hata oluştu:", err);
      alert("Favoriden ürün silinirken bir hata oluştu.");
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
  

  if (favorites.length === 0) {
    return (
      <div>
        <Homepage />
        <p className="favorites-empty">
          Favoriler listeniz boş. Ürün eklemek için <a href="/urunler">buraya</a> tıklayın.
        </p>
      </div>
    );
  }

  return (
    <div>
      <Homepage />
      <h1 className="favorites-title">Favorilerim</h1>
      <div className="favorites-container">
        {favorites.map((product) => (
          <div className="favorite-card" key={product.id}>
            <button className="favorite-remove" onClick={() => removeFromFavorites(product.id)}>
              &times;
            </button>
            <img src={product.image} alt={product.name} className="favorite-image" />
            <p className="favorite-name">{product.name}</p>
            <p className="favorite-price">{product.price} TL</p>
            <button className="favorite-add-to-cart" onClick={() => addToCart(product)}>
              Sepete Ekle
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorite;
