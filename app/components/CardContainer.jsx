"use client";

import { useRef } from "react";
import trips from '../data/trips.json'
import '../globals.css'
import Country from "./Country";


export default function CardContainer() {
  const scrollRefs = useRef([]);


  const scroll = (index, direction) => {
    if (scrollRefs.current[index]) {
      scrollRefs.current[index].scrollBy({
        left: direction === "left" ? -320 : 320,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-6">
      {trips.map((section) => (
        <div
          key={section.id}
          className="w-full max-w-7xl mx-auto bg-white p-6 mb-8 rounded-xl shadow-sm"
        >
          {/* Heading */}
          <h1 className="text-3xl font-semibold text-gray-800 mb-4">
            {section.h}
          </h1>          
          <Country head={section.id}/>
        </div>
      ))}
    </div>
  );
}