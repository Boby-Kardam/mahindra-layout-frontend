import React from 'react'

function Contact() {
  return (
    <section className="w-full min-h-screen bg-[#2b2f2f] flex items-center justify-center px-4">
      
      <div id='contact' className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden">

        <div className="p-10 md:p-12 flex flex-col justify-center relative">
          <p className="text-x tracking-widest mb-3">
            LET US SHOW YOU AROUND
          </p>

          <h2 className="text-3xl md:text-4xl font-serif leading-snug font-bold">
            Book a guided <br />
            site <span className="text-red-500">visit</span> at your <br />
            convenience.
          </h2>

          <div className="absolute bottom-0 left-0 right-0 opacity-10 pointer-events-none">
            <div className="h-40 bg-gradient-to-t to-transparent"></div>
          </div>
        </div>

        <div className="p-10 md:p-12 bg-white">
          <form className="space-y-4 text-sm">

            <div>
              <label className="block mb-1 font-bold">Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-red-400"
              />
            </div>

            <div>
              <label className="block mb-1 font-bold">Phone Number</label>
              <input
                type="text"
                placeholder="Enter your phone number"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-red-400"
              />
            </div>

            <div>
              <label className="block mb-1 font-bold">Email</label>
              <input
                type="email"
                placeholder="Enter your Email ID"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-red-400"
              />
            </div>

            <div>
              <label className="block mb-1 font-bold">Message</label>
              <textarea
                placeholder="Enter your message here"
                rows="3"
                className="w-full border rounded-md px-3 py-2 resize-none focus:outline-none focus:ring-1 focus:ring-red-400"
              ></textarea>
            </div>

            {/* Checkbox */}
            <div className="flex items-start gap-2 text-xs">
              <input type="checkbox" className="mt-1 accent-red-500" />
              <span>
                By clicking, you agree to our{" "}
                <span className="text-red-500 underline cursor-pointer">
                  Privacy Policy
                </span>{" "}
                and marketing communication
              </span>
            </div>

            <button
              type="submit"
              className="mt-4 bg-pink-600 hover:bg-pink-700 text-white w-full py-3 rounded-full font-semibold transition"
            >
              Book an Appointment
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}
export default Contact;
