import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const techItems = [
  "AI",
  "Computer Vision",
  "Web Apps",
  "Mobile Apps",
  "Hardware",
  "Embedded Systems",
  "Cloud",
  "IoT",
];

export default function Team() {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const radius = 260;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    itemsRef.current.forEach((el, i) => {
      const angle = (i / techItems.length) * Math.PI * 2;
      const x = Math.cos(angle) * radius *1.2;
      const y = Math.sin(angle) * radius *1.2;

      gsap.fromTo(
        el,
        {
          x: x * 2,
          y: y * 2,
          scale: 0,
          opacity: 0,
        },
        {
          x,
          y,
          scale: 1,
          opacity: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
          duration:6,
        }
      );
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen text-white flex items-center justify-center overflow-hidden"
    >
      {/* Orbit container */}
      <div className="absolute inset-0 flex items-center justify-center">
        {techItems.map((item, i) => (
          <div
  key={i}
  ref={(el) => (itemsRef.current[i] = el)}
  className="
    group absolute w-32 h-32 rounded-full
    flex items-center justify-center text-center px-3
    text-sm font-semibold tracking-wide text-[#0e100f]
    bg-[#DAA520]
    backdrop-blur-md
    shadow-[0_10px_40px_rgba(218,165,32,0.35)]
    cursor-pointer
    transition-all duration-500 ease-out

    hover:scale-110
    hover:-translate-y-2
    hover:shadow-[0_20px_70px_rgba(218,165,32,0.6)]
  "
>
  {/* Glow ring */}
  <span
    className="
      absolute inset-0 rounded-full
      border border-white/30
      opacity-60
      group-hover:opacity-100
      transition-opacity duration-500
    "
  />

  {/* Soft outer glow */}
  <span
    className="
      absolute -inset-2 rounded-full
      bg-[#DAA520]/30 blur-xl
      opacity-0
      group-hover:opacity-100
      transition-opacity duration-500
    "
  />

  {/* Text */}
  <span className="relative z-10">
    {item}
  </span>
</div>

        ))}
      </div>

      {/* Center content */}
      <div className="relative z-10 text-center max-w-xl px-6">
        <h2 className="text-5xl md:text-6xl mb-6">
          One Team. Every Technology.
        </h2>
        <p className="text-sm opacity-80">
          We work across a wide range of technology fields, including AI,
          computer vision, web platforms, mobile applications, and electronic
          hardware. By unifying software and hardware expertise under one roof,
          we deliver complete, reliable solutions tailored to your business
          needs.
        </p>
      </div>
    </section>
  );
}
