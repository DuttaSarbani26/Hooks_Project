import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import AxiosInstance from "../../../../api/axios/axios";
import { endPoints } from "../../../../api/endPoints/endPoints";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";
import defaultImg from "../../../assets/Image/defaultImg.jpg";
// import { navigate } from "react-router-dom";


const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "password must be at least 6 characters")
    .max(20, "password cannot exceed 20 characters")
    .required("password is required"),
});

export default function Login() {
 
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    const loginData = {
      email: data.email,
      password: data.password,
    };

    try {
      const response = await AxiosInstance.post(
        endPoints.auth.signIn,
        loginData);
         console.log(response);

      if (response.data.status === true) {
        alert(response.data.message);
        navigate("/product/createProduct")
        sessionStorage.setItem("token", response.data.token);

      } else {
        alert(response.data.message);
      }
    } catch {
      console.log("error");
    }
  };

 
  const savedProfileImage = localStorage.getItem("profileImage");

  return (

      <div className="login-card">
        <div className="login-image-container">
          <img
            src={savedProfileImage ? savedProfileImage : defaultImg}
            alt="login"
            className="login-image"
          />
        </div>

        <h3 className="login-title">Hello.. Welcome!!</h3>

        <form onSubmit={handleSubmit(onSubmit)} className="login-form">
          <input
            type="text"
            placeholder="User Name"
            {...register("email")}
          />
          {errors.email && (
            <span className="error">{errors.email.message}</span>
          )}

          <input
            type="password"
            placeholder="Password"
            {...register("password")}
          />
          {errors.password && (
            <span className="error">{errors.password.message}</span>
          )}

          <div className="login-options">
           

            <Link to="/auth/reset-password-link" className="forgot-link">
              Forgot Password?
            </Link>
          </div>
          
        

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <p className="register-text">
          Don't have an account?
          <Link to="auth/register" className="register-link">
            Register here
          </Link>
        </p>
      </div>
    
  
        );
}