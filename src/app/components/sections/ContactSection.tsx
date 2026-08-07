import { useState } from "react";
import { Phone, Mail, Github, Linkedin, ExternalLink } from "lucide-react";
import confetti from "canvas-confetti";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { SectionHeading } from "../custom/SectionHeading";

export function ContactSection() {
  const { ref, visible } = useScrollReveal();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#06b6d4", "#6366f1", "#a855f7", "#22c55e", "#f59e0b"],
    });

    const whatsappMessage = `Hello Salman,%0A%0AName: ${form.name}%0AEmail: ${form.email}%0A%0AMessage:%0A${form.message}`;
    window.open(`https://wa.me/919392390290?text=${whatsappMessage}`, "_blank");
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3500);
  };

  const contactItems = [
    { icon: <Phone size={16} />, label: "Phone", value: "9392390290", href: "tel:9392390290", color: "#22c55e" },
    { icon: <Mail size={16} />, label: "Email", value: "mdsalmankhan13042006@gmail.com", href: "mailto:mdsalmankhan13042006@gmail.com", color: "#06b6d4" },
    { icon: <Github size={16} />, label: "GitHub", value: "Mohammad-Salman-Khan", href: "https://github.com/Mohammad-Salman-Khan", color: "#818cf8" },
    { icon: <Linkedin size={16} />, label: "LinkedIn", value: "salman-khan-b53076329", href: "https://linkedin.com/in/salman-khan-b53076329", color: "#0ea5e9" },
  ];

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="absolute bottom-0 -right-32 w-[500px] h-[500px] bg-purple-700/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 -left-32 w-[450px] h-[450px] bg-cyan-600/7 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-14"
        }`}
      >
        <SectionHeading eyebrow="Get In Touch" title="Contact" accent="Me" />

        <div className="grid lg:grid-cols-2 gap-8">
          <div
            className="rounded-2xl p-px"
            style={{
              background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(6,182,212,0.1), transparent)",
            }}
          >
            <div className="h-full rounded-2xl p-7 bg-[#111827]/90 backdrop-blur space-y-7">
              <div>
                <h3 className="font-orbitron text-white font-bold text-xl mb-3">
                  {"Let's connect"}
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  I am always open to discussing new opportunities, collaborations, internships, or
                  simply having a conversation about technology and AI.
                </p>
              </div>

              <div className="space-y-1.5">
                {contactItems.map(({ icon, label, value, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3.5 rounded-xl transition-all duration-200 group hover:bg-slate-800/30"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: color + "15",
                        color,
                        border: `1px solid ${color}25`,
                      }}
                    >
                      {icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-slate-600 text-xs">{label}</p>
                      <p className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors truncate">
                        {value}
                      </p>
                    </div>
                    <ExternalLink size={12} className="ml-auto flex-shrink-0 text-slate-700 group-hover:text-slate-400 transition-colors" />
                  </a>
                ))}
              </div>

              <div className="flex gap-2.5 pt-1">
                {[
                  { icon: <Github size={15} />, href: "https://github.com/Mohammad-Salman-Khan", color: "#818cf8" },
                  { icon: <Linkedin size={15} />, href: "https://linkedin.com/in/salman-khan-b53076329", color: "#0ea5e9" },
                  { icon: <Mail size={15} />, href: "mailto:mdsalmankhan13042006@gmail.com", color: "#06b6d4" },
                ].map(({ icon, href, color }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl border border-slate-800 flex items-center justify-center text-slate-600 transition-all duration-300 hover:scale-110"
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.color = color;
                      el.style.borderColor = color + "44";
                      el.style.backgroundColor = color + "10";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.color = "";
                      el.style.borderColor = "";
                      el.style.backgroundColor = "";
                    }}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl p-7 border border-slate-800 space-y-5"
            style={{
              background: "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(7,14,26,0.98))",
            }}
          >
            <h3 className="font-orbitron text-white font-bold text-xl">Send a message</h3>

            {[
              { name: "name", label: "Your Name", placeholder: "Your full name", type: "text" },
              { name: "email", label: "Email Address", placeholder: "your@email.com", type: "email" },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wider font-orbitron">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.name as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-800/60 border border-slate-700/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/70 focus:ring-1 focus:ring-indigo-500/30 transition-all duration-200 text-sm"
                />
              </div>
            ))}

            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wider font-orbitron">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="I'd love to collaborate on..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                className="w-full px-4 py-3.5 rounded-xl bg-slate-800/60 border border-slate-700/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/70 focus:ring-1 focus:ring-indigo-500/30 transition-all duration-200 text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="group w-full py-4 rounded-xl text-white font-semibold text-sm font-orbitron transition-all duration-300 hover:scale-[1.02] relative overflow-hidden"
              style={{ background: "linear-gradient(135deg, #06b6d4, #6366f1)" }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(135deg, #0891b2, #4f46e5)" }}
              />
              <span className="relative z-10">
                {sent ? "✓ Opening WhatsApp..." : "Send via WhatsApp →"}
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
