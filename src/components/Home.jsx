import React from "react";
import logo from "../assets/logo.png";
import bg from "../assets/background.webp";
import door from "../assets/door.webp";
import upper from "../assets/upperscale.png";
import listIcon from "../assets/about-list.png";

function Home() {
  return (
    <div id="home" className="relative w-full min-h-screen bg-black overflow-hidden text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${bg})` }}
      />

      <div className="absolute top-4 left-4 md:top-6 md:left-10 z-30">
        <img src={logo} alt="Mahindra Logo" className="h-8 md:h-10" />
      </div>

      <div className="absolute top-4 right-4 md:top-6 md:right-10 z-30">
        <span className="bg-red-600 px-4 py-2 text-xs md:text-sm rounded-full font-semibold">
          📞 +91 9901717339
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        <div className="flex flex-col justify-center items-center px-6 md:px-10 text-center lg:text-left">
          <h1 className="text-3xl md:text-5xl xl:text-6xl font-serif mb-2">
            <span className="text-red-500">Mahindra</span> Blossom
          </h1>

          <p className="uppercase tracking-widest text-xs md:text-sm opacity-80 mb-4 md:mb-6">
            Home of Positive Energy
          </p>

          <img src={upper} alt="Upper" className="mb-4 w-28 md:w-auto" />

          <p className="text-xs md:text-sm mb-4 leading-relaxed">
            2, 3 & 4BHK premium homes <br />
            Hopefarm Jn., Whitefield
          </p>

          <div className="bg-gray-600 px-5 py-2 skew-x-[-12deg] mb-5">
            <span className="block skew-x-[12deg] whitespace-nowrap text-sm md:text-base font-semibold">
              ₹1.88cr Onwards
            </span>
          </div>

          <ul className="space-y-2 text-xs md:text-sm">
            <li className="flex items-center gap-2">
              <img src={listIcon} alt="" className="w-3 h-3" />
              <span>8 Acres | 1 Tower | 6 Wings | 733 Units</span>
            </li>

            <li className="flex items-center gap-2">
              <img src={listIcon} alt="" className="w-3 h-3" />
              <span>7.5% Down Payment</span>
            </li>

            <li className="flex items-center gap-2">
              <img src={listIcon} alt="" className="w-3 h-3" />
              <span>Hopefarm Metro Station</span>
            </li>

            <li className="flex items-center gap-2">
              <img src={listIcon} alt="" className="w-3 h-3" />
              <span>IGBC Gold Rated</span>
            </li>

            <li className="flex items-center gap-2">
              <img src={listIcon} alt="" className="w-3 h-3" />
              <span>75+ Years of Trust</span>
            </li>
          </ul>
        </div>

        <div className="hidden lg:flex justify-end items-end pr-10">
          <div className="bg-white rounded-t-full pt-2 px-2 shadow-2xl overflow-hidden">
            <img
              src={door}
              alt="Door"
              className="h-[85vh] rounded-t-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
