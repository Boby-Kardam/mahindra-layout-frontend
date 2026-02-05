import React from 'react'
import background from "../assets/about-background.png";
import aboutRight from "../assets/about-r-side.png";
import aboutLeft from "../assets/about-l-side.png";
import aboutUpscale from "../assets/about-upscale.png";
import aboutList from "../assets/about-list.png";

function About() {
  return (
    <div className="relative w-full overflow-hidden bg-white">
      {/* It is for background image. */}
      <img
        src={background}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16 pt-24 pb-8 text-[#4b4b4b]">

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-12 items-start mb-24">

          {/* For Left Side */}

          <div className="flex flex-col space-y-6">
            <h3 className="font-serif text-4xl text-center">
              <b>
                <span className="text-red-600">About</span> Mahindra Blossom
              </b>
            </h3>

            <p className="uppercase tracking-[0.25em] text-xs text-center">
              Premium Apartments in Whitefield, Bengaluru
            </p>

            <img
              src={aboutUpscale}
              alt="Upscale"
              className="w-full max-w-[600px] rounded-xl shadow-lg"
            />

            <p className="text-sm leading-relaxed">
              <b>Mahindra Blossom</b> is a thoughtfully designed{" "}
              <b>
                premium residential apartment project in Whitefield, Bengaluru
              </b>
              , developed by <b>Mahindra Lifespaces</b>, a trusted name known
              for landmark residential communities across India.
            </p>

            <p className="text-sm leading-relaxed">
              Strategically located <b>near Hope Farm Junction, Whitefield</b>,
              Mahindra Blossom offers <b>2, 3 & 4 BHK luxury apartments</b> that
              blend <b>urban convenience with green living</b>.
            </p>

            <p className="text-sm leading-relaxed">
              With excellent connectivity to{" "}
              <b>
                ITPL, tech parks, schools, hospitals, malls, and metro station
              </b>
              , the project ensures strong
              <b> appreciation and rental demand</b>.
            </p>

            <p className="text-sm leading-relaxed">
              Mahindra Blossom is not just a home — it’s a lifestyle upgrade
              backed by trust.
            </p>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <div className="absolute z-20 w-[320px] h-[460px] rounded-2xl overflow-hidden shadow-xl rotate-0 translate-x-12 translate-y-12">
              <img
                src={aboutRight}
                alt="Top Image"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="relative z-10 w-[320px] h-[460px] rounded-2xl overflow-hidden shadow-xl rotate-[-6deg]">
              <img
                src={aboutLeft}
                alt="Bottom Image"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-12 items-start mb-8">

          {/* It is for right side. */}

          <div className="flex justify-center md:justify-start">
            <img
              src={aboutLeft}
              alt="About Left"
              className="w-full max-w-[400px] h-[728px] object-cover rounded-2xl shadow-xl"
            />
          </div>

          <div className="flex flex-col space-y-6">
            <h3 className="text-4xl font-serif text-center">
              <b>
                Features & <span className="text-red-600">Highlights</span>
              </b>
            </h3>

            <p className="uppercase tracking-[0.25em] text-xs text-center">
              <b>Why buy a home at Mahindra Blossom</b>
            </p>

            <img
              src={aboutUpscale}
              alt="Upscale"
              className="w-full max-w-[600px] rounded-xl shadow-lg"
            />

            <ul className="space-y-6 text-sm">
              <li className="flex items-start gap-4">
                <img src={aboutList} alt="icon" className="w-6 h-6 mt-1" />
                <div>
                  <p className="font-bold">PRIME AND WELL CONNECTED LOCATION</p>
                  <p className="leading-relaxed">
                    Located at Hope Farm Junction with seamless access to ITPL,
                    tech parks, schools, hospitals, malls and the fully
                    operational metro.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <img src={aboutList} alt="icon" className="w-6 h-6 mt-1" />
                <div>
                  <p className="font-bold">
                    HOMES DESIGNED FOR SPACE, LIGHT & COMFORT
                  </p>
                  <p className="leading-relaxed">
                    Choose from 2, 3 & 4 BHK premium apartments with smart,
                    vastu compliant layouts, abundant natural light, and
                    excellent ventilation — crafted for modern families,
                    work-from-home needs, and everyday comfort.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <img src={aboutList} alt="icon" className="w-6 h-6 mt-1" />
                <div>
                  <p className="font-bold">WAKE UP TO GREEN, CALM LIVING</p>
                  <p className="leading-relaxed">
                    Surrounded by landscaped open spaces and greenery, Mahindra
                    Blossom offers 4 acres of landscaped garden with
                    bougainvillea canopies, aromatic and native plantations and
                    butterfly park.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <img src={aboutList} alt="icon" className="w-6 h-6 mt-1" />
                <div>
                  <p className="font-bold">
                    RESORT-STYLE AMENITIES AT YOUR DOORSTAP
                  </p>
                  <p className="leading-relaxed">
                    Offering 97,000 sq. ft. of amenities and clubhouse spaces,
                    including Bougainvillea canopies, half-Olympic size swimming
                    pool, 25+ seater business center, cricket nets, 2 running
                    tracks, 2 indoor badminton courts and much more.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <img src={aboutList} alt="icon" className="w-6 h-6 mt-1" />
                <div>
                  <p className="font-bold">SUSTAINABLE LIVING</p>
                  <p className="leading-relaxed">
                    Pre-certified IGBC Gold green homes with Net Zero Waste
                    practices and energy-efficient design for lower consumption
                    and sustainable living
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <img src={aboutList} alt="icon" className="w-6 h-6 mt-1" />
                <div>
                  <p className="font-bold">75+ YEARS OF MAHINDRA TRUST</p>
                  <p className="leading-relaxed">
                    Developed by Mahindra Lifespaces, part of the Mahindra
                    Group, this project offers peace of mind through quality
                    construction, transparency, & a proven track record of
                    timely delivery.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
