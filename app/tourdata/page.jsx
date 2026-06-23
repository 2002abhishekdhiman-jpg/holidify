'use client';
import { IoLocationSharp } from 'react-icons/io5';
import toursData from '../data/tourData.json'
import { IoMdTime } from 'react-icons/io';
import { CiSearch } from 'react-icons/ci';
import { LoginModal } from '../components/Navbar';
import { useState } from 'react';

const TourCard = () => {
  const [popup , setPopup] = useState(false);
  return (
    <>
    {popup && <LoginModal />}
      <div onClick={()=>setPopup(false)} className="bg-white text-black outline-none mt-10 flex m-auto w-full max-w-4xl flex-col overflow-visible rounded-2xl bg-white shadow-xl md:flex-row">
        {/* Destination */}
        <div onClick={(e)=>e.stopPropagation()} className="flex flex-1 items-center gap-3 px-3  border-b md:border-b-0 md:border-r">
          <IoLocationSharp className="h-6 w-6 text-gray-500" />
          <input
            type="text"
            placeholder="Where to?"
            className="outline-none text-lg"
          />
        </div>

        {/* Duration */}
        <div className="relative flex flex-1 items-center gap-3 px-6 py-6 border-b md:border-b-0 md:border-r">
          <IoMdTime className="h-6 w-6 text-gray-500" />

          <select className="w-full cursor-pointer appearance-none bg-transparent text-lg outline-none">
            <option>Trip Duration</option>
            <option>0 - 3 Nights</option>
            <option>4 - 5 Nights</option>
            <option>6 - 7 Nights</option>
            <option>8 - 10 Nights</option>
            <option>10+ Nights</option>
          </select>
        </div>

        {/* Search Button */}
        <div className="p-3">
          <button className="flex h-full items-center gap-2 rounded-4xl bg-rose-500 px-3 py-1 text-lg font-semibold text-white transition hover:bg-rose-600">
            Search
            <CiSearch size={20} />
          </button>
        </div>
      </div>
      {
        toursData.map((tour, index) => {
          return (
            <div key={index} className="bg-white max-w-[80%] m-auto my-10 rounded-3xl shadow-md overflow-hidden flex gap-5 p-4 border border-gray-100">
              <div className="relative w-[250px] h-[220px] shrink-0">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover rounded-2xl"
                />

                <span className="absolute bottom-3 left-3 bg-white px-3 py-1 rounded-lg text-sm font-medium">
                  {tour.duration}
                </span>
              </div>

              <div className="flex-1 flex justify-between">
                <div>
                  <h2 className="text-3xl font-semibold max-w-3xl">
                    {tour.title}
                  </h2>

                  <p className="text-gray-600 mt-4">
                    {tour.route}
                  </p>

                  <p className="mt-4 text-gray-600">
                    <span className="font-semibold text-gray-700">
                      Sold By:
                    </span>{" "}
                    {tour.seller}
                    <span className="text-yellow-500 ml-1">⭐</span>
                    {tour.rating} ({tour.reviews} reviews)
                  </p>

                  <span className="inline-block mt-4 border border-blue-500 text-blue-500 px-4 py-2 rounded-full">
                    {tour.category}
                  </span>

                  <p className="mt-6">
                    <span className="font-bold text-gray-600">
                      STAY
                    </span>{" "}
                    {tour.stay}
                  </p>
                </div>

                <div className="flex flex-col items-end justify-center min-w-[220px]">
                  <div className="flex items-center gap-2">
                    <span className="line-through text-gray-400 text-xl">
                      ₹{tour.oldPrice.toLocaleString()}
                    </span>

                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                      {tour.discount} off
                    </span>
                  </div>

                  <h3 className="text-5xl font-bold mt-2">
                    ₹{tour.price.toLocaleString()}
                  </h3>

                  <p className="text-gray-500">/person</p>

                  <button onClick={()=>setPopup(true)} className="mt-6 bg-pink-500 hover:bg-pink-600 text-white font-semibold px-10 py-4 rounded-3xl transition">
                    Get Offers →
                  </button>
                </div>
              </div>
            </div>
          )
        })
      }

    </>
  );
};

export default TourCard;