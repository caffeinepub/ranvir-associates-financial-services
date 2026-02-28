import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-navy-950 shadow-[0_2px_24px_oklch(0.15_0.04_265/0.5)]"
          : "bg-navy-950/95 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center gap-2 group"
            onClick={() => handleNavClick("#home")}
          >
            <div className="w-8 h-8 bg-gold-500 rounded flex items-center justify-center font-display font-bold text-navy-950 text-sm">
              R
            </div>
            <span className="font-display font-bold text-xl text-white tracking-tight">
              Ranvir <span className="text-gold-500">Associates</span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="px-4 py-2 text-sm font-medium text-white/80 hover:text-gold-400 transition-colors duration-200 rounded-md hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <Button
              className="hidden md:flex bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm shadow-gold transition-all duration-200 hover:shadow-[0_4px_20px_oklch(0.84_0.15_82/0.5)]"
              onClick={() => handleNavClick("#contact")}
            >
              Get Consultation
            </Button>
            <button
              type="button"
              className="md:hidden p-2 text-white/80 hover:text-white transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/10 py-4 pb-5 animate-fade-in-up">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className="px-4 py-3 text-sm font-medium text-white/80 hover:text-gold-400 hover:bg-white/5 rounded-md transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <Button
                className="mt-3 mx-4 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold"
                onClick={() => handleNavClick("#contact")}
              >
                Get Consultation
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
