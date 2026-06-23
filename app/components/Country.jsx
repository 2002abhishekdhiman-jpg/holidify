"use client";

import { useRef, useState } from "react";

import international from "../data/international.json";
import indiaPackages from "../data/indiaPackages.json";
import verifiedPackages from "../data/verifiedPackages.json";
import honeymoonPackages from "../data/honeymoonPackages.json";
import discoverPlaces from "../data/discoverPlaces.json";
import Link from "next/link";


const sectionData = {
  international,
  india: indiaPackages,
  verified: verifiedPackages,
  honeymoon: honeymoonPackages,
  discover: discoverPlaces,
};



export default function Country() {
  const [activeTab, setActiveTab] = useState("All");
  const carouselRef = useRef(null);

  // Flatten all cities
  const flatTours = indiaPackages.flatMap(
    (state) => state.cities
  );

  // Tabs = States
  const categories = [
    "All",
    ...new Set(
      indiaPackages.map((state) => state.state)
    ),
  ];

  // Filter tours by state
  const filteredTours =
    activeTab === "All"
      ? flatTours
      : indiaPackages
        .filter(
          (state) =>
            state.state.toLowerCase() ===
            activeTab.toLowerCase()
        )
        .flatMap((state) => state.cities);

  const scroll = (direction) => {
    if (!carouselRef.current) return;

    const { scrollLeft, clientWidth } =
      carouselRef.current;

    carouselRef.current.scrollTo({
      left:
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 bg-white">
      {/* Tabs */}
      <div className="flex gap-6 overflow-x-auto no-scrollbar border-b border-gray-200 mb-8">
        {categories.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 whitespace-nowrap font-medium border-b-2 transition-all ${activeTab === tab
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-500 hover:text-gray-900"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Carousel */}
      <div className="relative group">
        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white shadow-lg rounded-full border opacity-0 group-hover:opacity-100 transition"
        >
          ←
        </button>

        {/* Cards */}
        <div
          ref={carouselRef}
          className="flex gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory"
        >
          {filteredTours.map((tour) => (
            <div
              key={tour.tourId}
              className="min-w-[300px] max-w-[300px] flex-shrink-0 snap-start"
            >
              {/* Image */}
              <div className="overflow-hidden rounded-2xl shadow">
                <img
                  src={tour.imageUrl}
                  alt={tour.name}
                  className="w-full h-[220px] object-cover hover:scale-105 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="mt-3">
                <h3 className="font-bold text-lg text-gray-800 line-clamp-1">
                  {tour.name}
                </h3>

                <div className="flex justify-between items-center mt-3">
                  <div>
                    <p className="text-sm text-gray-500">
                      Packages from
                    </p>

                    <p className="font-bold text-lg">
                      ₹
                      {tour.price.toLocaleString(
                        "en-IN"
                      )}
                    </p>
                  </div>

                  <Link href='/tourdata'>
                    <button className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-full text-sm font-medium">
                      View More
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white shadow-lg rounded-full border opacity-0 group-hover:opacity-100 transition"
        >
          →
        </button>
      </div>
    </div>
  );
}