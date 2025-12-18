import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './pages/auth/login/login'
import { BrowserRouter, Route, Navigate, Routes } from 'react-router-dom'
import Register from './pages/auth/register/register'
import OtpPage from './pages/auth/otp/otp'
import ResetEmail from './pages/auth/forgotPassword/resetEmail/resetEmail'
import ResetLink from './pages/auth/forgotPassword/resetLink/resetLink'
import CreateProduct from './pages/product/createProduct/createProduct'
import ProductList from './pages/product/productList/productList'
import UpdateProduct from './pages/product/updateProduct/updateProduct'
import SweetAlert from '../component/sweetAlert/sweetAlert'
import UpdatePassword from './pages/auth/updatePassword/updatePassword'
import ProfileDetails from './pages/auth/profileDetails/profileDetails'






function Private({ children }) {
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");
  return token != null || token != undefined ? (
    children
  ) : (
    <>
    <Navigate to={"/"} />
    {alert("Login First")}
    </>
  );
}

function App() {

  const publicRoute =[
        {
          path: `/`,
          component: <Login/>
        },
         {
          path: `/auth/register`,
          component: <Register/>
        },
         {
          path: `/auth/otp`,
          component: <OtpPage/>
        },
        {
          path: `auth/update-password`,
          component: <UpdatePassword/>
        },
        {
          path: `/auth/reset-password-link`,
          component: <ResetEmail/>
        },
        {
          path: `/auth/reset-password/:userId/:token`,
          component: <ResetLink/>
        },
         {
          path: `/auth/profile`,
          component: <ProfileDetails/>
        }
  ]
  
  const privateRoute=[

    {
          path: `/product/createProduct`,
          component: <CreateProduct/>
        },
        {
          path: `/product/productList`,
          component: <ProductList/>
        },
        {
          path: `/product/update/:id`,
          component: <UpdateProduct/>
        }
  ]

  return (
    <>
     <BrowserRouter>
     <Routes>
      {
      publicRoute.map((item) => {
        return <Route path= {item.path} element = {item.component} />
      })
    },
      {
      privateRoute.map((item) => {
        return <Route path= {item.path} element = {<Private>{item.component}</Private>}/>
      })
    }
  
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App