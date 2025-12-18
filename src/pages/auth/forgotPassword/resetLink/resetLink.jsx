
// import React from "react";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// // import AxiosInstance from "../../../../../api/axios/axios";
// import { Link,useNavigate, useParams } from "react-router-dom";
// import { endPoints } from "../../../../../api/endPoints/endPoints";
// import AxiosInstance from "../../../../../api/axios/axios";
// const schema = yup.object().shape({
//   password: yup
//     .string()
//     .min(6, "Old password must be at least 6 characters")
//     .required("Old password is required"),

//     confirm_password: yup
//     .string()
//     .min(6, "New password must be at least 6 characters")
//     .required("password is required"),
// });
// export default function ResetLink() {
//     const {userId, token} = useParams()
//     const navigate = useNavigate();
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(schema),
//   });
//   const handleUpdate = async (data) => {
//     let newPassword = {
//       password: data.password,
//       confirm_password: data.confirm_password,
//     };
//     try {
//       const response = await AxiosInstance.post(
//         `${endPoints.auth.resetLink}/${userId}/${token}`,
//         newPassword
//       );
//       if (response.data.status === true) {
//         alert(response.data.message);
//         sessionStorage.setItem("token", response.data.token);
//         navigate("/");
//       } else {
//         alert(response.data.message);
//       }
//     } catch (error) {
//       console.log("error",error);
//     }
//   };
//   return (
//     <>
//       <h1>Change Password</h1>

//       <form onSubmit={handleSubmit(handleUpdate)}>
//         {/* OLD PASSWORD */}
//         <label htmlFor="password">Password</label>
//         <input
//           id="password"
//           type="password"
//           placeholder="Enter your password"
//           {...register("password")}
//           style={{ marginBottom: "10px", marginLeft: "10px" }}
//         />
//         {errors.password && (
//           <span style={{ color: "red", marginLeft: "10px" }}>
//             {errors.password.message}
//           </span>
//         )}
//         <br />

//         {/* NEW PASSWORD */}
//         <label htmlFor="confirm_password">New Password</label>
//         <input
//           id="confirm_password"
//           type="password"
//           placeholder="Enter new password"
//           {...register("confirm_password")}
//           style={{ marginBottom: "10px", marginLeft: "10px" }}
//         />
//         {errors.confirm_password && (
//           <span style={{ color: "red", marginLeft: "10px" }}>
//             {errors.confirm_password.message}
//           </span>
//         )}
//         <br />

//         <input type="submit" value="Change Password" />
//         <Link to="/"></Link>
//       </form>
//     </>
//   );
// }















import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate, useParams } from "react-router-dom";
import { endPoints } from "../../../../../api/endPoints/endPoints";
import AxiosInstance from "../../../../../api/axios/axios";
import "./resetLink.css";

const schema = yup.object().shape({
  password: yup
    .string()
    .min(6, "Old password must be at least 6 characters")
    .required("Old password is required"),
  confirm_password: yup
    .string()
    .min(6, "New password must be at least 6 characters")
    .required("New password is required"),
});

export default function ResetLink() {
  const { userId, token } = useParams();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const handleUpdate = async (data) => {
    const newPassword = {
      password: data.password,
      confirm_password: data.confirm_password,
    };
    try {
      const response = await AxiosInstance.post(
        `${endPoints.auth.resetLink}/${userId}/${token}`,
        newPassword
      );
      if (response.data.status === true) {
        alert(response.data.message);
        sessionStorage.setItem("token", response.data.token);
        navigate("/");
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  return (
    
      <div className="reset-link-card">
        <h1>Change Password</h1>
        <form onSubmit={handleSubmit(handleUpdate)} className="reset-link-form">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            // placeholder="Enter your password"
            {...register("password")}
          />
          {errors.password && <span className="error">{errors.password.message}</span>}

          <label htmlFor="confirm_password">Confirm Password</label>
          <input
            id="confirm_password"
            type="password"
            // placeholder="Enter new password"
            {...register("confirm_password")}
          />
          {errors.confirm_password && (
            <span className="error">{errors.confirm_password.message}</span>
          )}

          <button type="submit" className="reset-btn">
            Change Password
          </button>

          <Link to="/"></Link>
        </form>
      </div>
   
  );
}
