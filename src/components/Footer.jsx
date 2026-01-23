import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function FullFooter() {
  const footerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      footerRef.current,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative group w-screen overflow-hidden bg-[#DAA520] text-[#0e100f] border-red-500 border-t rounded-t-full"
    >
      {/* Hover Glow Ring */}
      <span
        className="
          pointer-events-none
          absolute inset-0
          border border-[#0e100f]/30
          opacity-40
          group-hover:opacity-100
          transition-opacity duration-500
        "
      />

      {/* Soft Outer Glow */}
      <span
        className="
          pointer-events-none
          absolute -inset-10
          bg-[#DAA520]/40
          blur-2xl
          opacity-0
          group-hover:opacity-100
          transition-opacity duration-500
        "
      />

      {/* ================= TOP ROUNDED SECTION ================= */}
      <div className="relative h-[85vh] overflow-hidden">
        {/* Arc */}
        <div
          className="
            absolute bottom-0 left-1/2
            -translate-x-1/2
            w-[140%] h-[140%]
            bg-[#DAA520]
            rounded-t-full
          "
        />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <h1 className="font-serif text-[42px] md:text-[56px] leading-tight">
            Sign Up <span className="italic">to</span> Get Started
          </h1>

          <p className="mt-4 max-w-md text-sm opacity-80">
            Sign up and start making an impact today. Our customer service team
            will be in touch with you shortly.
          </p>

          <div className="mt-8 flex gap-4">
            {["Sign Up", "Contact Us"].map((btn) => (
              <button
                key={btn}
                className="
                  px-6 py-2 rounded-full
                  border border-[#0e100f]
                  text-sm
                  hover:bg-[#0e100f]
                  hover:text-[#DAA520]
                  transition-all duration-300
                "
              >
                {btn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ================= DIVIDER ================= */}
      <div className="h-px bg-[#0e100f]/60 w-full" />

      {/* ================= BOTTOM FOOTER ================= */}
      <div className="max-w-7xl mx-auto px-6 py-4 text-[11px] uppercase tracking-widest">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {/* Left */}
          <div>
            © Copyright Vaayu Tech 2021
          </div>

          {/* Center */}
          <div className="flex gap-6 justify-start md:justify-center">
            <a href="#" className="hover:opacity-60">LinkedIn</a>
            <a href="#" className="hover:opacity-60">Instagram</a>
            <a href="#" className="hover:opacity-60">Twitter</a>
          </div>

          {/* Right */}
          <div className="flex flex-wrap gap-6 justify-start md:justify-end items-center">
            <a href="#" className="hover:opacity-60">Privacy</a>
            <a href="#" className="hover:opacity-60">Terms & Conditions</a>
            <a href="#" className="hover:opacity-60">Legals</a>

            <div className="flex items-center gap-1 font-semibold">
              <span>NET ZERO</span>
              <span className="border border-[#0e100f] px-1 text-[9px]">
                2030
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
