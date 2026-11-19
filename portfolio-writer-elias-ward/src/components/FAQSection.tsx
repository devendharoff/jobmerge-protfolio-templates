import React, { useState } from 'react';

const faqs = [
  {
    num: "01",
    question: "How do you start a new writing project?",
    answer: "Every project begins with a free 45-minute call. I listen, ask a lot of questions and follow up within two days with a written brief, timeline and fixed quote. Work starts once we both sign off on the brief."
  },
  {
    num: "02",
    question: "Can you really write in my voice?",
    answer: "Yes — it is most of what ghostwriting is. I record our conversations, study how you speak and write, and send short samples early so you can tell me what sounds like you and what does not."
  },
  {
    num: "03",
    question: "How long does a book project take?",
    answer: "A memoir or non-fiction book usually takes six to nine months from first interview to final manuscript. Essays take two to four weeks, and most brand and website projects land in three to six weeks."
  },
  {
    num: "04",
    question: "Do you work with first-time authors and small brands?",
    answer: "Absolutely. Some of my favourite projects have been debut books and two-person companies. I keep a few spots each year for smaller budgets and offer coaching packages for writers on their own."
  },
  {
    num: "05",
    question: "What are your rates and payment terms?",
    answer: "Every project gets a fixed quote, never an open-ended hourly bill. I ask for 40% to begin, 30% at the midpoint and 30% on delivery. Starting prices for each service are listed above."
  },
  {
    num: "06",
    question: "Who owns the rights to the final work?",
    answer: "You do. For ghostwriting and brand work, all rights transfer to you on final payment and my name stays off the cover unless you want it there. Essays follow each publication’s standard terms."
  }
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="relative font-['Inter_Tight',sans-serif] antialiased bg-[#F3EEE5] text-[#0F0E0C]" id="faq">
      <div className="relative w-full overflow-hidden min-h-[960px] py-24 px-5 md:px-10 lg:px-16 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & Image */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <p aria-label="(08) FAQs" className="font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/70">
              <span aria-hidden="true" className="text-[#E5383B]">●</span>
              <span>&nbsp;&nbsp;(08) FAQs</span>
            </p>

            <h2 className="font-['Anton',sans-serif] text-[64px] md:text-[88px] lg:text-[100px] uppercase leading-[0.95]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="block">Questions,</span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="block">answered</span>
              </span>
            </h2>

            <div className="group h-[380px] md:h-[480px] w-full max-w-[440px] overflow-hidden rounded-[4px]">
              <img
                alt="Elias Ward writing in a notebook"
                className="h-full w-full object-cover object-[45%_50%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                loading="lazy"
                src="/images/elias_img_28.jpg"
              />
            </div>

            <p className="text-[16px] min-[1200px]:text-[19px] text-[#0F0E0C]/65">
              Still curious?{' '}
              <a className="font-medium text-[#0F0E0C] underline decoration-[#E5383B] underline-offset-4" href="#contact">
                Send me a note
              </a>.
            </p>
          </div>

          {/* Right Column: Accordion List */}
          <div className="lg:col-span-7 flex flex-col pt-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="border-t border-[#0F0E0C]/15 transition-colors">
                  <button
                    aria-expanded={isOpen}
                    className="group flex w-full items-center gap-6 text-left py-7 md:py-8 cursor-pointer"
                    type="button"
                    onClick={() => toggle(idx)}
                  >
                    <span className="font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] text-[#0F0E0C]/45">
                      {faq.num}
                    </span>
                    <span className="flex-1 font-['Anton',sans-serif] uppercase tracking-[0.01em] transition-colors group-hover:text-[#E5383B] text-[24px] md:text-[30px] leading-[1.05]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex shrink-0 items-center justify-center rounded-full border transition-all duration-500 h-10 w-10 md:h-12 md:w-12 ${
                        isOpen
                          ? 'rotate-45 border-[#E5383B] bg-[#E5383B] text-[#FFF8F0]'
                          : 'border-[#0F0E0C]/20 text-[#0F0E0C]'
                      }`}
                    >
                      <svg aria-hidden="true" height="14" viewBox="0 0 14 14" width="14">
                        <path d="M7 1v12M1 7h12" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6"></path>
                      </svg>
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'max-h-[250px] opacity-100 pb-7 md:pb-8' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="text-[#0F0E0C]/70 pl-8 md:pl-[52px] pr-8 md:pr-20 text-[16px] md:text-[17px] leading-[1.6]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="border-t border-[#0F0E0C]/15"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQSection;
