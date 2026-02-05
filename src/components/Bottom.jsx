import React from 'react'
import building from "../assets/bottom-side/building.png";
import playIcon from "../assets/bottom-side/play.png";

function Bottom() {
  return (
    <section className="w-full bg-white">

      <div className="relative flex justify-center -mb-24 z-10">
        <div className="relative w-[60%] max-w-6xl rounded-3xl overflow-hidden shadow-2xl">
          
          <img
            src={building}
            alt="Building"
            className="w-full h-[600px] object-cover"
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src={playIcon}
              alt="Play"
              className="w-20 h-20 cursor-pointer hover:scale-110 transition-transform duration-300"
            />
          </div>

        </div>
      </div>

      <div className="bg-red-500 pt-32 pb-10 text-white">

        <div className="text-center mb-6 text-xs tracking-widest">
          PROJECT RERA No: PRM/KA/RERA/1251/446/PR/171225/008348
        </div>
        <div className="text-center mb-6 text-xs tracking-widest">
          AGENT RERA No.: PRM/KA/RERA/1251/446/AG/240723/004988
        </div>

        <div className="max-w-7xl mb-10 mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-xs gap-4">

          <div className="flex gap-6 opacity-90">
            <span className="cursor-pointer">DISCLAIMER</span>
            <span>|</span>
            <span className="cursor-pointer">PRIVACY POLICY</span>
          </div>

          <div className="opacity-90">
            ©2025 Mahindra Blossom. ALL RIGHTS RESERVED
          </div>
        </div>
      </div>
    </section>
  );
}

export default Bottom;
