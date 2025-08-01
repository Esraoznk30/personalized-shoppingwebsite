import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = ({ setEmail, setIsLogged, setUserid }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    console.log("Çıkış yapan kullanıcı ID:", userId);

    const logoutUser = async () => {
      try {
        console.log("logout için id:",userId)
        const response = await fetch(`http://localhost:8080/user/logout/${userId}`, {
          method: 'POST',
        });

        if (response.ok) {
          // Başarıyla çıkış yapıldı
          localStorage.removeItem('email');
          localStorage.removeItem('userId');
          setEmail('');
          setIsLogged(false);
          setUserid(''); // Kullanıcının ID bilgisini de sıfırlıyoruz
          navigate('/urunler'); 
        } else {
          console.error("Çıkış işlemi başarısız.");
        }
      } catch (error) {
        console.error("Hata oluştu:", error);
      }
    };

    if (userId) {
      logoutUser();
    } else {
      // userId yoksa zaten logout olmuş sayılır, anasayfaya yönlendir
      setUserid(''); // ID'yi sıfırlamayı unutmayalım
      navigate('/');
    }
  }, [navigate, setEmail, setIsLogged, setUserid]);

  return (
    <div className="logout-page">
      <h2>Çıkış Yapılıyor...</h2>
    </div>
  );
};

export default Logout;
