import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CaptchaBox from "../components/CaptchaBox";
import logo from "../assets/logo.png";

export default function Login(){

  const [email,setEmail] = useState("");
  const [pwd,setPwd] = useState("");
  const [captcha,setCaptcha] = useState("");
  const [entered,setEntered] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {

    if(entered !== captcha){
      alert("❗ Wrong Captcha");
      return;
    }

    const saved = JSON.parse(localStorage.getItem("userData"));

    if(saved && saved.email === email && saved.pwd === pwd){
      alert("Login Successful 🎉 Redirecting...");
      localStorage.setItem("user",email);
      navigate("/");      // HOME PAGE REDIRECT ✔
    }else{
      alert("Invalid Email or Password ❗");
    }
  };

  return(
    <div style={page}>
      <img src={logo} style={logoStyle}/>

      <div style={card}>
        <h2>Login</h2>

        <input style={input} value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"/>
        <input type="password" style={input} value={pwd} onChange={e=>setPwd(e.target.value)} placeholder="Password"/>

        <CaptchaBox value={entered} setValue={setEntered} captcha={captcha} setCaptcha={setCaptcha}/>

        <button style={btn} onClick={handleLogin}>Login</button>

        <p style={{marginTop:10}}>Don't have an account? <Link to="/signup">Signup</Link></p>
      </div>
    </div>
  );
}

const page = { textAlign:"center", paddingTop:"40px", background:"#F3F6FB", height:"100vh" };
const logoStyle = { width:"70px", borderRadius:"50%", marginBottom:"10px" };
const card = { width:"350px", margin:"auto", padding:"25px", background:"white", borderRadius:"12px", boxShadow:"0 0 12px rgba(0,0,0,0.12)" };
const input = { width:"100%", padding:"10px", marginTop:"10px", borderRadius:"6px", border:"1px solid #ddd" };
const btn = { width:"100%", marginTop:"12px", padding:"12px", background:"#063970", color:"white", border:"none", borderRadius:"6px", fontWeight:"600", cursor:"pointer" };
