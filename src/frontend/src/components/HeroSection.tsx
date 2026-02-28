import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Shield } from "lucide-react";

interface HeroSectionProps {
  onConsultation: () => void;
  onFileReturns: () => void;
}

export function HeroSection({ onConsultation, onFileReturns }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-navy-950"
    >
      {/* Background layers */}
      <div className="absolute inset-0 dot-grid" />
      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[oklch(0.28_0.06_265)] blur-[120px] opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[oklch(0.78_0.17_78/0.08)] blur-[80px] pointer-events-none" />

      {/* Decorative oversized number */}
      <div className="absolute right-[-2rem] top-1/2 -translate-y-1/2 section-number text-white/[0.03] select-none pointer-events-none hidden lg:block">
        01
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-3xl">
          {/* Label pill */}
          <div className="inline-flex items-center gap-2 bg-white/[0.06] border border-white/10 rounded-full px-4 py-1.5 mb-8 animate-fade-in-up">
            <Shield className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-xs font-medium text-white/70 tracking-wide uppercase">
              Trusted GST &amp; Income Tax Experts
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 animate-fade-in-up animate-delay-100">
            Expert GST &amp;{" "}
            <span className="text-gold-400 italic">Income Tax</span>{" "}
            Services
          </h1>

          {/* Subtext */}
          <p className="text-lg sm:text-xl text-white/60 leading-relaxed mb-10 max-w-xl animate-fade-in-up animate-delay-200">
            Simplifying taxes for businesses and individuals. Fast, accurate,
            and reliable — so you can focus on what matters most.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-delay-300">
            <Button
              size="lg"
              className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold px-8 py-6 text-base shadow-gold transition-all duration-200 hover:shadow-[0_8px_32px_oklch(0.84_0.15_82/0.5)] group"
              onClick={onConsultation}
            >
              Get Free Consultation
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 hover:border-white/40 hover:text-white bg-transparent font-semibold px-8 py-6 text-base transition-all duration-200 group"
              onClick={onFileReturns}
            >
              <FileText className="mr-2 w-4 h-4" />
              File Returns Now
            </Button>
          </div>

          {/* Trust bar */}
          <div className="mt-14 flex flex-wrap items-center gap-6 sm:gap-10 animate-fade-in-up animate-delay-400">
            {[
              { value: "10+", label: "Years Experience" },
              { value: "5,000+", label: "Happy Clients" },
              { value: "100%", label: "Accuracy Guarantee" },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col">
                <span className="font-display font-bold text-2xl text-gold-400">
                  {value}
                </span>
                <span className="text-xs text-white/50 mt-0.5 tracking-wide">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
