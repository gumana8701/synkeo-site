const projects = [
  {
    name: "ORAIA",
    description:
      "AI-powered customer service agent with ElevenLabs voice synthesis, Supabase backend, and multi-channel support across Slack and WhatsApp.",
    tech: ["Next.js", "ElevenLabs", "Supabase", "Slack", "WhatsApp"],
    github: "https://github.com/gumana8701/ORAIA",
    color: "#38BDF8",
  },
  {
    name: "GHL Field Usage Dashboard",
    description:
      "Audit and clean up GoHighLevel custom fields across contacts. Syncs data, counts usage by source, and deletes unused fields via API.",
    tech: ["Next.js", "Prisma", "Postgres", "GoHighLevel API"],
    github: "https://github.com/gumana8701/ghl-field-usage-dashboard",
    color: "#2DD4BF",
  },
  {
    name: "GHL QA Agent KPIs",
    description:
      "QA scoring and call attempt KPI dashboard for GoHighLevel agents with real-time analytics and management alerts.",
    tech: ["Next.js", "Supabase", "Tailwind", "Charts"],
    github: "https://github.com/gumana8701/ghl-qa-agent-kpis",
    color: "#C4B5FD",
  },
  {
    name: "AIBOTS",
    description:
      "Experimental lab for conversational AI agents, automation prototypes, and voice AI workflow testing.",
    tech: ["AI Agents", "Voice AI", "Automation"],
    github: "https://github.com/gumana8701/AIBOTS",
    color: "#38BDF8",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">Our Work</h2>
          <p className="mt-4 text-[#475569] max-w-2xl mx-auto">
            Live projects and tools we&apos;ve built — from AI voice agents to
            CRM analytics dashboards.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p) => (
            <a
              key={p.name}
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-slate-100 transition-all"
            >
              {/* Color accent bar */}
              <div
                className="h-1.5"
                style={{ backgroundColor: p.color }}
              />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold group-hover:text-[#38BDF8] transition-colors">
                    {p.name}
                  </h3>
                  <svg
                    className="w-5 h-5 text-slate-300 group-hover:text-[#38BDF8] transition-colors"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </div>
                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  {p.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-medium bg-[#F1F5F9] text-[#475569] px-2.5 py-1 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
