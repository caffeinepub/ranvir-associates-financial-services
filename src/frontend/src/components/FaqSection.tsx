import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is GST registration and who needs it?",
    answer:
      "GST (Goods and Services Tax) registration is mandatory for businesses with aggregate turnover exceeding ₹40 lakh (₹20 lakh for special category states) for goods, and ₹20 lakh for services. Certain categories like inter-state suppliers, e-commerce operators, and importers must register regardless of turnover. Registration gives you a unique GSTIN and allows you to collect and claim input tax credit.",
  },
  {
    question: "What are the due dates for GST returns?",
    answer:
      "Key GST return due dates: GSTR-1 (outward supplies) is due on the 11th of the following month. GSTR-3B (monthly summary) is due on the 20th for large taxpayers. Quarterly taxpayers under QRMP scheme file GSTR-3B by the 22nd or 24th depending on the state. The annual return GSTR-9 is due on December 31st of the following financial year. Missing deadlines attracts late fees and interest.",
  },
  {
    question: "What documents are needed for ITR filing?",
    answer:
      "For Income Tax Return filing you will typically need: PAN card, Aadhaar number, Form 16 (if salaried), bank statements, Form 26AS / AIS (Annual Information Statement), investment proofs for deductions (Section 80C, 80D, etc.), home loan interest certificate, rental income details, capital gains statements from brokers, and business/professional income records if applicable.",
  },
  {
    question: "Can I file returns myself or do I need a CA?",
    answer:
      "Simple salaried returns (ITR-1 / ITR-2) can often be filed directly on the Income Tax e-filing portal. However, if you have business income, multiple income sources, foreign assets, large capital gains, or want to minimize errors and maximize deductions, engaging a professional like a CA or tax consultant is strongly recommended. For GST, the complexity of ITC reconciliation and audit risk makes professional help very worthwhile.",
  },
  {
    question: "What happens if I miss the ITR deadline?",
    answer:
      "If you miss the July 31st ITR deadline (for non-audit cases), you can still file a belated return by December 31st of the same assessment year, with a late fee of ₹1,000 (income below ₹5 lakh) or ₹5,000. Beyond December 31st, you'll need to file an updated return (ITR-U) within 2 years, with additional tax. Penal interest under Section 234A also applies on outstanding tax. It's always better to file on time!",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="relative py-20 md:py-28 bg-secondary/30 overflow-hidden">
      {/* Decorative number */}
      <div className="absolute right-[-1rem] top-8 section-number text-navy-950/[0.04] select-none pointer-events-none hidden lg:block">
        05
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left label */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold-500 mb-3">
              FAQs
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-navy-950 leading-tight mb-5">
              Frequently Asked{" "}
              <span className="relative inline-block">
                Questions
                <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gold-500 rounded-full" />
              </span>
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Have more questions? Reach out via the contact form below — we
              respond within 24 hours.
            </p>

            {/* Decorative vertical line */}
            <div className="mt-10 hidden lg:block w-px h-24 bg-gradient-to-b from-gold-500/40 to-transparent" />
          </div>

          {/* Accordion */}
          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq) => (
                <AccordionItem
                  key={faq.question}
                  value={faq.question}
                  className="bg-card border border-border rounded-xl px-6 shadow-xs data-[state=open]:shadow-card data-[state=open]:border-navy-950/20 transition-shadow duration-200"
                >
                  <AccordionTrigger className="text-left font-semibold text-navy-950 text-sm sm:text-base py-5 hover:no-underline hover:text-navy-800 [&>svg]:text-gold-500 [[&>svg]:flex-shrink-0>svg]:shrink-0">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
