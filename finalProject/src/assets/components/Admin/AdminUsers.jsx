import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminUsers.css';  // CSS dosyasını import et

function AdminUsers() {
  const [userAdmin, setUserAdmin] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/user/')
      .then(response => {
        setUserAdmin(response.data);
      })
      .catch(error => {
        console.error('Kullanıcılar alınamadı:', error);
      });
  }, []);

  return (
    <div className="admin-users-container">
      <h3>KULLANICI BİLGİLERİ</h3>
      <ul className="admin-users-list">
        {userAdmin.map((user, index) => (
          <li key={index}>
            <strong>Ad:</strong> {user.username} <br />
            <strong>Email:</strong> {user.mail}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminUsers;
