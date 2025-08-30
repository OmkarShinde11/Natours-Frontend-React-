import React from 'react'
import Button from '../../ui/Button'
import { useNavigate } from 'react-router-dom'

export default function TourItems({tour}) {
  const navigate=useNavigate();
  return (
    <div className='border shadow-lg w-80 h- mt-4 relative'>
        <div className="relative w-full">
        <img
          src="https://landlopers.com/wp-content/uploads/2012/07/rsz_img_2827.jpg"
          alt="background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#7dd56f] to-[#28b487] opacity-60"></div>
      </div>
      <div className='px-6'>
          <h2 className='text-2xl text-right mb-2 absolute top-48 right-0 bg-gradient-to-br from-[#7dd56f] to-[#28b487] opacity-90 text-slate-50 px-3 py-1'>{tour.name}</h2>
          <p className='text-xs italic mb-2 font-bold text-stone-400'>{tour.difficulty} {tour.duration} - Day Tour</p>
          <p className='text-base mb-2 italic text-stone-600'>{tour.summary}</p>
      </div>
      <div className='grid grid-cols-2 gap-3 mb-5 px-6'>
        <div>
          <p className='text-sm text-stone-600'>
            {tour.startLocation.address}
          </p>
        </div>
        <div>
          <p className='text-sm text-stone-600'>
            {tour.createdAt}
          </p>
        </div>
        <div>
          <p className='text-sm text-stone-600'>
            {tour.locations.length} Stops
          </p>
        </div>
        <div>
          <p className='text-sm text-stone-600'>
            {tour.maxGroupSize} Peoples
          </p>
        </div>
      </div>
      <div className='grid grid-cols-2 grid-rows-2 bg-stone-50 px-6 py-4'>
        <div>
          <p className='text-sm font-bold text-stone-400'>$ {tour.price} per person</p>
        </div>
        <div className=''>
          <Button type='primary' onClick={()=>{navigate(`/app/tours/${tour._id}`)}}>Details</Button>
        </div>
        <div>
          <p className='text-sm text-stone-500'>{tour.ratingsAverage} rating</p>
        </div>
      </div>
    </div>
  )
}
