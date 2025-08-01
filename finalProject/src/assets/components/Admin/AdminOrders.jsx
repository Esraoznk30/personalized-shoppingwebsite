import React, { useEffect, useState } from 'react';
import './AdminOrders.css';

function AdminOrders() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8080/user/')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Yükleniyor...</p>;
  if (error) return <p>Hata: {error}</p>;

  return (
    <div className="admin-orders-container">
      <h2 className="admin-orders-title">Admin Sipariş Listesi</h2>

      {users.map(user => (
        <div key={user.id} className="user-orders">
          <h3 className="user-name">Kullanıcı: {user.username} ({user.mail})</h3>

          {user.order && user.order.length > 0 ? (
            user.order.map(order => (
              <div key={order.id} className="order-block">
                <h4 className="order-date">Sipariş Tarihi: {order.orderDate}</h4>

                <table className="order-table">
                  <thead>
                    <tr>
                      <th>Ürün Adı</th>
                      <th>Açıklama</th>
                      <th>Adet</th>
                      <th>Birim Fiyat</th>
                      <th>Toplam Fiyat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.orderItems.map(item => (
                      <tr key={item.id}>
                        <td>{item.product.name}</td>
                        <td>{item.product.description}</td>
                        <td>{item.quantity}</td>
                        <td>{item.product.price} ₺</td>
                        <td>{item.price * item.quantity} ₺</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <p><strong>Toplam Sipariş Tutarı:</strong> {order.totalPrice} ₺</p>
                <p><strong>Sipariş Durumu:</strong> {order.status}</p>
                <p><strong>Kargo Adresi:</strong> {order.shippingAddress}</p>
              </div>
            ))
          ) : (
            <p>Bu kullanıcıya ait sipariş bulunmamaktadır.</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default AdminOrders;
