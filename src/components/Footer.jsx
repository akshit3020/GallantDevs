export default function Footer() {
  return (
    <section className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <p className="text-sm text-white/80 leading-relaxed">
            Have a project in mind or need a reliable technology partner?
            Gallant Devs works with businesses to design, build, and scale
            digital solutions — from software to hardware. Get in touch and
            let’s turn your ideas into real, working systems.
          </p>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Gallant Devs</h3>
          <p className="text-sm text-white/80 leading-relaxed">
            Gallant Devs is a technology company focused on building practical,
            scalable digital products for modern businesses. We combine software
            engineering, product design, and system integration to deliver
            secure, reliable solutions.
          </p>
        </div>

        {/* Why Choose Us */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Why Choose Us</h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li>• End-to-end digital solutions</li>
            <li>• Web, mobile, cloud & hardware expertise</li>
            <li>• Business-first, scalable approach</li>
            <li>• Reliable delivery & long-term support</li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 mt-12">
        <div className="h-px bg-white/20" />
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 mt-6 flex flex-col md:flex-row gap-4 items-center justify-between text-xs uppercase tracking-widest text-white/70">
        <div>
          © 2026 Gallant Devs — Built for Business
        </div>

        <div className="flex gap-6">
          <a href="#" className="hover:text-white">Instagram</a>
          <a href="#" className="hover:text-white">LinkedIn</a>
          <a href="#" className="hover:text-white">Twitter</a>
        </div>
      </div>
    </section>
  );
}
