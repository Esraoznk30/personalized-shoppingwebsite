import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faBox, faHeart, faShoppingCart, faUser ,faBars} from '@fortawesome/free-solid-svg-icons';
import './Homepage.css';

function Homepage({ email, setEmail, isLogged, setIsLogged }) {
  const userRole = localStorage.getItem('userRole'); // admin veya user olabilir

  return (
    <div className="navbar">
      <ul className="navbar-links">

        {isLogged ? (
          userRole === 'ADMIN' ? (
            // ADMIN NAVBAR
            <>
              <li><FontAwesomeIcon icon={faHome} />VIVENA</li>
              <li><Link to="/urun-yonetimi">Ürünleri Yönet <FontAwesomeIcon icon={faBox} /></Link></li>
              <li><Link to="/kullanicilar">Kullanıcılar</Link></li>
              <li><Link to="/tum-siparisler">Siparişler <FontAwesomeIcon icon={faShoppingCart} /></Link></li>
              <li className="dropdown">
                <span className="dropdown-toggle">Yönetici <FontAwesomeIcon icon={faUser} /></span>
                <ul className="dropdown-menu">
                  <li>{email}</li>
                  <li><Link to="/logout">Çıkış Yap</Link></li>
                </ul>
              </li>
            </>
          ) : (
            // USER NAVBAR
            <>
              <li><Link to="/">  <FontAwesomeIcon icon={faBars} />Tüm Kategoriler</Link></li>
              <li><Link to="/urunlerim">Ürünler <FontAwesomeIcon icon={faBox} /></Link></li>
              <li><Link to="/favorilerim">Favorilerim <FontAwesomeIcon icon={faHeart} /></Link></li>
              <li><Link to="/sepetim">Sepetim <FontAwesomeIcon icon={faShoppingCart} /></Link></li>
              <li className="dropdown">
                <span className="dropdown-toggle">Hesabım <FontAwesomeIcon icon={faUser} /></span>
                <ul className="dropdown-menu">
                  <li>{email}</li>
                  <li><Link to="/siparisler">Siparişlerim</Link></li>
                  <li><Link to="/logout">Çıkış Yap</Link></li>
                </ul>
              </li>
            </>
          )
        ) : (
          // GİRİŞ YAPMAMIŞ KULLANICI NAVBAR
          <>
            <li><Link to="/">  <FontAwesomeIcon icon={faBars} />Tüm Kategoriler</Link></li>
            <li><Link to="/urunler">Ürünler <FontAwesomeIcon icon={faBox} /></Link></li>
            <li><Link to="/favoriler">Favorilerim <FontAwesomeIcon icon={faHeart} /></Link></li>
            <li><Link to="/sepet">Sepetim <FontAwesomeIcon icon={faShoppingCart} /></Link></li>
            <li className="dropdown">
              <span className="dropdown-toggle">Giriş Yap <FontAwesomeIcon icon={faUser} /></span>
              <ul className="dropdown-menu">
                <li><Link to="/giris">Giriş Yap</Link></li>
                <li><Link to="/uye-ol">Üye Ol</Link></li>
              </ul>
            </li>
          </>
        )}
      </ul>
    </div>
  );
}

export default Homepage;
