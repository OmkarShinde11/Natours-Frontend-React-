import { useTour } from "../../Context/TourContext"

export default function TourDescription() {
    const {selectedTour}=useTour();
  return (
    <div className="grid grid-cols-2">
        <div className="px-4 py-8">
            <div>
                <h1 className="text-green-500 text-3xl capitalize mb-3">Quick Facts</h1>
                <ul>
                    <li><span className="text-stone-600 font-semibold uppercase mr-4">Difficulty</span><span className="text-stone-400 tracking-wider">{selectedTour?.difficulty}</span></li>
                    <li><span className="text-stone-600 font-semibold uppercase mr-4">Participants</span><span className="text-stone-400 tracking-wider">{selectedTour?.maxGroupSize}</span></li>
                    <li><span className="text-stone-600 font-semibold uppercase mr-4">Rating</span><span className="text-stone-400 tracking-wider">{selectedTour?.ratingsAverage}</span></li>
                </ul>
            </div>
            <div className="mt-20">
                <h1 className="text-green-500 text-3xl capitalize mb-3">Your Tour Guides</h1>
                <ul>
                    {selectedTour?.guides?.map(guide=>(
                        <li className="flex gap-2 mb-4 items-center">
                            <img src='https://landlopers.com/wp-content/uploads/2012/07/rsz_img_2827.jpg' className="w-8 h-8 rounded-full"/>
                            <span className="text-stone-600 font-semibold uppercase mr-4">{guide.role}</span>
                            <span className="text-stone-400 tracking-wider">{guide.name}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
        <div className="bg-[#fff] px-4 py-8">
            <h1 className="text-2xl text-green-500 mb-10">About the {selectedTour?.name}</h1>
            <p className="font-light text-stone-400">{selectedTour?.description}</p>
        </div>
    </div>
  )
}
