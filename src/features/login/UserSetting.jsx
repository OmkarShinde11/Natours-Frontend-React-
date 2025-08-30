import { useState } from "react";
import Button from "../../ui/Button";
import LinkButton from "../../ui/LinkButton";
import { useAuth } from "../../Context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function UserSetting() {
    const [password,setPassword]=useState('');
    const [newpassword,setNewPassword]=useState('');
    const [confNewpassword,setConfNewPassword]=useState('');
    const [userFile,setUserFile]=useState(null);
    const [userName,setUserName]=useState(null);
    const [email,setEmail]=useState(null);
    const navigate=useNavigate();

    const options=['jpeg','png','jpg'];

    const {changePassword,updateMe,user}=useAuth();
    async function handleSubmit(e){
        try{
            e.preventDefault();
            if(password ==='' || newpassword === '' || confNewpassword === '')return;
            let data={
                currentPassword:password,
                newPassword:newpassword,
                newPasswordConfirm:confNewpassword
            }
            await changePassword(data);
            navigate('/app/tours');
        }catch(err){
            console.log(err);
        }
    }

    async function fileUpload(e){
        const selectedFile=e.target.files[0];
        if(!options.includes(selectedFile.type.split('/')[1])) return;
        setUserFile(selectedFile);
    }

    async function handleSubmit1(e){
        e.preventDefault();
        const data=new FormData();
        if(userFile)data.append('photo',userFile);
        if(userName)data.append('name',userName);
        if(email)data.append('email',email);
        await updateMe(data);
    }

  return (
    <div className="shadow-xl rounded-lg max-w-5xl mx-auto mt-20">
    <div className="grid grid-cols-2 gap-5">
        <div className="bg-gradient-to-br from-[#7dd56f] to-[#28b487] opacity-90 px-10 py-10">
            <ul className="space-y-2">
                {/* <li><LinkButton type='Secondary'>My Reviews</LinkButton></li> */}
                <li><LinkButton type='Secondary' to='/myBooking'>My Booking</LinkButton></li>
            </ul>
        </div>
        <div className="mt-10">
            <div className="border-b-2 border-slate-300">
                <h1 className="text-2xl text-green-500 font-semibold">Your Account Settings</h1>
                <form className="mt-10  pr-10">
                    <div className="mb-5">
                        <label className="text-sm font-semibold text-stone-400">Name</label>
                        <input className="w-full bg-slate-100 px-3 py-3 rounded-lg" defaultValue={user?.name} type="text" onChange={(e)=>setUserName(e.target.value)} name='userName'/>
                    </div>
                    <div className="mb-5">
                        <label className="text-sm font-semibold text-stone-400">Email Address</label>
                        <input className="w-full bg-slate-100 px-3 py-3 rounded-lg" type="email" defaultValue={user?.email}  onChange={(e)=>setEmail(e.target.value)} name='userEmail'/>
                    </div>
                    <div>
                        <label className="text-sm font-semibold text-stone-400">Uplopad Image</label>
                        <input className="w-full bg-slate-100 px-3 py-3 rounded-lg" type="file" onChange={fileUpload}/>
                    </div>
                    <div className="text-right mb-5">
                        <Button type='Primary' onClick={handleSubmit1}>Save Settings</Button>
                    </div>
                </form>
            </div>
            <div className="mt-10">
                <h1 className="text-2xl text-green-500 font-semibold">Password Change</h1>
                <form className="mt-10  pr-10">
                    <div className="mb-5">
                        <label className="text-sm font-semibold text-stone-400" value={password}>Current Password</label>
                        <input className="w-full bg-slate-100 px-3 py-3 rounded-lg" type='password' name='currentPwd' onChange={(e)=>setPassword(e.target.value)}/>
                    </div>
                    <div className="mb-5">
                        <label className="text-sm font-semibold text-stone-400"value={newpassword}>New Password</label>
                        <input className="w-full bg-slate-100 px-3 py-3 rounded-lg" type='password' onChange={(e)=>setNewPassword(e.target.value)} name='newPwd' />
                    </div>
                    <div className="mb-5">
                        <label className="text-sm font-semibold text-stone-400" value={confNewpassword}>Confirm Password</label>
                        <input className="w-full bg-slate-100 px-3 py-3 rounded-lg" type='password' onChange={(e)=>setConfNewPassword(e.target.value)} name='confirmNewPwd'/>
                    </div>
                    <div className="text-right">
                        <Button type="Primary" onClick={handleSubmit}>Save Password</Button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    </div>
  )
}
