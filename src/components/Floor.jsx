import React from 'react'
import soldOut from "../assets/floor-image/sold-out.png";
import upperscale from "../assets/floor-image/upperscale.png";


function Floor() {
  return (
    <section className="bg-[#ef2e2e] py-20 px-6">
      <div className="max-w-7xl mx-auto text-center text-white">

        <h2 className="text-3xl md:text-4xl font-serif mb-2">
          Thoughtfully Designed Floor Plans
        </h2>
        <p className="text-xs tracking-widest mb-12 opacity-90">
          SMART LAYOUTS THAT MAXIMIZE SPACE, LIGHT, AND EVERYDAY COMFORT.
        </p>

        <img src={upperscale} alt="" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          <div className="relative bg-white rounded-2xl h-[240px] flex items-center justify-center">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-gray-700 text-xs px-4 py-1 rounded-full border border-gray-200 shadow-md z-10">
              MASTER PLAN
            </span>

            <button className="border border-gray-400 text-gray-700 px-6 py-2 rounded-full text-sm hover:bg-gray-100 transition">
              View Plan
            </button>
          </div>

          <div className="relative bg-white rounded-2xl h-[240px] flex items-center justify-center">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-gray-700 text-xs px-4 py-1 rounded-full border border-gray-200 shadow-md z-10">
              2 BHK
            </span>

            <img
              src={soldOut}
              alt="Sold Out"
              className="absolute w-40 rotate-[-12deg]"
            />
          </div>

          <div className="relative bg-white rounded-2xl h-[240px] flex items-center justify-center">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-gray-700 text-xs px-4 py-1 rounded-full border border-gray-200 shadow-md z-10">
              2 BHK (Large)
            </span>

            <img
              src={soldOut}
              alt="Sold Out"
              className="absolute w-40 rotate-[-12deg]"
            />
          </div>

          <div className="relative bg-white rounded-2xl h-[240px] flex items-center justify-center">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-gray-700 text-xs px-4 py-1 rounded-full border border-gray-200 shadow-md z-10">
              3 BHK
            </span>

            <button className="border border-gray-400 text-gray-700 px-6 py-2 rounded-full text-sm hover:bg-gray-100 transition">
              View Plan
            </button>
          </div>

          <div className="relative bg-white rounded-2xl h-[240px] flex items-center justify-center">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-gray-700 text-xs px-4 py-1 rounded-full border border-gray-200 shadow-md z-10">
              3.5 BHK
            </span>

            <button className="border border-gray-400 text-gray-700 px-6 py-2 rounded-full text-sm hover:bg-gray-100 transition">
              View Plan
            </button>
          </div>

          <div className="relative bg-white rounded-2xl h-[240px] flex items-center justify-center">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-gray-700 text-xs px-4 py-1 rounded-full border border-gray-200 shadow-md z-10">
              4 BHK
            </span>

            <button className="border border-gray-400 text-gray-700 px-6 py-2 rounded-full text-sm hover:bg-gray-100 transition">
              View Plan
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Floor;
