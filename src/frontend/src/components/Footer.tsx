import { Heart, Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "GST Registration",
  "GST Return Filing",
  "GST Audit",
  "ITR Filing",
  "Tax Planning",
  "TDS / TCS Filing",
];

export function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-navy-950 border-t border-white/[0.06]">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gold-500 rounded flex items-center justify-center font-display font-bold text-navy-950 text-sm">
                R
              </div>
              <span className="font-display font-bold text-xl text-white">
                Ranvir <span className="text-gold-500">Associates</span>
              </span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed mb-6">
              Simplifying GST &amp; Income Tax for businesses and individuals
              across India since 2014.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-white/50">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={1.5} />
                <span>+91 99144 39613</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/50">
                <Mail className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={1.5} />
                <span>karanvasir@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/50">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={1.5} />
                <span>Onkar Nagar, Phagwara 144401</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4 tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm text-white/50 hover:text-gold-400 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4 tracking-wide">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => handleNavClick("#services")}
                    className="text-sm text-white/50 hover:text-gold-400 transition-colors duration-200 text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4 tracking-wide">
              Office Hours
            </h4>
            <div className="space-y-2.5 text-sm text-white/50">
              <div>
                <p className="text-white/80 font-medium">Mon – Fri</p>
                <p>9:00 AM – 6:00 PM</p>
              </div>
              <div>
                <p className="text-white/80 font-medium">Saturday</p>
                <p>10:00 AM – 2:00 PM</p>
              </div>
              <div>
                <p className="text-white/80 font-medium">Sunday</p>
                <p className="text-white/30">Closed</p>
              </div>
            </div>

            {/* CTA */}
            <button
              type="button"
              onClick={() => handleNavClick("#contact")}
              className="mt-6 inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm px-5 py-2.5 rounded-lg transition-all duration-200 hover:shadow-gold"
            >
              Get Consultation
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            © 2026 Ranvir Associates &amp; Financial Services. All rights reserved.
          </p>
          <p className="text-xs text-white/30 flex items-center gap-1">
            Built with{" "}
            <Heart className="w-3 h-3 text-gold-500 fill-gold-500" />{" "}
            using{" "}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-500/70 hover:text-gold-400 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
