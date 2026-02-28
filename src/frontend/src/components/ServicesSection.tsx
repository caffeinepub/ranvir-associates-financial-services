import {
  Building2,
  FileCheck,
  ClipboardList,
  Receipt,
  TrendingUp,
  Percent,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "GST Registration",
    description:
      "Get your business GST registered quickly and correctly. We handle all documentation and submission for a hassle-free experience.",
  },
  {
    icon: FileCheck,
    title: "GST Return Filing",
    description:
      "Timely and accurate GSTR-1, GSTR-3B, and annual return filing to keep your business compliant and penalty-free.",
  },
  {
    icon: ClipboardList,
    title: "GST Audit & Assessment",
    description:
      "Expert representation and documentation for GST audits and assessments by tax authorities.",
  },
  {
    icon: Receipt,
    title: "ITR Filing (Income Tax)",
    description:
      "Complete Income Tax Return filing for individuals, businesses, and HUFs — all ITR forms covered.",
  },
  {
    icon: TrendingUp,
    title: "Tax Planning & Advisory",
    description:
      "Strategic tax planning to legally minimize your tax liability and maximize savings for the coming financial year.",
  },
  {
    icon: Percent,
    title: "TDS / TCS Filing",
    description:
      "Quarterly TDS returns, TDS certificates, and TCS compliance handled precisely and on time.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative py-20 md:py-28 bg-background overflow-hidden">
      {/* Decorative number */}
      <div className="absolute left-[-1rem] top-8 section-number text-navy-950/[0.04] select-none pointer-events-none hidden lg:block">
        02
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold-500 mb-3">
            What We Offer
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-navy-950 leading-tight">
            Comprehensive{" "}
            <span className="relative inline-block">
              Tax Services
              <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gold-500 rounded-full" />
            </span>
          </h2>
          <p className="mt-5 text-base text-muted-foreground leading-relaxed">
            From registration to filing, we cover every aspect of GST and
            Income Tax compliance for you.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className="group relative bg-card border border-border rounded-xl p-7 hover-lift shadow-card cursor-default"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-gold-500/60 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Icon */}
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-navy-950/[0.06] mb-5 group-hover:bg-navy-950/[0.1] transition-colors duration-200">
                <Icon className="w-6 h-6 text-navy-900" strokeWidth={1.5} />
              </div>

              <h3 className="font-display font-bold text-lg text-navy-950 mb-2">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {description}
              </p>

              {/* Bottom gold dot indicator */}
              <div className="mt-5 flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-gold-500 opacity-60 group-hover:opacity-100 transition-opacity" />
                <span className="text-xs text-muted-foreground group-hover:text-navy-900 transition-colors font-medium">
                  Learn more
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
