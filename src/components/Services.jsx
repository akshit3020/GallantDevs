const services = [
  {
    title: "Web Design & User Experience",
    description:
      "Crafting intuitive and visually compelling user experiences that captivate and convert. Every design decision is backed by user research and modern design principles.",
    points: [
      "UI/UX Strategy & Research",
      "Wireframing & Prototyping",
      "Visual Design & Branding",
      "High-Fidelity Interface Design",
    ],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200",
  },
  {
    title: "Web & Mobile Application Development",
    description:
      "We build fast, secure, and scalable applications tailored to your business goals, using modern frameworks and proven architectures.",
    points: [
      "Custom Web Applications",
      "iOS & Android Development",
      "API & Backend Systems",
      "Performance Optimization",
    ],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200",
  },
  {
    title: "Hardware & Embedded Systems",
    description:
      "From concept to deployment, we design and integrate reliable hardware systems that seamlessly connect with software platforms.",
    points: [
      "Embedded Systems Design",
      "IoT Solutions",
      "Hardware Prototyping",
      "System Integration",
    ],
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1200",
  },
];

export default function Services() {
  return (
    <section className=" text-white py-24">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-20 px-6">
        <h2 className="text-4xl md:text-5xl font-semibold mb-4">
          Services
        </h2>
        <p className="text-sm text-white/70">
          Comprehensive digital solutions tailored to elevate your brand and
          drive meaningful results.
        </p>
      </div>

      {/* Services */}
      <div className="space-y-32">
        {services.map((service, index) => {
          const isReverse = index % 2 !== 0;

          return (
            <div
              key={index}
              className={`max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-14 items-center ${
                isReverse ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className={`${isReverse ? "md:order-2" : ""}`}>
                <div className="relative rounded-3xl overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                </div>
              </div>

              {/* Content */}
              <div className={`${isReverse ? "md:order-1" : ""}`}>
                <h3 className="text-3xl font-semibold mb-6">
                  {service.title}
                </h3>

                <p className="text-sm text-white/80 leading-relaxed mb-8">
                  {service.description}
                </p>

                <ul className="space-y-3 text-sm text-white/80">
                  {service.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#DAA520]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
