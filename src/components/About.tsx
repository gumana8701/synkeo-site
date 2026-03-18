const certifications = [
  "GoHighLevel Certified Agency Admin",
  "AI Voice Agent Specialist",
  "Full-Stack Automation Architect",
];

const stack = [
  { category: "AI & Voice", items: "Vapi.ai · Retell · Bland · ElevenLabs · OpenClaw" },
  { category: "Automation", items: "n8n · Zapier · Make.com · Custom Webhooks" },
  { category: "CRM & Data", items: "GoHighLevel · Airtable · Clay.com · Supabase" },
  { category: "Development", items: "Next.js · TypeScript · Node.js · Vercel · Postgres" },
  { category: "Infrastructure", items: "VPS · Docker · Linux · Self-hosted LLMs" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">
              Built by an operator,
              <br />
              <span className="text-[#38BDF8]">for operators</span>
            </h2>
            <p className="mt-6 text-[#475569] leading-relaxed">
              I&apos;m Guillermo Choto — an AI automation architect based in El
              Salvador. I don&apos;t just build tools, I build systems that run
              businesses.
            </p>
            <p className="mt-4 text-[#475569] leading-relaxed">
              With deep expertise across CRM platforms, voice AI, workflow
              automation, and custom development, I design solutions that
              eliminate manual work and scale operations — from lead generation
              to customer service to internal ops.
            </p>
            <div className="mt-8">
              {certifications.map((c) => (
                <div key={c} className="flex items-center gap-3 py-2">
                  <div className="w-2 h-2 bg-[#38BDF8] rounded-full flex-shrink-0" />
                  <span className="text-sm font-medium">{c}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-6">Tech Stack</h3>
            <div className="space-y-4">
              {stack.map((s) => (
                <div
                  key={s.category}
                  className="bg-white rounded-xl p-4 border border-slate-100"
                >
                  <div className="text-xs font-semibold text-[#38BDF8] uppercase tracking-wider mb-1">
                    {s.category}
                  </div>
                  <div className="text-sm text-[#475569]">{s.items}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
