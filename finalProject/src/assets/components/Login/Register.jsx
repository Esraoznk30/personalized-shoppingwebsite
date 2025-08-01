import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Homepage from '../Homepage/Homepage'; 

function Register() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [address, setAddress] = useState('');
    const [error, setError] = useState(null); // Başlangıçta hata null
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const user = { username, mail: email, password };

        try {
            const response = await axios.post('http://localhost:8080/user/register', user, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            // Başarılı kayıt sonrası gelen yanıt
            if (response.status === 200) {
                alert('Kayıt başarılı! Giriş yapabilirsiniz.');
                navigate('/giris-yap');  // Kayıt sonrası giriş sayfasına yönlendir
            }
        } catch (err) {
            // Hata durumunda gelen yanıt
            if (err.response) {
                // Hata nesnesinden anlamlı bir mesaj al
                setError(err.response.data.message || 'Bir hata oluştu, lütfen tekrar deneyin.');
            } else {
                setError('Bir hata oluştu, lütfen tekrar deneyin.');
            }
        }
    };

    return (
        <div>
             <Homepage />
            <h2>Üye Ol</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Kullanıcı Adı</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>E-posta</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Adres</label>
                    <input
                        type="address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Şifre</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                {error && <p style={{ color: 'red' }}>{error}</p>} {/* Hata mesajı burada doğru şekilde gösterilecek */}
                <button type="submit">Kayıt Ol</button>
            </form>
        </div>
    );
}

export default Register;
