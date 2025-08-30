import { useEffect } from "react"
import { useTour } from "../../Context/TourContext";
import TourItems from "../Tours/TourItems";
import { useNavigate } from "react-router-dom";
import Button from "../../ui/Button";

export default function Booking() {
    const {showBookings,bookings}=useTour();
    const navigate=useNavigate();
    useEffect(()=>{
      const fetchBookings = async () => {
        try {
          await showBookings();
        } catch (err) {
          if (err.message === 'Authentication failed') {
            navigate('/login');
          }
        }
      };
    
      fetchBookings();
    },[]);
  return (
    <div className="max-w-5xl mx-auto mt-10">
    <Button type='Primary' onClick={()=>navigate(-1)}>Go Back</Button>
    <div className="flex justify-around items-center gap-4 flex-wrap">
      {bookings?.map(tour=>(
        <TourItems tour={tour} key={tour._id}/>
      ))}
    </div>
    </div>
  )
}
