import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import logo from "../../public/logo.png"

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      imageRef.current,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      }
    );

    gsap.fromTo(
      textRef.current.children,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 2,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#d9d4cd] py-32"
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-center items-center gap-20">

        {/* logo*/}
        <div className="flex justify-center md:justify-start">
          <div
            ref={imageRef}
            className="w-56 md:w-72 "
          >
            <img
              src={logo}
              alt="logo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Text */}
        <div ref={textRef} className="">
          <h2 className="text-5xl md:text-5xl font-serif mb-4 leading-tight">
            One Partner. Complete Digital Solutions.
          </h2>

          <p className="text-md leading-relaxed opacity-80">
            We are a full-service IT firm helping businesses design, build, and scale powerful digital solutions. From high-performance web and mobile applications to custom software, cloud systems, and enterprise hardware, we deliver technology that works seamlessly across your entire operation. Our team brings together deep expertise in software engineering, hardware integration, and emerging technologies to create secure, scalable, and future-ready systems. Whether you’re launching a new product, modernizing your infrastructure, or optimizing existing workflows, we act as your long-term technology partner — turning complex challenges into reliable, business-driven solutions.
          </p>
        </div>

      </div>
    </section>
  );
}
