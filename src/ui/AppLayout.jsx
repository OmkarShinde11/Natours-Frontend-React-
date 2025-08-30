import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import { useTour } from "../Context/TourContext";
import Spinner from "./Spinner";

export default function AppLayout() {
  const {status}=useTour();
  const isLoading=status==='fetching';
  console.log(isLoading)
  return (
    <div className="grid grid-rows-[auto_1fr_auto] h-screen ">
        <Header/>
        {status==='fetching' && <Spinner/>}
        <div className="overflow-x-hidden overflow-y-scroll bg-stone-100">
        {/* <div className="bg-stone-100"> */}
            <main className="max-w-5xl mx-auto">
              <Outlet/>
            </main>
        {/* </div> */}
        </div>
        <Footer/>
    </div>
  )
}
