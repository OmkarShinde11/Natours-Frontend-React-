import { useTour } from "../../Context/TourContext"

export default function TourImages() {
  const {selectedTour}=useTour();
  return (
    <div className="flex flex-wrap items-center">
      {selectedTour?.images?.map((image)=>(
        <img className="flex-1 min-w-[200px] max-w-[440px] object-cover rounded-lg" src='https://landlopers.com/wp-content/uploads/2012/07/rsz_img_2827.jpg'/>
      ))}
    </div>
  )
}
