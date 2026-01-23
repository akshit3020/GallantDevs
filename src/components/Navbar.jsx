import { useState } from "react";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import logo from "../../public/logo.png"

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <nav className="w-full relative max-w-7xl mx-auto">
      <div className="w-full px-6 h-20 flex justify-between items-center text-gray-400">
        
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <img
            src={logo}
            alt=""
            className="
              w-10
              transition-transform duration-300 ease-out
              group-hover:rotate-[-6deg]
              group-hover:scale-105
            "
          />

          <h1
            className="
              text-xl font-extrabold uppercase logo
              transition-all duration-300 ease-out
              group-hover:tracking-wider
            "
          >
            Gallant-Devs
          </h1>
        </div>


        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm relative ">
          <a className="hover:text-white duration-700 relative after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-neutral-800 after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.65_0.05_0.36_1)] hover:after:origin-bottom-left hover:after:scale-x-100 dark:after:bg-white cursor-pointer">Customer Stories</a>

          {/* Services dropdown */}
          <button
            onClick={() => setServicesOpen(!servicesOpen)}
            className="flex items-center gap-1 hover:text-white duration-700 relative after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-neutral-800 after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.65_0.05_0.36_1)] hover:after:origin-bottom-left hover:after:scale-x-100 dark:after:bg-white cursor-pointerrelative after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-neutral-800 after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.65_0.05_0.36_1)] hover:after:origin-bottom-left hover:after:scale-x-100 dark:after:bg-white cursor-pointer">           Services
            <FiChevronDown
              className={`transition-transform duration-300 ${
                servicesOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <a className="hover:text-white duration-700 relative after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-neutral-800 after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.65_0.05_0.36_1)] hover:after:origin-bottom-left hover:after:scale-x-100 dark:after:bg-white cursor-pointer">About</a>
          <a className="hover:text-white duration-700 relative after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-neutral-800 after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.65_0.05_0.36_1)] hover:after:origin-bottom-left hover:after:scale-x-100 dark:after:bg-white cursor-pointer max-lg:hidden">Contact us</a>
        </div>

        {/* CTA */}
        <button className="
          hidden md:block cursor-pointer
          relative overflow-hidden
          font-semibold text-[#0e100f]
          bg-[#DAA520]
          px-6 py-2
          rounded-full text-sm

          transition-all duration-500 ease-out
          hover:-translate-y-[2px]
          hover:shadow-[0_8px_25px_rgba(218,165,32,0.35)]
          active:translate-y-0
        ">
          <span className="relative z-10">Get In Touch</span>

          {/* light sweep */}
          <span
            className="
              absolute inset-0
              bg-gradient-to-r from-transparent via-white/40 to-transparent
              translate-x-[-100%]
              hover:translate-x-[100%]
              transition-transform duration-700 ease-in-out
            "
          />
        </button>


        {/* Mobile toggle */}
        <button
          className="md:hidden text-2xl transition-transform duration-300 text-[#DAA520]"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Desktop Services Dropdown */}
      <div
        className={`absolute left-0 w-full bg-white overflow-hidden transition-all duration-300 ease-out rounded-b-xl z-20
        ${servicesOpen ? "h-64 opacity-100" : "h-0 opacity-0"}`}
      >
        {/* empty for now */}
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out
        ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="bg-white border border-red-500 px-6 pb-6 pt-4 space-y-4 text-sm text-[#0e100f] font-semibold">
          <a className="block cursor-pointer">Customer Stories</a>
          <a className="block cursor-pointer">Services</a>
          <a className="block cursor-pointer">About</a>
          <a className="block cursor-pointer">Contact us</a>

          {/* CTA */}
        <button className="
          relative overflow-hidden cursor-pointer w-full
          font-semibold text-[#0e100f]
          bg-[#DAA520]
          px-6 py-2
          rounded-full text-sm

          transition-all duration-300 ease-out
          hover:-translate-y-[2px]
          hover:shadow-[0_8px_25px_rgba(218,165,32,0.35)]
          active:translate-y-0
        ">
          <span className="relative z-10">Get In Touch</span>

          {/* light sweep */}
          <span
            className="
              absolute inset-0
              bg-gradient-to-r from-transparent via-white/40 to-transparent
              translate-x-[-100%]
              hover:translate-x-[100%]
              transition-transform duration-700 ease-in-out
            "
          />
        </button>
        </div>
      </div>
    </nav>
  );
}
