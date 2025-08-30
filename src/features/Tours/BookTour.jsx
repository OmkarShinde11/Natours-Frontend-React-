import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import { useTour } from "../../Context/TourContext"
import Button from "../../ui/Button";
export default function BookTour() {
  const {selectedTour,bookTour}=useTour();
  const {token}=useAuth();
  const navigate=useNavigate();
  const params=useParams();
  async function handleBooking(){
    try{
      await bookTour(params['tourId'],selectedTour?.price);
    }catch(err){
      if(err.message==='Authentication failed')navigate('/login');
    }
  }
  return (
    <div className="mt-20 mb-2.5">
      <div className="w-[800px] h-24 bg-stone-50 border border-yellow-50 mx-auto my-auto rounded-3xl shadow-lg">
      <div className="flex items-center justify-between px-10 py-4">
        <div>
            <h1 className="text-green-800 font-semibold">What Are You Waiting For?</h1>
            <p>{selectedTour?.duration} days. 1 adventure. Infinite memories. Make it yours today!</p>
        </div>
        <div>
          <Button onClick={handleBooking}>Book Tour Now</Button>
        </div>
      </div> 
      </div>
    </div>
  )
}