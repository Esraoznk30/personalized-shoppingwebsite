import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './UserOrder.css'
const UserOrders = () => {
  const [orders, setOrders] = useState([]);
  const userId = localStorage.getItem('userId'); // localStorage'dan userId alınır

  useEffect(() => {
    if (userId) {
      axios.get(`http://localhost:8080/api/orders/user/${userId}`)
        .then(response => {
          setOrders(response.data);
        })
        .catch(error => {
          console.error('Siparişler alınırken hata oluştu:', error);
        });
    }
  }, [userId]);

  return (
    <div className="container mt-4">
      <h2>📦 Siparişlerim</h2>
      {orders.length === 0 ? (
        <p>Henüz siparişiniz yok.</p>
      ) : (
        orders.map(order => (
          <div key={order.id} className="card mb-4">
            <div className="card-body">
              <h5 className="card-title">Sipariş No: {order.id}</h5>
              <p><strong>Tarih:</strong> {order.orderDate}</p>
              <p><strong>Durum:</strong> {order.status}</p>
              <p><strong>Adres:</strong> {order.shippingAddress}</p>
              <p><strong>Toplam Tutar:</strong> {order.totalPrice} TL</p>
              <h6>Ürünler:</h6>
              <ul>
                {order.orderItems.map(item => (
                  <li key={item.id}>
                    Ürün:{item.product.name}|Adet: {item.quantity} | Fiyat: {item.price} TL
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default UserOrders;
