import { useState } from "react"
import Button from "../../ui/Button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import Header from "../../ui/Header";
import Footer from "../../ui/Footer";
import LinkButton from "../../ui/LinkButton";

export default function Login() {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const navigate=useNavigate();
  const {login}=useAuth();
  async function handleSubmit(e){
      try{
        e.preventDefault();
        await login(email,password);
          navigate('/app/tours');
      }catch(err){
        console.log(err);
      }
  }

  function navigation(e){
    e.preventDefault();
    navigate('/signUp')
  }

  return (
    <>
    <div className="border  w-[40%] mr-auto mx-auto mt-[90px] px-20 py-10 shadow-xl rounded-lg" >
      <h1 className="text-green-600 uppercase text-2xl mb-3">Log In To Your Account</h1>
      <form>
        <div className="mb-5">
          <label className="text-sm font-semibold text-stone-400">Email address</label>
          <input className="w-full bg-slate-100 px-3 py-3 rounded-lg" type="email" name='email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
        </div>
        <div className="mb-5">
          <label className="text-sm font-semibold text-stone-400">Password</label>
          <input className="w-full bg-slate-100 px-3 py-3 rounded-lg" type="password" name='pasword' value={password} onChange={(e)=>setPassword(e.target.value)}/>
        </div>
        <div className="space-x-4">
        <Button onClick={handleSubmit}>Login</Button><span>OR</span>
        <Button onClick={navigation}>Create Account</Button>
        </div>
      </form>
    </div>
    </>
  )
}
