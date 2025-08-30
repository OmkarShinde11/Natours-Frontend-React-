import { createContext, useContext, useEffect, useReducer, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";

const TourContext=createContext();
const initialState={
    Tour:[],
    status:'idle',
    selectedTour:{},
    startLocation:[],
    bookings:[],
}

function reducer(state,action){
    switch(action.type){
        case 'start':
            return {...state,status:action.payload}
        case 'getTour':
            return {...state,status:'idle',Tour:action.payload}
        case 'done':
            return {...state,status:'idle'}
        case 'setSingleTour':
            return {...state,status:'idle',selectedTour:action.payload,startLocation:action.payload?.startLocation?.coordinates}
        case 'setBookingData':
            return {
                ...state,status:'idle',bookings:action.payload
            }
        default:
            throw new Error('No such type of action are there')
    }
}

function TourProvider({children}){
    const [state,dispatch]=useReducer(reducer,initialState)
    const {Tour,status,selectedTour,startLocation,bookings}=state;
    const {token}=useAuth();
    const [localToken,setLocalToken]=useState(null);

    // here i use useEffect to get a token after authproivder render and token change from authContext so because of token change it goes in tourProivder and update localToken.
    useEffect(()=>{
        const token=localStorage.getItem('token');
        if(token){
            setLocalToken(token);
        }
    },[token]);
    async function fetchTours(){
        dispatch({type:'start',payload:'fetching'});
            const res=await fetch('http://localhost:4201/api/v1/tour');
            const tourData=await res.json();
            console.log(tourData);
            dispatch({type:'getTour',payload:tourData.data})
    }

    async function fetchSingleTour(id){
        dispatch({type:'start',payload:'fetching'});
        const res=await fetch(`http://localhost:4201/api/v1/tour/${id}`);
        const singleTour=await res.json();
        console.log(singleTour);
        dispatch({type:'setSingleTour',payload:singleTour.data});
    }

    async function bookTour(id,tourPrice){
        // const token=localStorage.getItem('token');
        try{
            dispatch({type:'start',payload:'fetching'});
            const res=await fetch(`http://localhost:4201/api/v1/booking/checkout/${id}/${tourPrice}`,{
                headers:{
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localToken}`,
                }
            });
            if (res.status === 401) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                throw new Error('Authentication failed');
              }
          
              if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Request failed');
              }
            const session=await res.json();
            const stripe=await loadStripe('pk_test_51PtOiiJwTvd6cufHusyvlVGMgVFfzIh1KJgCcyLcaWJF1H1GXC3xqAF3pObau4bc6UHqG6I8IAEdYXRtaC0g3Hpy00MQaqhWyP');
            await stripe.redirectToCheckout({
                sessionId:session['session']['id'],
            });
        }
        catch(err){
            console.log(err);
        }finally{
            dispatch({type:'start',payload:'idle'})
        }
    }

    async function createBooking(price,tourId){
            dispatch({type:'start',payload:'fetching'});
            const token=localStorage.getItem('token');
            const user=JSON.parse(localStorage.getItem('user'));
            const data={
                tour:tourId,
                user:user._id,
                price:Number(price),
            }
            const res=await fetch(`http://localhost:4201/api/v1/booking/createBooking`,{
                method:'POST',
                headers:{
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localToken}`,
                },
                body:JSON.stringify(data)
            });
            if (res.status === 401) {
                handleAuth()
              }
            if(!res.ok){
                const errorData=await res.json();
                dispatch({type:'done'})
                throw (new Error(errorData));
            }
            const result=await res.json();
            console.log(result);
            dispatch({type:'done'});
    }

    async function showBookings(){
        const token=localStorage.getItem('token');
            const res=await fetch(`http://localhost:4201/api/v1/booking/getTourByUser`,{
                headers:{
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localToken}`,
                },
            });
            if (res.status === 401) {
                handleAuth()
              }
            if(!res.ok){
                const errorData=await res.json();
                dispatch({type:'done'})
                throw (new Error(errorData));
            }
            const result=await res.json();
            // console.log(result.tourData);
            dispatch({type:'setBookingData',payload:result.tourBookData[0].TourBook});
    }

    function handleAuth(){
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        throw new Error('Authentication failed');
    }

    return (
        <TourContext.Provider value={{
            Tour,
            fetchTours,
            fetchSingleTour,
            status,
            bookTour,
            selectedTour,
            startLocation,
            createBooking,
            showBookings,
            bookings
        }}>{children}</TourContext.Provider>
    );

};


function useTour(){ 
    const context=useContext(TourContext);
    return context;
};

export {TourProvider,useTour};
