export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-[10%] w-72 h-72 bg-[#38BDF8]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-[5%] w-96 h-96 bg-[#C4B5FD]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-[30%] w-48 h-48 bg-[#2DD4BF]/8 rounded-full blur-2xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-24 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-[#38BDF8]/10 text-[#0284C7] text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-[#38BDF8] rounded-full animate-pulse" />
            AI-Powered Automation
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
            Intelligent systems
            <br />
            that <span className="text-[#38BDF8]">work for you</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-[#475569] max-w-xl leading-relaxed">
            We design and deploy AI voice agents, custom integrations, and
            automation workflows that transform how your business operates.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-[#38BDF8] text-white px-8 py-3.5 rounded-full text-base font-semibold hover:bg-[#0EA5E9] transition-colors shadow-lg shadow-[#38BDF8]/25"
            >
              Start a Project
            </a>
            <a
              href="#projects"
              className="border border-slate-200 text-[#1E3A5F] px-8 py-3.5 rounded-full text-base font-semibold hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors"
            >
              View Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
