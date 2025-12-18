import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import AxiosInstance from "../../../../api/axios/axios";
import { endPoints } from "../../../../api/endPoints/endPoints";
import { useNavigate } from "react-router-dom";

const schema = yup.object().shape({
  oldPassword: yup.string().required("Current password is required"),
  newPassword: yup.string()
    .min(6, "New password must be at least 6 characters")
    .max(20, "New password cannot exceed 20 characters")
    .required("New password is required"),
})
export default function UpdatePassword() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (data) => {
    try {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        alert("User not logged in");
        return;
      }

      const payload = {
        userId,
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
      };

      const response = await AxiosInstance.put(
        endPoints.auth.updatePassword,
        payload
      );

      console.log("Update Password Response:", response);

      if (response.data.status === true) {
        alert(response.data.message);

      
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }

        navigate("/profile");  
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Update password error:", error);
      alert("Something went wrong");
    }
  };

  return (
  
      <div className="auth-card">
        <h3>Update Password</h3>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">

          <input
            type="password"
            placeholder="Old Password"
            {...register("oldPassword")}
          />
          {errors.oldPassword && (
            <span className="error-msg">{errors.oldPassword.message}</span>
          )}

          <input
            type="password"
            placeholder="New Password"
            {...register("newPassword")}
          />
          {errors.newPassword && (
            <span className="error-msg">{errors.newPassword.message}</span>
          )}

          <button type="submit" className="auth-btn">
            Update
          </button>
        </form>
      </div>
   
  );
}