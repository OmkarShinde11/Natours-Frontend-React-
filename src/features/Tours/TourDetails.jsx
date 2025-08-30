import { useEffect } from "react"
import { useTour } from "../../Context/TourContext";
import { useParams } from "react-router-dom";
import TourDescription from "./TourDescription";
import TourImages from "./TourImages";
import TourMap from "./TourMap";
import BookTour from "./BookTour";

export default function TourDetails() {
    const {fetchSingleTour,bookTour,status}=useTour();
    const {tourId}=useParams();
    useEffect(()=>{
        fetchSingleTour(tourId);
    },[tourId]);
    if(status==='idle')
    return (
        <>
            <div className="relative w-full">
                <img
                src="https://landlopers.com/wp-content/uploads/2012/07/rsz_img_2827.jpg"
                alt="background"
                className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#7dd56f] to-[#28b487] opacity-60"></div>
            </div>
            <TourDescription />
            <TourImages/>
            <TourMap/>
            <BookTour/>
        </>
    )
}
