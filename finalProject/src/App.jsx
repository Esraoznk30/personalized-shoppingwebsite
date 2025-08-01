import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Homepage from './assets/components/Homepage/Homepage';
import Product from './assets/components/Products/Product';
import ProductDetails from './assets/components/Products/ProductDetails';
import Login from './assets/components/Login/Login';
import Person from './assets/components/Person/Person';
import Favorite from './assets/components/Favorite/Favorite';
import Cart from './assets/components/Cart/Cart';
import Register from './assets/components/Login/Register';
import Logout from './assets/components/Login/Logout';
import UserOrders from './assets/components/UserOrder/UserOrders';
import AdminUsers from './assets/components/Admin/AdminUsers';
import './App.css';
import AdminProducts from './assets/components/Admin/AdminProducts';
import AdminOrders from './assets/components/Admin/AdminOrders';
import Home from'./assets/components/Home/Home';
import Subcategory from './assets/components/Home/SubcategoryProducts';

function App() {
  const [email, setEmail] = useState('');
  const [isLogged, setIsLogged] = useState(false);
  const [userid, setUserid] = useState(localStorage.getItem('userId'));  // userId state

  useEffect(() => {
    const storedEmail = localStorage.getItem('email');
    const storedUserid = localStorage.getItem('userId');  // localStorage'dan doğru key ile alınacak

    if (storedEmail && storedUserid) {
      setEmail(storedEmail);      // email'i state'e set ediyoruz
      setUserid(storedUserid);    // userid'yi state'e set ediyoruz
      setIsLogged(true);          // Kullanıcı giriş yapmış durumda
    }
  }, []);

  return (
    <Router>
      <Homepage email={email} setEmail={setEmail} isLogged={isLogged} setIsLogged={setIsLogged} />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/urunler" element={<Product />} />
        <Route path="/urunlerim" element={<Product />} />
        <Route path="/giris-yap" element={<Login setEmail={setEmail} setIsLogged={setIsLogged} />} />
        <Route path="/calisanlar" element={<Person />} />
        <Route path="/favoriler" element={<Favorite />} />
        <Route path="/favorilerim" element={<Favorite />} />
        <Route path="/urun-detay/:id" element={<ProductDetails />} />
        <Route path="/sepetim" element={<Cart />} />
        <Route path="/sepet" element={<Cart />} />
        <Route path="/logout" element={<Logout setEmail={setEmail} setIsLogged={setIsLogged} setUserid={setUserid} />} />
        <Route path="/uye-ol" element={<Register />} />
        <Route path="/siparisler" element={<UserOrders />} />
        <Route path="/kullanicilar" element={<AdminUsers />} />
        <Route path="/urun-yonetimi" element={<AdminProducts />} />
        <Route path="/tum-siparisler" element={<AdminOrders />} /> 
        <Route path="/giris" element={<Login setEmail={setEmail} setIsLogged={setIsLogged} />} />
        <Route path="/subcategory/:id" element={<Subcategory/>}></Route>
      </Routes>
    </Router>
  );
}

export default App;
