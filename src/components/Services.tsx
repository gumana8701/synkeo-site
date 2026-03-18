const services = [
  {
    icon: "🎙️",
    title: "AI Voice Agents",
    description:
      "Deploy intelligent voice agents that handle inbound and outbound calls 24/7. Powered by Vapi.ai, Retell, Bland, and ElevenLabs.",
    tags: ["Vapi.ai", "Retell", "Bland", "ElevenLabs"],
  },
  {
    icon: "⚡",
    title: "Workflow Automation",
    description:
      "Connect your tools and eliminate manual work with custom automation flows across your entire tech stack.",
    tags: ["n8n", "Zapier", "Make.com", "Webhooks"],
  },
  {
    icon: "🔌",
    title: "Custom API Integrations",
    description:
      "Build seamless bridges between platforms that don't natively talk to each other. Any API, any direction.",
    tags: ["REST APIs", "GoHighLevel", "Supabase", "Airtable"],
  },
  {
    icon: "📊",
    title: "CRM & Data Solutions",
    description:
      "Design dashboards, automate data enrichment, and build custom CRM workflows that give you real visibility.",
    tags: ["GoHighLevel", "Clay.com", "Airtable", "Supabase"],
  },
  {
    icon: "🤖",
    title: "AI Chatbots & Agents",
    description:
      "Multi-channel AI agents for customer support, sales, and operations — Slack, WhatsApp, Discord, and more.",
    tags: ["OpenClaw", "Slack Bots", "WhatsApp", "Discord"],
  },
  {
    icon: "🖥️",
    title: "Infrastructure & Deployment",
    description:
      "Self-hosted LLMs, VPS management, and production deployments. Full control of your AI infrastructure.",
    tags: ["VPS", "Docker", "Vercel", "Self-hosted LLMs"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">What We Build</h2>
          <p className="mt-4 text-[#475569] max-w-2xl mx-auto">
            End-to-end AI solutions — from voice agents that handle live calls
            to custom integrations that make your platforms work together.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-[#38BDF8]/30 hover:shadow-lg hover:shadow-[#38BDF8]/5 transition-all group"
            >
              <span className="text-3xl">{s.icon}</span>
              <h3 className="mt-4 text-lg font-semibold group-hover:text-[#38BDF8] transition-colors">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                {s.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs bg-[#38BDF8]/8 text-[#0284C7] px-2.5 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
