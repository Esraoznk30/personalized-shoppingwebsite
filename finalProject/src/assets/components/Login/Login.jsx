import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ setEmail, setIsLogged }) => {
  const [emailInput, setEmailInput] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!emailInput || !isValidEmail(emailInput)) {
        setError("Geçersiz e-posta adresi.");
        return;
    }
    if (!password) {
        setError("Şifre girilmesi gerekiyor.");
        return;
    }

    try {
        const response = await fetch('http://localhost:8080/user/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mail: emailInput, password }),
        });

        if (response.ok) {
            const data = await response.json(); // Backend'den gelen veriyi alıyoruz
            console.log("Backend verisi:", data); // Bu satırla gelen veriyi konsola yazdırıyoruz.
            console.log(data.id)
            // Burada gelen veriyi kontrol ediyoruz:
            if (data.mail && data.id) { // Eğer mail ve id varsa
                setError('');
                localStorage.setItem('email', data.mail); // Email'i localStorage'a kaydediyoruz
                localStorage.setItem('userId', data.id); 
               localStorage.setItem('userRole',data.role);
               console.log('kullanıcı role:',localStorage.getItem('userRole'));
                console.log('kullanıcı id:',localStorage.getItem('userId'));// **Kullanıcı ID'sini kaydediyoruz
                setEmail(data.mail); // email state'ini güncelliyoruz
                setIsLogged(data.isLoggedIn === 1); // Kullanıcı giriş yaptıysa
                if(localStorage.getItem("userRole")=="ADMIN")
                  navigate('/urun-yonetimi')
                  else
                navigate('/urunler'); // Başarıyla giriş yapıldıysa yönlendirme yapıyoruz
            } else {
                setError("Giriş başarısız.");
            }
        } else {
            const errorMessage = await response.json();
            setError(errorMessage.message || "Giriş başarısız.");
        }
    } catch (err) {
        setError("Bir hata oluştu. Lütfen tekrar deneyin.");
    }
};


  return (
    <div className="login-form">
      <h2>Giriş Yap</h2>
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label htmlFor="email">E-posta</label>
          <input
            type="email"
            id="email"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            placeholder="E-posta adresinizi girin"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Şifre</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Şifrenizi girin"
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        <button type="submit" className="login-button">Giriş Yap</button>
      </form>
    </div>
  );
};

export default Login;
