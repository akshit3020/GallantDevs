import { useState } from "react";
import Mingle from "../../public/Mingle.mp4"
export default function Hero() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className=" w-full h-[calc(100vh-5rem)] relative overflow-hidden text-white">
      <div className="py-4 max-h-98 max-md:h-64 h-98 cursor-pointer flex justify-end">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="rounded-l-lg h-full"
          src={Mingle}
        />
      </div>
      <div className="z-10 h-[calc(100%-25rem)] px-6 flex justify-between items-en max-md:flex-col justify-items-start">

        {/* Left text */}
        <h1 className="text-5xl md:text-6xl leading-tight md:pb-20 pb-7 self-start max-w-128">
          Building Complete Digital Solutions —
          <br />
          <span className="italic"> From Code to Infrastructure</span>
        </h1>

        {/* Right content */}
<div className="max-w-md pb-5 self-end space-y-8">
  <p className="text-sm leading-relaxed opacity-80">
    We are a full-service IT firm delivering powerful web applications,
    high-performance mobile apps, and end-to-end technology solutions tailored
    to your business. From custom software development and cloud systems to
    enterprise hardware, networking, and ongoing IT support, we handle
    everything under one roof. Our team blends innovation, security, and
    scalability to transform ideas into reliable digital ecosystems that grow
    with you.
  </p>

  <button
  className="
    w-full cursor-pointer
    rounded-full px-6 py-2 text-sm font-semibold

    border border-[#DAA520]
    text-[#DAA520] bg-transparent

    transition-all duration-300 ease-out
    hover:bg-[#DAA520]
    hover:text-[#0e100f]
    hover:-translate-y-[1px]
    hover:shadow-md
    active:translate-y-0
  "
>
  Get In Touch
</button>


</div>

      </div>

      {/* Showcase */}
      <div className="absolute inset-0 flex justify-center items-start p-4">
         {/* overlay when expanded */}
      </div>
    </section>
  );
}
