import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import AxiosInstance from "../../../../../api/axios/axios";
import { endPoints } from "../../../../../api/endPoints/endPoints";
import "./resetEmail.css";


const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
});

export default function ResetEmail() {
  const navigate = useNavigate();
  const { userId, token } = useParams();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    
    const linkData = {
      userId: userId,
      token: token,
      email: data.email,
    };

    try {
      const response = await AxiosInstance.post(
        endPoints.auth.resetEmail,
        linkData
      );
      console.log("🔗 Reset email response:", response);

      if (response.data.status === true) {
        alert("Reset link sent to your email!");
        navigate("/");
      } else {
        alert(response.data.message || "Please enter a valid email.");
      }
    } catch (error) {
      console.error("❌ Error sending reset link:", error);
      alert("Something went wrong! Please try again.");
    }
  };

  return (
    <div className="reset-email-container">
      <h3>Reset Your Password</h3>
      <p>
        User ID: <strong>{userId}</strong>
      </p>
      <p>
        Token: <strong>{token}</strong>
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="reset-email-form">
        <input
          type="text"
          placeholder="Enter your email"
          {...register("email")}
        />
        {errors.email && (
          <span className="error">{errors.email.message}</span>
        )}

        <button type="submit">Send Reset Link</button>
      </form>
    </div>
  );
}
