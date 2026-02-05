import React from 'react'
import img1 from "../assets/quality-images/large-balcony.png";
import img2 from "../assets/quality-images/bedroom.png";
import img3 from "../assets/quality-images/bathroom.png";
import img4 from "../assets/quality-images/floor.png";
import listIcon from "../assets/quality-images/list.png";
import upperscale from "../assets/quality-images/upperscale.png";
import locationMap from "../assets/quality-images/location.png";

function Quality() {
  return (
    <section className="bg-white py-20 px-6 md:px-12">
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-serif mb-1 font-bold">
          Smart Specifications
        </h2>
        <p className="text-xs tracking-widest mb-4 font-bold">
          WHERE QUALITY MEETS FUNCTIONALITY
        </p>

        <img src={upperscale} alt="" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <img src={img1} className="w-full h-56 object-cover" alt="" />
          <h3 className="text-xs tracking-widest text-center mt-5 mb-3 font-semibold">
            DOORS, WINDOWS & RAILINGS
          </h3>
          <ul className="px-6 pb-6 text-sm space-y-3">
            <li className="flex gap-3 items-start">
              <img src={listIcon} alt="" className="w-4 h-4 mt-1" />
              <span>uPVC windows. Balcony with SS and glass railing.</span>
            </li>
            <li className="flex gap-3 items-start">
              <img src={listIcon} alt="" className="w-4 h-4 mt-1" />
              <span>
                Main door, Interior and Toilet doors - Engineered wooden door
                frame and flush door shutter.{" "}
              </span>
            </li>
            <li className="flex gap-3 items-start">
              <img src={listIcon} alt="" className="w-4 h-4 mt-1" />
              <span>Balcony and utility - uPVC door.</span>
            </li>
            <li className="flex gap-3 items-start">
              <img src={listIcon} alt="" className="w-4 h-4 mt-1" />
              <span>Smart door locks.</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <img src={img2} className="w-full h-56 object-cover" alt="" />
          <h3 className="text-xs tracking-widest text-center mt-5 mb-3 font-semibold">
            WALLS
          </h3>
          <ul className="px-6 pb-6 text-sm space-y-3">
            <li className="flex gap-3 items-start">
              <img src={listIcon} alt="" className="w-4 h-4 mt-1" />
              <span>
                Living, Dining, Bedrooms, Kitchen - Emulsion Paint for walls and
                oil bound distemper for ceiling.
              </span>
            </li>
            <li className="flex gap-3 items-start">
              <img src={listIcon} alt="" className="w-4 h-4 mt-1" />
              <span>
                Exterior paint for external finish and enamel paint for MS
                grills and railings..
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <img src={img3} className="w-full h-56 object-cover" alt="" />
          <h3 className="text-xs tracking-widest text-center mt-5 mb-3 font-semibold">
            CP & SANITARY FITTINGS
          </h3>
          <ul className="px-6 pb-6 text-sm space-y-3">
            <li className="flex gap-3 items-start">
              <img src={listIcon} alt="" className="w-4 h-4 mt-1" />
              <span>Chromium Plated Fittings of reputed make.</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <img src={img4} className="w-full h-56 object-cover" alt="" />
          <h3 className="text-xs tracking-widest text-center mt-5 mb-3 font-semibold">
            FLOOR FINISHES
          </h3>
          <ul className="px-6 pb-6 text-sm space-y-3">
            <li className="flex gap-3 items-start">
              <img src={listIcon} alt="" className="w-4 h-4 mt-1" />
              <span>
                Large format Vitrified tiles in living & dining room, bedrooms
                and kitchen.
              </span>
            </li>
            <li className="flex gap-3 items-start">
              <img src={listIcon} alt="" className="w-4 h-4 mt-1" />
              <span>Anti-skid ceramic tiles in bathrooms and utility.</span>
            </li>
            <li className="flex gap-3 items-start">
              <img src={listIcon} alt="" className="w-4 h-4 mt-1" />
              <span>Balcony and utility - uPVC door.</span>
            </li>
            <li className="flex gap-3 items-start">
              <img src={listIcon} alt="" className="w-4 h-4 mt-1" />
              <span>Smart door locks.</span>
            </li>
          </ul>
        </div>
      </div>


      <div className="mt-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-serif  text-center font-bold">
            A Perfect <span className="text-red-600">Location</span>
          </h2>

          <p className="text-xs tracking-widest  mb-6 font-bold text-center">
            EVERYTHING YOU NEED, JUST MINUTES AWAY
          </p>

          <img src={upperscale} alt="" />

          <ul className="space-y-4 text-sm">
            <li className="flex gap-3 items-start">
              <img src={listIcon} className="w-4 h-4 mt-1" alt="" />
              <span>Abutting Hopefarm Channasandra Metro Station</span>
            </li>

            <li className="flex gap-3 items-start">
              <img src={listIcon} className="w-4 h-4 mt-1" alt="" />
              <span>
                Key terminals within 1.3km radius – Whitefield railway station
                and Hopefarm bus stop
              </span>
            </li>

            <li className="flex gap-3 items-start">
              <img src={listIcon} className="w-4 h-4 mt-1" alt="" />
              <span>
                Major IT parks within 2.5km radius – ITPL, new Google office
              </span>
            </li>

            <li className="flex gap-3 items-start">
              <img src={listIcon} className="w-4 h-4 mt-1" alt="" />
              <span>
                Social infrastructure within 3km – Schools, colleges, hospitals,
                etc.
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            src={locationMap}
            alt="Location Map"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default Quality;
