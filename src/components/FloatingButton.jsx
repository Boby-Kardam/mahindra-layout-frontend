import { Home, CalendarCheck } from "lucide-react";

function FloatingButtons() {
  return (
    <div className="fixed right-5 bottom-6 z-[9999] flex flex-col gap-4">

      {/* Home Button */}
      <a
        href="#home"
        className="group flex items-center gap-3 bg-black text-white px-5 py-3 rounded-full shadow-xl hover:bg-red-600 transition-all duration-300"
      >
        <div className="bg-white text-black p-2 rounded-full group-hover:bg-black group-hover:text-white transition">
          <Home size={18} />
        </div>
        <span className="font-semibold text-sm">Home</span>
      </a>

    {/* Contact Button */}

      <a
        href="#contact"
        className="group flex items-center gap-3 bg-red-600 text-white px-5 py-3 rounded-full shadow-2xl hover:bg-black transition-all duration-300 animate-pulse"
      >
        <div className="bg-white text-red-600 p-2 rounded-full group-hover:bg-red-600 group-hover:text-white transition">
          <CalendarCheck size={18} />
        </div>
        <span className="font-semibold text-sm">Book Appointment</span>
      </a>

    </div>
  );
}

export default FloatingButtons;
