import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CaptchaBox from "../components/CaptchaBox";
import logo from "../assets/logo.png";

export default function Signup(){

  const [email,setEmail] = useState("");
  const [pwd,setPwd] = useState("");
  const [captcha,setCaptcha] = useState("");
  const [entered,setEntered] = useState("");

  const navigate = useNavigate();

  const handleSignup = (e)=>{
    e.preventDefault();

    if(entered !== captcha){
      alert("❗ Wrong Captcha");
      return;
    }

    const user = {email,pwd};
    localStorage.setItem("userData",JSON.stringify(user));

    alert("Signup Successful 🎉 Redirecting to Login...");
    navigate("/login");
  };

  return(
    <div style={page}>

      <img src={logo} style={logoStyle}/>

      <div style={card}>
        <h2>Create Account</h2>

        <input type="email" style={input} value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"/>
        <input type="password" style={input} value={pwd} onChange={e=>setPwd(e.target.value)} placeholder="Password"/>

        <CaptchaBox value={entered} setValue={setEntered} captcha={captcha} setCaptcha={setCaptcha}/>

        <button style={btn} onClick={handleSignup}>Signup</button>

        <p style={{marginTop:10}}>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}

const page = {
  textAlign:"center",
  paddingTop:"40px",
  background:"#F3F6FB",
  height:"100vh"
};
const logoStyle = { width:"70px", borderRadius:"50%", marginBottom:"10px" };
const card = { width:"350px", margin:"auto", padding:"25px", background:"white", borderRadius:"12px", boxShadow:"0 0 12px rgba(0,0,0,0.12)" };
const input = { width:"100%", padding:"10px", marginTop:"10px", borderRadius:"6px", border:"1px solid #ddd" };
const btn = { width:"100%", marginTop:"12px", padding:"12px", background:"#0A3F7D", color:"white", border:"none", borderRadius:"6px", fontWeight:"600", cursor:"pointer" };
