import React from 'react'
import aromatic from "../assets/amenities-images/aromatic-garden.png";
import kitchen from "../assets/amenities-images/kitchen.png";
import partyLawn from "../assets/amenities-images/party-lawn.png";
import court from "../assets/amenities-images/multipurpose-court.png";
import bedroom from "../assets/amenities-images/modern-bedroom.png";
import gym from "../assets/amenities-images/gym.png";
import cricket from "../assets/amenities-images/cricket-nets.png";
import pool from "../assets/amenities-images/olympic-size-pool.png";
import landscaped from "../assets/amenities-images/landscape-garden.png";
import ventilated from "../assets/amenities-images/ventilated-flats.png";
import balcony from "../assets/amenities-images/large-balcony.png";
import jogging from "../assets/amenities-images/jogging-track.png";
import upperscale from "../assets/amenities-images/upperscale.png";

function Amenities() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">


        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-serif font-bold">
            <span className="text-red-600">Amenities</span> for Every Age, Every Mood
          </h2>
          <p className="mt-3 text-sm text-gray-600 tracking-wider font-bold">
            PREMIUM AMENITIES THAT TRANSFORM YOUR HOME INTO A PRIVATE RETREAT
          </p>
        </div>

        <div className="flex justify-center mb-10">
          <img src={upperscale} alt="" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          <div className="relative overflow-hidden rounded-xl h-[220px] md:row-span-2 md:h-full">
            <img src={aromatic} className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-xs font-bold">
              Aromatic Gardens
            </span>
          </div>

          <div className="relative overflow-hidden rounded-xl h-[220px]">
            <img src={kitchen} className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-xs font-bold">
              Spacious Kitchen
            </span>
          </div>

          <div className="relative overflow-hidden rounded-xl h-[220px] md:col-span-2">
            <img src={partyLawn} className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-xs font-bold">
              Party Lawn
            </span>
          </div>

          <div className="relative overflow-hidden rounded-xl h-[220px] md:col-span-2">
            <img src={court} className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-xs font-bold">
              Multipurpose Court
            </span>
          </div>

          <div className="relative overflow-hidden rounded-xl h-[220px]">
            <img src={bedroom} className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-xs font-bold">
              Modern Bedroom
            </span>
          </div>


          <div className="md:col-span-4 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { img: gym, text: "Gym" },
              { img: cricket, text: "Cricket Nets" },
              { img: pool, text: "1/2 Olympic Size Pool" },
            ].map((item, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-xl h-[220px] md:h-[180px]"
              >
                <img src={item.img} className="w-full h-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-xs font-bold">
                  {item.text}
                </span>
              </div>
            ))}
          </div>

          {[
            { img: landscaped, text: "Landscaped Gardens" },
            { img: ventilated, text: "Ventilated Flats" },
            { img: balcony, text: "Large Balcony" },
            { img: jogging, text: "Jogging Track" },
          ].map((item, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl h-[220px]"
            >
              <img src={item.img} className="w-full h-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-xs font-bold">
                {item.text}
              </span>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Amenities;
