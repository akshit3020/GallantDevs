const reviews = [
  {
    name: "Sarah M.",
    role: "Startup Founder",
    text: "The team delivered our web platform exactly as promised. Clean architecture and great performance."
  },
  {
    name: "David R.",
    role: "Operations Manager",
    text: "From hardware to cloud deployment, everything was handled professionally."
  },
  {
    name: "Ayesha K.",
    role: "Product Lead",
    text: "Our mobile app launch was smooth and scalable. Excellent long-term planning."
  },
  {
    name: "Michael T.",
    role: "CTO",
    text: "They feel more like a technology partner than a vendor. Highly reliable."
  },
  {
    name: "Sarah M.",
    role: "Startup Founder",
    text: "The team delivered our web platform exactly as promised. Clean architecture and great performance."
  },
  {
    name: "David R.",
    role: "Operations Manager",
    text: "From hardware to cloud deployment, everything was handled professionally."
  },
  {
    name: "Ayesha K.",
    role: "Product Lead",
    text: "Our mobile app launch was smooth and scalable. Excellent long-term planning."
  },
  {
    name: "Michael T.",
    role: "CTO",
    text: "They feel more like a technology partner than a vendor. Highly reliable."
  }
];

export default function ReviewsMarquee() {
  return (
    <section className="relative py-20 overflow-hidden border border-red-500">
      <h2 className="text-center text-4xl md:text-4xl font-semibold text-white mb-12">
        What Our Clients Say
      </h2>

      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0e100f] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0e100f] to-transparent z-10" />

      {/* Marquee */}
      <div className="relative overflow-hidden border h-56">
        <div className="flex py-5 w-max gap-6 animate-marquee hover:[animation-play-state:paused]">
          {[...reviews, ...reviews].map((review, i) => (
            <div
              key={i}
              className="
                group w-80 shrink-0 rounded-2xl
                bg-[#DAA520] backdrop-blur-lg
                
                p-6 text-[#0e100f]
                shadow-[0_20px_60px_rgba(0,0,0,0.35)]
                transition-all duration-500

                hover:-translate-y-2
                hover:shadow-[0_30px_80px_rgba(218,165,32,0.35)]
              "
            >
              <p className="text-sm leading-relaxed opacity-90 mb-5">
                “{review.text}”
              </p>

              <div className="text-sm font-semibold">
                {review.name}
              </div>
              <div className="text-xs opacity-70">
                {review.role}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
