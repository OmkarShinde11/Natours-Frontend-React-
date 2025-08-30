import { BrowserRouter, Routes,Route,Navigate } from "react-router-dom";
import TourList from "./features/Tours/TourList";
import AppLayout from "./ui/AppLayout";
import { TourProvider } from "./Context/TourContext";
import TourDetails from './features/Tours/TourDetails';
import Login from "./features/login/Login";
import SignUp from "./features/login/SignUp";
import { AuthProvider } from "./Context/AuthContext";
import UserSetting from "./features/login/UserSetting";
import Booking from "./features/Booking/Booking";
export default function App() {
  return (
    <>
    <AuthProvider>
    <TourProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signUp' element={<SignUp/>}/>
          <Route path='/me' element={<UserSetting/>}/>
          <Route path='/myBooking' element={<Booking/>}/>
          <Route path='/' element={<Navigate replace to='/app'/>}/>
          <Route path='/app' element={<AppLayout/>}>
            <Route index element={<Navigate replace to='tours'/>}/>
            <Route path='tours' element={<TourList/>}/>
            <Route path="tours/:tourId" element={<TourDetails/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </TourProvider>
    </AuthProvider>
    </>
  )
}
