import React from 'react'
import img1 from "../assets/glimpse-images/party-lawn.png";
import img2 from "../assets/glimpse-images/bedroom.png";
import img3 from "../assets/glimpse-images/multipurpose-court.png";
import img4 from "../assets/glimpse-images/bedroom.png";
import img5 from "../assets/glimpse-images/ventilated-flats.png";
import img6 from "../assets/glimpse-images/large-balcony.png";
import img7 from "../assets/glimpse-images/jogging-track.png";
import img8 from "../assets/glimpse-images/modern-bedroom.png";
import img9 from "../assets/glimpse-images/aromatic-garden.png";
import img10 from "../assets/glimpse-images/kitchen.png";
import img11 from "../assets/glimpse-images/cricket-nets.png";
import img12 from "../assets/glimpse-images/olympic-size-pool.png";
import img13 from "../assets/glimpse-images/building.png";
import upper from "../assets/glimpse-images/upperscale.png";

function Glimpse() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-gray-800 mb-2">
            <b>
              A <span className="text-red-600">Glimpse</span> of Life at Mahindra
              Blossom
            </b>
          </h2>
          <p className="text-xs tracking-widest text-gray-500 font-bold">
            VIEW IMAGES OF HOMES, AMENITIES, AND THE SURROUNDING ENVIRONMENT
          </p>
        </div>

        <div className="flex justify-center mb-10">
          <img src={upper} alt="" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">

          {[img1, img2, img3, img4].map((img, i) => (
            <div
              key={i}
              className="h-[220px] md:col-span-3 md:h-[280px] rounded-2xl overflow-hidden"
            >
              <img src={img} className="w-full h-full object-cover" />
            </div>
          ))}

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8 md:col-span-12">
            {[img5, img6, img7, img8, img9].map((img, i) => (
              <div
                key={i}
                className="h-[220px] md:h-[280px] rounded-2xl overflow-hidden"
              >
                <img src={img} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          {[img10, img11, img12, img13].map((img, i) => (
            <div
              key={i}
              className="h-[220px] md:col-span-3 md:h-[280px] rounded-2xl overflow-hidden"
            >
              <img src={img} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Glimpse;
