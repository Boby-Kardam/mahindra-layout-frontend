import React from 'react'
import soldOut from "../assets/sold-out.png";
import upperSacle from "../assets/upperscale.png";

function Unlock() {
  return (
    <section className="w-full bg-red-600 py-16 md:py-24 px-4 flex items-center">
      <div className="max-w-7xl mx-auto text-center text-white w-full">

        <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif mb-3">
          Unlock the Door to Affordable Luxury
        </h2>

        <p className="uppercase tracking-[0.25em] text-[10px] md:text-xs opacity-90 max-w-3xl mx-auto">
          Explore apartment options and pricing details tailored to your needs
        </p>

        <div className="flex items-center justify-center my-6">
          <img src={upperSacle} alt="" className="w-24 md:w-auto" />
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6 mt-10">

          <div className="relative w-full sm:w-[260px] bg-white rounded-2xl p-6 text-gray-700 shadow-xl">
            <h3 className="font-semibold mb-4 text-lg">2 BHK</h3>

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <img
                src={soldOut}
                alt="Sold Out"
                className="w-32 md:w-36 rotate-[-12deg]"
              />
            </div>
          </div>

          <div className="w-full sm:w-[260px] bg-white rounded-2xl p-6 text-gray-700 shadow-xl flex flex-col items-center">
            <h3 className="font-semibold mb-1 text-lg">3 BHK</h3>
            <p className="text-xs mb-3">1800 - 1850 sq.ft.</p>

            <p className="font-semibold mb-6">
              ₹2.18cr <span className="text-xs font-normal">Onwards</span>
            </p>

            <button className="mt-auto border border-gray-400 rounded-full px-6 py-2 text-sm hover:bg-gray-100 transition">
              Get Quote
            </button>
          </div>

          <div className="w-full sm:w-[260px] bg-white rounded-2xl p-6 text-gray-700 shadow-xl flex flex-col items-center">
            <h3 className="font-semibold mb-1 text-lg">4 BHK</h3>
            <p className="text-xs mb-3">2200 - 2350 sq.ft.</p>

            <p className="font-semibold mb-6">
              ₹2.88cr <span className="text-xs font-normal">Onwards</span>
            </p>

            <button className="mt-auto border border-gray-400 rounded-full px-6 py-2 text-sm hover:bg-gray-100 transition">
              Get Quote
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Unlock;
