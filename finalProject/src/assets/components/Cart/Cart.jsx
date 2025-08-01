import React, { useState, useEffect } from "react";
import Homepage from "../Homepage/Homepage";
import './Cart.css';
import axios from 'axios';


function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const userId = localStorage.getItem('userId');
  const [suggestedProducts, setSuggestedProducts] = useState([]);


  // Toplam fiyatı hesaplayan yardımcı fonksiyon
  const calculateTotalPrice = (items) => {
    return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  };

  useEffect(() => {
    fetchCartItems();
  }, [userId]);

  const fetchCartItems = () => {
    if (!userId) {
      console.log("User not logged in.");
      return;
    }

    axios.get(`http://localhost:8080/api/cart/items/${userId}`)
      .then((res) => {
        setCartItems(res.data);
      })
      .catch((error) => {
        console.error("Sepet verileri alınırken bir hata oluştu:", error);
      });
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return; // 1’den düşükse işlem yapma
  
    axios.put(`http://localhost:8080/api/cart/update-quantity`, null, {
      params: {
        userId: userId,
        productId: productId,
        quantity: newQuantity
      }
    })
      .then(() => {
        fetchCartItems(); // Güncel sepeti tekrar çek
      })
      .catch(err => console.error("Miktar güncellenirken hata:", err));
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
  

  const removeItem = (productId) => {
    axios.delete(`http://localhost:8080/api/cart/remove/${userId}/${productId}`)
      .then(() => {
        const updatedItems = cartItems.filter(item => item.product.id !== productId);
        setCartItems(updatedItems);
      })
      .catch(err => console.error("Ürün silinirken hata:", err));
  };

  const totalPrice = calculateTotalPrice(cartItems);
  const checkoutCart = () => {
    axios.post(`http://localhost:8080/api/orders/checkout/${userId}`)
      .then(res => {
        alert("Sipariş başarıyla oluşturuldu!");
        setCartItems([]); // Sepeti temizle
      })
      .catch(error => {
        console.error("Sepet onaylanırken hata:", error);
        alert("Sepet onaylanamadı. Lütfen tekrar deneyin.");
      });
  };
  const fetchSuggestedProducts = () => {
    axios.get(`http://localhost:8080/api/suggestions/${userId}`)
      .then(res => {
        setSuggestedProducts(res.data);
      })
      .catch(err => {
        console.error("Önerilen ürünler alınırken hata:", err);
      });
  };
  useEffect(() => {
    fetchCartItems();
    fetchSuggestedProducts();
  }, [userId]);
  
  

  return (
    <div>
      <Homepage />
      <div className="cart-container">
        <h2>Sepetim</h2>
        {cartItems.length === 0 ? (
          <p>Sepetiniz boş.</p>
        ) : (
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li key={item.id} className="cart-item">
                <img src={item.product.image} alt={item.product.name} className="product-image" />
                <div className="product-details">
                  <p><strong>{item.product.name}</strong></p>
                  <p>Birim Fiyat: {item.product.price} TL</p>
                  <div className="quantity-controls">
  <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>-</button>
  <span>{item.quantity}</span>
  <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>+</button>
</div>

                  <p><strong>Ürün Toplamı: {item.product.price * item.quantity} TL</strong></p>
                  <button className="remove-button" onClick={() => removeItem(item.product.id)}>Sil</button>
                </div>
              </li>
            ))}
          </ul>
        )}
          {cartItems.length > 0 && (
          <div className="cart-total">
            <h3>Genel Toplam: {totalPrice} TL</h3>
            <div className="confirm-button-container">
            <button className="confirm-button" onClick={checkoutCart}>Sepeti Onayla</button>
            </div>
          </div>
        )}
       <div className="suggested-products-wrapper">
  <h3>Satın Alabileceğiniz Ürünler:</h3>
  {suggestedProducts.length === 0 ? (
    <p>Önerilen ürün bulunamadı.</p>
  ) : (
    <ul className="suggested-list">
      {suggestedProducts.map((product) => (
        <li key={product.id} className="suggested-item">
          <img src={product.image} alt={product.name} className="product-image" />
          <div className="product-details">
            <p><strong>{product.name}</strong></p>
            <p>Fiyat: {product.price} TL</p>
            <button onClick={() => addToCart(product)}>Sepete Ekle</button>
          </div>
        </li>
      ))}
    </ul>
  )}
</div>

 

       
      
      </div>
    </div>
  );
}

export default Cart;
