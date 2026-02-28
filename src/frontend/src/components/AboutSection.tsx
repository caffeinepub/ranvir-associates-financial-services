import { CheckCircle } from "lucide-react";

const credentials = [
  "Chartered Accountant (CA) with 10+ years of practice",
  "Registered GST Practitioner & Income Tax Consultant",
  "Served 5,000+ clients across manufacturing, retail, and services",
  "Dedicated support team for quick query resolution",
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 md:py-28 bg-background overflow-hidden">
      {/* Decorative number */}
      <div className="absolute left-[-1rem] top-8 section-number text-navy-950/[0.04] select-none pointer-events-none hidden lg:block">
        04
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Photo / visual side */}
          <div className="relative order-2 lg:order-1">
            {/* Main card */}
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-navy-950 to-navy-800 aspect-[4/5] max-w-sm mx-auto lg:mx-0 shadow-[0_24px_80px_oklch(0.15_0.04_265/0.25)]">
              {/* Background pattern */}
              <div className="absolute inset-0 dot-grid opacity-50" />

              {/* Centered monogram / placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-28 h-28 rounded-full bg-white/[0.08] border-2 border-gold-500/40 flex items-center justify-center mb-4">
                  <span className="font-display font-bold text-4xl text-gold-400">
                    RP
                  </span>
                </div>
                <p className="font-display font-bold text-xl text-white">
                  Rajesh Patel
                </p>
                <p className="text-sm text-white/50 mt-1">CA, GST Practitioner</p>
              </div>

              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/[0.1] backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3">
                <p className="text-xs text-white/50 mb-0.5">Based in</p>
                <p className="text-sm font-semibold text-white">Mumbai, Maharashtra</p>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-gold-500/10 blur-2xl hidden lg:block" />
          </div>

          {/* Content side */}
          <div className="order-1 lg:order-2">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold-500 mb-3">
              About Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-navy-950 leading-tight mb-6">
              Putting Your{" "}
              <span className="relative inline-block">
                Compliance
                <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gold-500 rounded-full" />
              </span>{" "}
              First
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-5">
              Hi, I'm Rajesh Patel — a Chartered Accountant with over a decade of
              experience helping businesses and individuals navigate the
              complexities of Indian taxation.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              I founded Ranvir Associates & Financial Services with a simple mission: make tax compliance
              accessible, transparent, and stress-free. Whether you're a first-time
              taxpayer or a growing enterprise, my team treats every client with the
              same attention to detail and personal care.
            </p>

            {/* Credentials */}
            <ul className="space-y-3">
              {credentials.map((cred) => (
                <li key={cred} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" strokeWidth={1.75} />
                  <span className="text-sm text-foreground leading-relaxed">{cred}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
