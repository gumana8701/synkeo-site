export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to <span className="text-[#38BDF8]">automate</span>?
        </h2>
        <p className="mt-4 text-[#475569] max-w-xl mx-auto">
          Tell us about your project and we&apos;ll get back to you within 24
          hours with a plan.
        </p>
        <div className="mt-10 bg-[#F8FAFC] rounded-2xl p-8 border border-slate-100">
          <form
            action="https://formspree.io/f/placeholder"
            method="POST"
            className="space-y-5"
          >
            <div className="grid md:grid-cols-2 gap-5">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-colors"
              />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-colors"
              />
            </div>
            <textarea
              name="message"
              rows={4}
              placeholder="Tell us about your project..."
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-colors resize-none"
            />
            <button
              type="submit"
              className="w-full bg-[#38BDF8] text-white py-3.5 rounded-xl font-semibold hover:bg-[#0EA5E9] transition-colors shadow-lg shadow-[#38BDF8]/25"
            >
              Send Message
            </button>
          </form>
          <p className="mt-4 text-xs text-[#94A3B8]">
            Or reach out directly at{" "}
            <a
              href="mailto:gumana8701@gmail.com"
              className="text-[#38BDF8] hover:underline"
            >
              gumana8701@gmail.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
