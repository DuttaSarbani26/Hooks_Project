import React, { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { endPoints } from "../../../../api/endPoints/endPoints";
import { useNavigate } from "react-router-dom";
import "./register.css";
import axios from "axios";
import AxiosInstance from "../../../../api/axios/axios";
import registerImage from "../../../assets/Image/registerImage.jpg";

const schema = yup.object().shape({
  name: yup
    .string()
    .min(2, "First Name must be at least 2 character")
    .required("First Name is required"),
  address: yup
    .string()
    .min(2, "Address must beat least 5 character")
    .required("Address is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "password must be at least 6 characters")
    .max(20, "password cannot exceed 20 characters")
    .required("password is required"),

  confirmPassword: yup
    .string()
    .min(6, "Confirm Password must be at least 6 characters")
    .max(20, "Confirm password cannot exceed 20 characters")
    .oneOf([yup.ref("password"), null], "Passwords must match")
    .required("Password is required"),

  profileImage: yup
    .mixed()
    .required("Image is required")
    .test(
      "fileExist",
      "Please select an image",
      (value) => value && value.length > 0
    )
    .test("fileType", "Unsupported file format", (value) =>
      value && value.length > 0
        ? ["image/jpeg", "image/jpg", "image/gif"].includes(value[0].type)
        : false
    ),
});

export default function Register() {
  const [img, setImg] = useState();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const imgChange = (e) => {
    const file = e.target.files[0];

    if (file && file.type.startsWith("image/")) {
      setImg(file);

      clearErrors("profileImage", file);
    } else {
      alert("please upload your img file");
    }
  };

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("address", data.address);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("confirmPassword", data.confirmPassword);
    formData.append("profileImage", img);

    try {
      const response = await AxiosInstance.post(
        endPoints.auth.signUp,
        formData
      );
      console.log("Sarbani", response);

      if (response.data.status == true) {
        alert(response.data.message);

        const userId = response.data.user.id;
        const userEmail = response.data.user.email;
        const token = response.data.token;

        const profileImageUrl = response.data.user.profileImage;

        if (userId && userEmail) {
          localStorage.setItem("userId", userId);
          localStorage.setItem("email", userEmail);

          navigate("/auth/otp");

          console.log("✅ Saved to localStorage:");
        } else {
          console.warn(
            "⚠️ userId or email missing in response:",
            response.data
          );
        }
      } else {
        alert(response.data.message);
      }
    } catch {
      console.log("error");
    }
  };

//   return (
//     <div className="auth-wrapper">
//       <div className="auth-card">
//         {/* LEFT IMAGE SECTION */}
//         <div className="auth-image-section">
//           <img src={registerImage} alt="Register" className="auth-side-image" />
//         </div>

//         {/* RIGHT FORM SECTION */}
//         <div className="auth-form-section">
//           <h3>Welcome...!!!</h3>
//           <h4>Create an Account</h4>

//           <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
//             <input
//               type="text"
//               placeholder="Name"
//               {...register("name", { required: true })}
//             />
//             {errors.name && (
//               <span className="error-msg">{errors.name.message}</span>
//             )}

//             <input
//               type="text"
//               placeholder="Address"
//               {...register("address", { required: true })}
//             />
//             {errors.address && (
//               <span className="error-msg">{errors.address.message}</span>
//             )}

//             <input
//               type="text"
//               placeholder="Email"
//               {...register("email", { required: true })}
//             />
//             {errors.email && (
//               <span className="error-msg">{errors.email.message}</span>
//             )}

//             <input
//               type="password"
//               placeholder="Password"
//               {...register("password", { required: true })}
//             />
//             {errors.password && (
//               <span className="error-msg">{errors.password.message}</span>
//             )}

//             <input
//               type="password"
//               placeholder="Confirm Password"
//               {...register("confirmPassword", { required: true })}
//             />
//             {errors.confirmPassword && (
//               <span className="error-msg">
//                 {errors.confirmPassword.message}
//               </span>
//             )}

//             <label className="file-label">Upload Image</label>
//             <input
//               type="file"
//               {...register("profileImage")}
//               onChange={imgChange}
//             />
//             {img && (
//               <img
//                 src={URL.createObjectURL(img)}
//                 alt="Preview"
//                 className="preview-img"
//               />
//             )}
//             {errors.profileImage && (
//               <span className="error-msg">{errors.profileImage.message}</span>
//             )}

//             <button type="submit" className="auth-btn">
//               Register
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }
    return (

      <div className="auth-card">
        <h3>Welcome...!!!</h3>
        <h4>Create an Account</h4>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
         
          <input
            type="text"
            placeholder="Name"
            {...register("name", { required: true })}
          />
          {errors.name && (
            <span className="error-msg">{errors.name.message}</span>
          )}
          
          <input
            type="text"
            placeholder="Address"
            {...register("address", { required: true })}
          />
          {errors.address && (
            <span className="error-msg">{errors.address.message}</span>
          )}
          
          <input
            type="text"
            placeholder="Email"
            {...register("email", { required: true })}
          />
          {errors.email && (
            <span className="error-msg">{errors.email.message}</span>
          )}
          
          <input
            type="password"
            placeholder="Password"
            {...register("password", { required: true })}
          />
          {errors.password && (
            <span className="error-msg">{errors.password.message}</span>
          )}
          
          <input
            type="password"
            placeholder="Confirm Password"
            {...register("confirmPassword", { required: true })}
          />
          {errors.password && (
            <span className="error-msg">{errors.confirmPassword.message}</span>
          )}

          <label className="file-label">Upload Image</label>
          <input
            type="file"
            {...register("profileImage")}
            onChange={imgChange}
          />
          <div>
            {img && (
              <img
                src={URL.createObjectURL(img)}
                alt="Preview"
                className="preview-img"
              />
            )}
            {errors.profileImage && (
              <span className="error-msg">{errors.profileImage.message}</span>
            )}
          </div>

          <button type="submit" className="auth-btn">
            Register
          </button>
        </form>
      </div>
    
  );
}