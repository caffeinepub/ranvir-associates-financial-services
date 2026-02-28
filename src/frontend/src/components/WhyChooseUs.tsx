import { Award, Users, ShieldCheck, Zap } from "lucide-react";

const highlights = [
  {
    icon: Award,
    value: "10+",
    label: "Years Experience",
    description: "Over a decade of deep expertise in GST and Income Tax law.",
  },
  {
    icon: Users,
    value: "5,000+",
    label: "Happy Clients",
    description: "Trusted by thousands of businesses and individuals across India.",
  },
  {
    icon: ShieldCheck,
    value: "100%",
    label: "Accuracy Guarantee",
    description: "We stand behind every return filed — zero errors, zero stress.",
  },
  {
    icon: Zap,
    value: "48hrs",
    label: "Quick Turnaround",
    description: "Most filings completed within 48 hours of receiving documents.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative py-20 md:py-28 bg-navy-950 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 dot-grid" />
      <div className="absolute inset-0 diagonal-lines" />

      {/* Decorative number */}
      <div className="absolute right-[-1rem] top-8 section-number text-white/[0.04] select-none pointer-events-none hidden lg:block">
        03
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold-400 mb-3">
            Why Trust Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            The Ranvir Associates{" "}
            <span className="text-gold-400 italic">Advantage</span>
          </h2>
          <p className="mt-5 text-base text-white/50 leading-relaxed">
            We don't just file taxes — we protect your interests and help you
            grow with confidence.
          </p>
        </div>

        {/* Highlight boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map(({ icon: Icon, value, label, description }, index) => (
            <div
              key={label}
              className="glass-card rounded-xl p-7 group hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gold-500/10 mb-5 group-hover:bg-gold-500/20 transition-colors">
                <Icon className="w-6 h-6 text-gold-400" strokeWidth={1.5} />
              </div>
              <div className="font-display font-bold text-4xl text-gold-400 mb-1">
                {value}
              </div>
              <div className="font-semibold text-white text-sm mb-2">{label}</div>
              <p className="text-xs text-white/50 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
