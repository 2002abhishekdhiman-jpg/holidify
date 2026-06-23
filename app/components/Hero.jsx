import React from 'react'
import { CiSearch } from "react-icons/ci";
import { IoMdTime } from "react-icons/io";
import { IoLocationSharp } from "react-icons/io5";
import { GiAchievement } from "react-icons/gi";
import { BiSolidDonateHeart } from "react-icons/bi";
import { CiStar } from "react-icons/ci";
import { RiSecurePaymentFill } from "react-icons/ri";
const Hero = () => {
  return (
    <>
      <section
        className="relative h-[50vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center">
          <h1 className="text-center text-3xl font-bold text-white md:text-5xl">
            Compare & Book Tour Packages
          </h1>

          <p className="mt-4 text-center text-xl font-semibold text-white md:text-2xl">
            Plan trips across India and 50+ countries
          </p>

          {/* Search Box */}
          <div className="bg-white text-black outline-none mt-10 flex w-full max-w-4xl flex-col overflow-visible rounded-2xl bg-white shadow-xl md:flex-row">
            {/* Destination */}
            <div className="flex flex-1 items-center gap-3 px-3  border-b md:border-b-0 md:border-r">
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
        </div>
      </section>

      <div className="h-30 flex items-center shadow bg-white text-black">
        <div className="w-[80%] flex gap-15 justify-center items-center m-auto">
          <div className="flex flex-col justify-center items-center">
            <GiAchievement className="text-4xl" />
            <p>India's Largest</p>
            <p>tour packages marketplace</p>
          </div>
          <div className="flex flex-col justify-center items-center">
            <BiSolidDonateHeart className="text-4xl" />
            <p>Compare Quotes</p>
            <p>from 3 agents, save upto 30%</p>
          </div>
          <div className="flex flex-col justify-center items-center">
            <CiStar className="text-4xl" />
            <p>Top Agents</p>
            <p>4.4★ across 100K+ trips</p>
          </div>
          <div className="flex flex-col justify-center items-center">
            <RiSecurePaymentFill className="text-4xl" />
            <p>Pay via Holidify</p>
            <p>money safe guarantee</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Hero
