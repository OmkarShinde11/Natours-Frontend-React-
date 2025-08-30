import { createContext, useContext, useEffect, useReducer } from "react";

const AuthContext=createContext();

const initialState={
    token:'',
    status:'idle',
    user:{},
}

function reducer(state,action){
    switch(action.type){
        case 'start':
            return {...state,status:action.payload};
        case 'setLogin':
            return {...state,token:action.payload.token,status:'idle',user:action.payload.user};
        case 'done':
            return {...state,status:'idle'};
        case 'logOut':
            return {...state,token:''}
        case 'updateToken':
            return { ...state,token:action.payload}
        case 'updateUser':
            return {...state,user:action.payload}
        default:
            throw new Error('action type is not there');
    }
}

function AuthProvider({children}){
    const [state,dispatch]=useReducer(reducer,initialState);
    const {token,status,user}=state;

    useEffect(()=>{
        const user=JSON.parse(localStorage.getItem('user'));
        const token=localStorage.getItem('token');
        if(user){
            dispatch({type:'setLogin',payload:{token,user}});
        }
    },[]);

    async function login(email,password){
            dispatch({type:'start',payload:'fetching'})
            const data={
                email,
                password,
            }
            const res=await fetch(`http://localhost:4201/api/v1/user/login`,{
                method:'POST',
                headers:{
                    "Content-Type": "application/json",
                },
                body:JSON.stringify(data),
            });
            if(!res.ok){
                const errorData=await res.json();
                dispatch({type:'done'});
                throw new Error(errorData.message || 'Auth Fail');
            }
            const result=await res.json();
            localStorage.setItem('token',result?.token);
            localStorage.setItem('user',JSON.stringify(result?.user));
            dispatch({type:'setLogin',payload:{token:result.token,user:result.user}});
    }

    async function signUp(email,password,name,confirmPwd){
        dispatch({type:'start',payload:'fetching'})
        const data={
            name,
            email,
            password,
            passwordConfirm:confirmPwd,
        }
        const res=await fetch(`http://localhost:4201/api/v1/user/SignUp`,{
            method:'POST',
            headers:{
                "Content-Type": "application/json",
            },
            body:JSON.stringify(data)
        });

        if(!res.ok){
            const errorData=await res.json();
            dispatch({type:'done'});
            throw new Error(errorData.message || 'Auth Fail');
        }
        const result=await res.json();
        // dispatch({type:'setLogin',payload:result.token});
        dispatch({type:'setLogin',payload:true});
    }

    function logOut(){
        dispatch({type:'logOut'});
    }

    async function changePassword(data){
        dispatch({type:'start',payload:'fetching'})
        const res=await fetch('http://localhost:4201/api/v1/user/updatePassword',{
            method:'PATCH',
            headers:{
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body:JSON.stringify(data)
        });
        if(!res.ok){
            const error=await res.json();
            throw(new Error(error.message));
        }
        const result=await res.json();
        localStorage.removeItem('token');
        localStorage.setItem('token',result.token);
        dispatch({type:'updateToken',payload:result.token})
    }

    async function updateMe(data){
        dispatch({type:'start',payload:'fetching'})
        const res=await fetch(`http://localhost:4201/api/v1/user/updateMe`,{
            method:'PATCH',
            headers:{
                "Authorization": `Bearer ${token}`,
            },
            body:data,
        });
        if(!res.ok){
            const error=await res.json();
            throw(new Error(error.message));
        }
        const result=await res.json();
        dispatch({type:'updateUser',payload:result?.data.newUser});
    }

    return (
        <AuthContext.Provider value={{
            token,
            login,
            signUp,
            status,
            logOut,
            user,
            changePassword,
            updateMe
        }}>{children}</AuthContext.Provider>
    )
};

function useAuth(){
    const context=useContext(AuthContext);
    return context;
};

export {useAuth,AuthProvider};