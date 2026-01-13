import React, { useEffect, useState } from 'react'
import { CartProvider } from './context/Cartcontext'
import {  Navigate, Route, Routes } from 'react-router-dom'
import AdminAddProduct from './components/Adminaddproduct';
import Productlist from './components/Productlist';
import Cart from './components/Cart';
import Success from './components/Sucess';
import Adminlogin from './components/Adminlogin';

const App = () => {
  const [isAdmin, setIsAdmin] = useState(false);

useEffect(()=>{
  if(localStorage.getItem('adminToken')){
    setIsAdmin(true);
  }
},[])
  return (
    <CartProvider>
        <div>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Productlist />
                  <Cart />
                </>
              }
            />
            <Route path="/success" element={< Success />} />
            <Route
            path="/admin"
            element={<Adminlogin  />}
          />
           <Route
            path="/admin/addProduct"
            element={
              isAdmin ?( 
              <AdminAddProduct/>
             ):(
              <Navigate to ="/admin" replace/>
            ) }
          />
          </Routes>
        </div>
    </CartProvider>

  )
}

export default App
