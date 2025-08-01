import React, { useEffect, useState } from 'react';
import Homepage from '../Homepage/Homepage';
import axios from 'axios';

function Person() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPerson = async () => {
      try {
        const response = await axios.get('http://localhost:8080/user/');
        console.log(response.data); // API'den gelen yanıtı kontrol et

        // API yanıtını kontrol et ve diziyi al
        if (Array.isArray(response.data)) {
          setUsers(response.data); // Veriler doğru formatta geldiyse state'e aktarılıyor
        } else if (response.data.data && Array.isArray(response.data.data)) {
          // Eğer veriler 'data' içinde ise
          setUsers(response.data.data); 
        } else {
          console.error("API'den beklenen dizi formatında veri gelmedi");
          setError("Veri formatı hatası");
        }
      } catch (error) {
        console.error("API isteği sırasında hata oluştu:", error.message);
        setError("Veri yüklenirken bir hata oluştu.");
      }
    };

    fetchPerson();
  }, []);

  return (
    <div>
      <Homepage />
      <h1>KİŞİ LİSTESİ</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>} {/* Hata mesajı göster */}
      <ul>
        {users.length > 0 ? (
          users.map((person) => (
            <li key={person.id}>
              {person.username} - {person.mail} - {person.address}
            </li>
          ))
        ) : (
          <p>Veriler yükleniyor veya boş...</p>
        )}
      </ul>
    </div>
  );
}

export default Person;
