import { useEffect, useRef } from "react"
import { useTour } from "../../Context/TourContext"
import TourItems from "./TourItems";
import Spinner from "../../ui/Spinner";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";

export default function TourList() {
  const {fetchTours,Tour,status}=useTour();
  const [searchParams]=useSearchParams();
  const {createBooking,selectedTour}=useTour();
  let sessionId=searchParams?.get?.('session_id');
  let tourPrice=searchParams?.get?.('tourPrice');
  let tourId=searchParams?.get?.('tourId');
  const hasBook=useRef(false);
  const navigate=useNavigate();
  useEffect(()=>{
    const doBooking = async () => {
      try{
        hasBook.current=true;
        await createBooking(tourPrice, tourId);
        navigate('/app/tours')
      }catch(err){
        console.log(err);
        hasBook.current=false
      }
    };
    if (sessionId && tourPrice && tourId && !hasBook.current)doBooking();
  },[sessionId,tourPrice,tourId])
  useEffect(()=>{
    fetchTours();
  },[])
  return (
    <div className="flex justify-around items-center gap-4 flex-wrap">
      {Tour?.map(tour=>(
        <TourItems tour={tour} key={tour._id}/>
      ))}
    </div>
  )
}
