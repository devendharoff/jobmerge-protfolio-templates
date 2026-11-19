import React, { useState } from 'react';

const faqs = [
  {
    num: "01",
    question: "What does a project with Areesh cost?",
    answer: "Our fee is usually 8–12% of the construction cost, depending on size and complexity. For private villas, construction in Dubai typically starts from AED 900–1,400 per square foot for a turnkey finish. We give you a clear fee schedule with milestone payments before anything begins."
  },
  {
    num: "02",
    question: "How long does it take from first meeting to handover?",
    answer: "Design and approvals take around 5–6 months for a villa and 8–10 months for larger commercial projects. Construction is typically 12–16 months for residential and 18–24 months for multi-unit buildings. We manage the whole schedule with your contractor."
  },
  {
    num: "03",
    question: "Do you handle Dubai Municipality and Civil Defence approvals?",
    answer: "Yes. We prepare and submit every drawing for Dubai Municipality, Civil Defence, DEWA, RTA and master developers like Emaar, Nakheel and Meraas. You do not need to hire a separate local consultant."
  },
  {
    num: "04",
    question: "Can you work on a plot outside Dubai?",
    answer: "We work across the UAE, mostly in Dubai, Abu Dhabi, Sharjah and Ras Al Khaimah, and have completed selected private houses in Oman and Saudi Arabia. If the site is within three hours of Dubai, we visit every week during construction."
  },
  {
    num: "05",
    question: "Do you also do interiors and landscape?",
    answer: "Yes. Interiors, joinery, lighting and landscape are designed in the studio by the same team that draws the walls. We do not separate architecture from the furniture or the courtyard planting — it is one single environment."
  },
  {
    num: "06",
    question: "Will you help choose and manage the contractor?",
    answer: "We run the tender, compare the offers with you line by line and recommend a contractor who matches your budget and quality expectations. Once work begins, we run weekly site inspections and certify every contractor payment invoice."
  },
  {
    num: "07",
    question: "Can I renovate or extend an existing villa?",
    answer: "Often, yes. We start with a survey of the existing building and check what the structure and developer guidelines allow. Many of our favorite private commissions began as extensions or deep remodels of older homes."
  },
  {
    num: "08",
    question: "What do I need to bring to the first meeting?",
    answer: "Your affection plan (plot plan) if you have it, a rough budget and a list of how you live and what you need. If you don't have all of this yet, a conversation about the site and your vision is more than enough to start."
  }
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased py-24 px-6 md:px-12 lg:px-20 bg-[#F6EEE3]" id="faq">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Header left */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-['Geist_Mono',monospace] text-[13px] tracking-[0.06em] text-[#8C867A] uppercase">
              [08] Questions & Answers
            </span>
            <h2 className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[48px] md:text-[64px] font-bold tracking-[-0.03em] leading-[1.05]">
              Questions we hear before every project.
            </h2>
            <p className="text-[17px] text-[#5C564C] leading-[1.6]">
              Have a question about working with our Dubai practice? Here are candid answers about timelines, authority approvals, and fees.
            </p>
            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 text-[15px] font-medium tracking-tight text-[#1A1916] border-b border-[#1A1916] pb-1 hover:opacity-70 transition-opacity"
              >
                Schedule an initial site consultation →
              </a>
            </div>
          </div>

          {/* Accordion list right */}
          <div className="lg:col-span-7 flex flex-col border-t border-[#1A1916]/15">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="border-b border-[#1A1916]/15 transition-colors">
                  <button
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between py-6 md:py-8 text-left cursor-pointer focus:outline-none"
                    type="button"
                    onClick={() => toggle(idx)}
                  >
                    <div className="flex items-baseline gap-6 pr-6">
                      <span className="font-['Geist_Mono',monospace] text-[13px] text-[#8C867A]">
                        {faq.num}
                      </span>
                      <h3 className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[20px] md:text-[23px] font-bold text-[#1A1916] group-hover:text-[#5C564C] transition-colors leading-[1.2]">
                        {faq.question}
                      </h3>
                    </div>
                    <span
                      className={`flex shrink-0 items-center justify-center rounded-full border border-[#1A1916]/20 transition-all duration-300 h-9 w-9 text-[18px] ${
                        isOpen ? 'rotate-45 bg-[#1A1916] text-[#F6EEE3] border-[#1A1916]' : 'text-[#1A1916]'
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'max-h-[300px] opacity-100 pb-7' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-[16px] md:text-[17px] text-[#5C564C] leading-[1.65] pl-[38px] md:pl-[42px] pr-6">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQSection;
