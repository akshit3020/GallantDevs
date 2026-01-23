export default function Technology() {
  return (
    <section className="relative bg-[#05060a] py-32">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section header */}
        <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">
          Technology
        </p>

        <h2 className="text-white text-3xl md:text-5xl font-semibold max-w-3xl leading-tight">
          Autonomous systems engineered for
          <span className="text-[#f5c518]"> mission-critical reliability</span>
        </h2>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="border border-white/10 rounded-2xl p-8
                          bg-white/[0.02] hover:bg-white/[0.04] transition">
            <h3 className="text-white text-lg font-medium mb-4">
              AI Autonomy
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Advanced onboard intelligence enabling real-time
              perception, decision-making, and autonomous mission execution
              without human intervention.
            </p>
          </div>

          {/* Card 2 */}
          <div className="border border-white/10 rounded-2xl p-8
                          bg-white/[0.02] hover:bg-white/[0.04] transition">
            <h3 className="text-white text-lg font-medium mb-4">
              Flight Control Stack
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Custom flight stack optimized for stability, redundancy,
              and precision control across complex aerial environments.
            </p>
          </div>

          {/* Card 3 */}
          <div className="border border-white/10 rounded-2xl p-8
                          bg-white/[0.02] hover:bg-white/[0.04] transition">
            <h3 className="text-white text-lg font-medium mb-4">
              Secure Communications
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Encrypted, low-latency communication systems designed
              for contested and high-risk operational theaters.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
