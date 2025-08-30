import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import LinkButton from "./LinkButton";
import Logo from "./Logo";
import { useEffect } from "react";
export default function Header() {
  const {token,logOut}=useAuth();
  const isLogin=token !=='' ? true :false;
  const navigate=useNavigate();
  const location=useLocation();

  function handleLogOut(){
    logOut();
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }
  return (
    <div className="bg-stone-600 flex justify-between items-center w-dvw px-10 py-4">
        <div>
            <LinkButton to='/app/Tours'>All Tours</LinkButton>
        </div>
        <div>
            <Logo src='https://natours-xbsh.onrender.com/img/logo-white.png' type='header'/>
        </div>
        <div className="space-x-5">
          {isLogin ? <LinkButton type='click' onClick={handleLogOut}>Log Out</LinkButton>
          :<LinkButton type='Primary' to='/login'>Log In</LinkButton>
          }
            {isLogin ? 
            <LinkButton to='/me'>Omkar</LinkButton>:
            <LinkButton type='Primary' to='/signUp'>Sign Up</LinkButton>
            }
        </div>
    </div>
  )
}
