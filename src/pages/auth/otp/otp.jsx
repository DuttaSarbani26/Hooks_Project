import React from "react";
import { endPoints } from "../../../../api/endPoints/endPoints";
import AxiosInstance from "../../../../api/axios/axios";
import "./otp.css";
import { useNavigate } from "react-router-dom";


export default function OtpPage() {
  const userId = localStorage.getItem("userId");
  const email = localStorage.getItem("email");
  const navigate = useNavigate()

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/g, "").slice(-1);
    e.target.value = value;
    if (value) {
      const next = document.getElementById(`otp-${index + 1}`);
      if (next) next.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let otpValue = "";
    for (let i = 0; i < 6; i++) {
      const box = document.getElementById(`otp-${i}`);
      otpValue += box.value;
    }

    const data = { userId, otp: otpValue };
    console.log("Payload sending to API:", data);

    try {
      const response = await AxiosInstance.post(endPoints.auth.otp, data);
      if (response.data.status === true) {
        alert("OTP Verified Successfully");
        navigate("/")
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.log("OTP verification failed", error);
    }
  };

  return (
    
      <div className="otp-card">
        <h2>🔐 OTP Verification</h2>
        <p>
          Please enter the 6-digit code sent to --<strong>{email}</strong>
        </p>

        <form onSubmit={handleSubmit}>
          <div className="otp-input-wrapper">
            {Array.from({ length: 6 }).map((_, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength="1"
                onChange={(e) => handleChange(e, index)}
                className="otp-input"
              />
            ))}
          </div>

          <button type="submit" className="otp-btn">
            Verify OTP
          </button>
        </form>
      </div>
    
  );
}