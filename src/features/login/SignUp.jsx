import { useState } from "react"
import Button from "../../ui/Button";
import { useAuth } from "../../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import Header from "../../ui/Header";
import Footer from "../../ui/Footer";

export default function SignUp() {
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [name,setName]=useState('');
    const [confirmPwd,setConfirmPwd]=useState('');
    const {signUp}=useAuth();

    const navigate=useNavigate();

    async function handleSubmit(e){
        try{
            e.preventDefault();
            const result=await signUp(email,password,name,confirmPwd);
            navigate('/app/tours');
        }catch(err){
            console.log(err);
        }
    }
  return (
    <>
    <div className="border  w-[40%] mr-auto mx-auto mt-[120px] px-20 py-10 shadow-xl rounded-lg" >
      <h1 className="text-green-600 uppercase text-2xl mb-3">Create Your Account</h1>
      <form>
      <div className="mb-5">
          <label className="text-sm font-semibold text-stone-400">Your Name</label>
          <input className="w-full bg-slate-100 px-3 py-3 rounded-lg" type="text" name='name' value={name} onChange={(e)=>setName(e.target.value)}/>
        </div>
        <div className="mb-5">
          <label className="text-sm font-semibold text-stone-400">Email address</label>
          <input className="w-full bg-slate-100 px-3 py-3 rounded-lg" type="email" name='email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
        </div>
        <div className="mb-5">
          <label className="text-sm font-semibold text-stone-400">Password</label>
          <input className="w-full bg-slate-100 px-3 py-3 rounded-lg" type="password" name='pasword' value={password} onChange={(e)=>setPassword(e.target.value)}/>
        </div>
        <div className="mb-5">
          <label className="text-sm font-semibold text-stone-400">Confirm password</label>
          <input className="w-full bg-slate-100 px-3 py-3 rounded-lg" type="password" name='confirmPwd' value={confirmPwd} onChange={(e)=>setConfirmPwd(e.target.value)}/>
        </div>
        <Button onClick={handleSubmit}>Sign Up</Button>
      </form>
    </div>
    </>
  )
}
