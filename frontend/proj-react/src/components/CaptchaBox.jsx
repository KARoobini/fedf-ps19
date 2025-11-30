import { useState, useEffect } from "react";

export default function CaptchaBox({ value, setValue, captcha, setCaptcha }) {

  // Generate 5 digit string captcha
  const generateCaptcha = () => {
    const code = Math.floor(10000 + Math.random() * 90000).toString(); 
    setCaptcha(code);
  };

  // Generate once on Load
  useEffect(() => {
    generateCaptcha();
  }, []);

  return (
    <div style={{ marginTop: "12px" }}>

      <label><b>Captcha*</b></label>

      {/* User Enter Box */}
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}   // FIXED
        placeholder="Enter Captcha"
        style={{
          width: "100%", padding: "10px", marginTop: "6px",
          borderRadius: "6px", border: "1px solid #bbb"
        }}
      />

      {/* Captcha Display Box */}
      <div style={{
        marginTop: "8px", background: "#D1FFD1",
        padding: "12px", borderRadius: "6px",
        fontSize: "22px", letterSpacing: "4px",
        fontWeight: "bold", textAlign: "center"
      }}>
        {captcha}
      </div>

      <p
        style={{ marginTop: "6px", cursor: "pointer", color: "blue" }}
        onClick={generateCaptcha}
      >
        🔄 Refresh
      </p>

    </div>
  );
}
