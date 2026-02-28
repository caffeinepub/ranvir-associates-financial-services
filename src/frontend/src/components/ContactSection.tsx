import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Send, Loader2, Phone, Mail, MapPin } from "lucide-react";
import { useSubmitInquiry } from "@/hooks/useQueries";

const contactDetails = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 99144 39613",
  },
  {
    icon: Mail,
    label: "Email",
    value: "karanvasir@gmail.com",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "Onkar Nagar, Phagwara 144401",
  },
];

export function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { mutateAsync: submitInquiry, isPending } = useSubmitInquiry();

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await submitInquiry(form);
      toast.success("Message sent! We'll be in touch within 24 hours.", {
        description: "Thank you for reaching out to Ranvir Associates & Financial Services.",
      });
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.", {
        description: "Check your connection and retry.",
      });
    }
  };

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-navy-950 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 dot-grid" />

      {/* Decorative number */}
      <div className="absolute left-[-1rem] top-8 section-number text-white/[0.04] select-none pointer-events-none hidden lg:block">
        06
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold-400 mb-3">
              Reach Out
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Let's Talk{" "}
              <span className="text-gold-400 italic">Taxes</span>
            </h2>
            <p className="text-base text-white/60 leading-relaxed mb-10">
              Have a question about GST registration, ITR filing, or tax planning?
              Fill out the form and we'll get back to you within 24 hours.
            </p>

            <div className="space-y-6">
              {contactDetails.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-gold-400" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 mb-0.5">{label}</p>
                    <p className="text-sm font-medium text-white">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Office hours */}
            <div className="mt-10 p-5 glass-card rounded-xl">
              <p className="text-xs font-semibold tracking-wide uppercase text-gold-400 mb-3">
                Office Hours
              </p>
              <div className="space-y-1.5 text-sm text-white/70">
                <div className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span className="text-white">9:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-white">10:00 AM – 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-white/40">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-8 shadow-[0_24px_80px_oklch(0.15_0.04_265/0.4)]">
              <h3 className="font-display font-bold text-2xl text-navy-950 mb-6">
                Send a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-sm font-medium text-navy-950">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Rahul Sharma"
                      className={`border-border focus-visible:ring-gold-500 ${errors.name ? "border-destructive" : ""}`}
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive">{errors.name}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <Label htmlFor="phone" className="text-sm font-medium text-navy-950">
                      Phone Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className={`border-border focus-visible:ring-gold-500 ${errors.phone ? "border-destructive" : ""}`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-destructive">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-sm font-medium text-navy-950">
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="rahul@example.com"
                    className={`border-border focus-visible:ring-gold-500 ${errors.email ? "border-destructive" : ""}`}
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive">{errors.email}</p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <Label htmlFor="message" className="text-sm font-medium text-navy-950">
                    Message <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your tax requirements..."
                    rows={4}
                    className={`border-border focus-visible:ring-gold-500 resize-none ${errors.message ? "border-destructive" : ""}`}
                  />
                  {errors.message && (
                    <p className="text-xs text-destructive">{errors.message}</p>
                  )}
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-navy-950 hover:bg-navy-800 text-white font-semibold py-5 text-sm shadow-card transition-all duration-200 hover:shadow-[0_8px_32px_oklch(0.15_0.04_265/0.3)] group"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
