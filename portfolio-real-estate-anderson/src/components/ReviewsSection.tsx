import React, { useState } from 'react';

const testimonials = [
  {
    name: 'Michael Carter',
    role: 'Homeowner & Private Investor',
    quote: 'Anderson made the home buying process incredibly smooth. His market knowledge, patience, and genuine care set him apart.',
    avatar: '/images/prop_02.png',
  },
  {
    name: 'Sophia Martinez',
    role: 'Luxury Property Seller',
    quote: 'From initial staging to the record-breaking final escrow closing, Anderson orchestrated the sale of our home with unmatched precision.',
    avatar: '/images/prop_01.png',
  },
  {
    name: 'David & Elena Vance',
    role: 'Architectural Estate Buyers',
    quote: 'Finding an architecturally significant off-market estate in San Francisco seemed impossible until we partnered with Anderson. Truly exceptional.',
    avatar: '/images/prop_02.png',
  },
  {
    name: 'Marcus Sterling',
    role: 'Portfolio Investor',
    quote: 'Working with Anderson on our multi-property luxury portfolio acquisitions delivered exceptional yield and flawless execution at every stage.',
    avatar: '/images/prop_01.png',
  }
];

export const ReviewsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <>
      <section className="rev rev-d is-in" id="reviews">
        <div className="rev-wrap">
          <div className="rev-title-wrap is-in">
            <h2 className="rev-title">
              <span className="rev-w"><span className="rev-c" style={{ "--c": "0" } as any}>t</span><span className="rev-c" style={{ "--c": "1" } as any}>e</span><span className="rev-c" style={{ "--c": "2" } as any}>s</span><span className="rev-c" style={{ "--c": "3" } as any}>t</span><span className="rev-c" style={{ "--c": "4" } as any}>i</span><span className="rev-c" style={{ "--c": "5" } as any}>m</span><span className="rev-c" style={{ "--c": "6" } as any}>o</span><span className="rev-c" style={{ "--c": "7" } as any}>n</span><span className="rev-c" style={{ "--c": "8" } as any}>i</span><span className="rev-c" style={{ "--c": "9" } as any}>a</span><span className="rev-c" style={{ "--c": "10" } as any}>l</span><span className="rev-c" style={{ "--c": "11" } as any}>s</span></span>
            </h2>
          </div>
          <div className="rev-intro is-in">
            <div className="rev-intro-l">
              <p className="rev-heading">What my clients say about working with me</p>
              <p className="rev-sub">
                Real stories from buyers, sellers, and investors who trusted me to achieve their real estate goals.
              </p>
            </div>
            <div className="rev-rating">
              <p className="rev-rating-num">4.9 / 5.0</p>
              <p className="rev-rating-text">From happy homeowners to smart investors, here's what they say.</p>
            </div>
          </div>
          <div className="rev-body">
            <div className="rev-rule rev-rule-top" role="separator">
              <span aria-hidden="true" className="rev-rule"></span>
            </div>
            <div className="rev-main is-in">
              <div className="rev-photo">
                <div className="rev-photo-new">
                  <span className="rev-strip from-top" style={{ "--i": "0" } as any}>
                    <img alt={current.name} src={current.avatar} style={{ "--k": "0" } as any} />
                  </span>
                  <span className="rev-strip from-bottom" style={{ "--i": "1" } as any}>
                    <img alt="" src={current.avatar} style={{ "--k": "1" } as any} />
                  </span>
                  <span className="rev-strip from-top" style={{ "--i": "2" } as any}>
                    <img alt="" src={current.avatar} style={{ "--k": "2" } as any} />
                  </span>
                  <span className="rev-strip from-bottom" style={{ "--i": "3" } as any}>
                    <img alt="" src={current.avatar} style={{ "--k": "3" } as any} />
                  </span>
                </div>
              </div>
              <div className="rev-quote-col">
                <blockquote aria-label={current.quote} className="rev-quote">
                  <span aria-hidden="true" className="rev-qmark is-open">“</span>
                  <span className="text-xl md:text-3xl font-medium leading-relaxed tracking-tight text-[#121212]">
                    {current.quote}
                  </span>
                  <span aria-hidden="true" className="rev-qmark is-close">”</span>
                </blockquote>
                <div className="rev-rule rev-rule-q" role="separator">
                  <span aria-hidden="true" className="rev-rule"></span>
                </div>
                <div className="rev-foot">
                  <div className="rev-who">
                    <p className="rev-name">{current.name}</p>
                    <p className="rev-role">{current.role}</p>
                  </div>
                  <nav aria-label="Review navigation" className="rev-nav">
                    <button
                      aria-label="Previous review"
                      className="rev-btn is-prev hover:opacity-80 transition-opacity"
                      type="button"
                      onClick={prevReview}
                    >
                      <svg fill="none" height="1em" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="1em">
                        <polyline points="15 18 9 12 15 6"></polyline>
                      </svg>
                    </button>
                    <button
                      aria-label="Next review"
                      className="rev-btn is-next hover:opacity-80 transition-opacity"
                      type="button"
                      onClick={nextReview}
                    >
                      <svg fill="none" height="1em" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="1em">
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </button>
                  </nav>
                </div>
              </div>
            </div>
            <div className="rev-rule" role="separator">
              <span aria-hidden="true" className="rev-rule"></span>
            </div>
          </div>
          <div className="rev-trust is-in">
            <div className="rev-trust-l">
              <p className="rev-trust-title">
                <span aria-hidden="true" className="rev-dot"></span>
                Trusted By Industry Leaders
              </p>
              <p className="rev-trust-text">
                Proud to have represented buyers and sellers backed by top firms, institutions, and creative studios.
              </p>
            </div>
            <div aria-label="Client logos" className="rev-logos">
              <div className="rev-logo-row">
                <div className="rev-slot">
                  <div className="rev-slot-in">
                    <span className="rev-logo-ic">⬡</span>
                    <span className="rev-logo-t rev-logo is-bold">ARCHSTONE</span>
                  </div>
                </div>
                <div className="rev-slot">
                  <div className="rev-slot-in">
                    <span className="rev-logo-ic">◈</span>
                    <span className="rev-logo-t rev-logo is-condensed">MERIDIAN</span>
                  </div>
                </div>
                <div className="rev-slot">
                  <div className="rev-slot-in">
                    <span className="rev-logo-ic">▲</span>
                    <span className="rev-logo-t rev-logo is-spaced">VANGUARD</span>
                  </div>
                </div>
                <div className="rev-slot">
                  <div className="rev-slot-in">
                    <span className="rev-logo-ic">◎</span>
                    <span className="rev-logo-t rev-logo is-light">PACIFIC</span>
                  </div>
                </div>
              </div>
              <div className="rev-logo-row">
                <div className="rev-slot">
                  <div className="rev-slot-in">
                    <span className="rev-logo-ic">◆</span>
                    <span className="rev-logo-t rev-logo is-bold">BEACON</span>
                  </div>
                </div>
                <div className="rev-slot">
                  <div className="rev-slot-in">
                    <span className="rev-logo-ic">✦</span>
                    <span className="rev-logo-t rev-logo is-condensed">STERLING</span>
                  </div>
                </div>
                <div className="rev-slot">
                  <div className="rev-slot-in">
                    <span className="rev-logo-ic">❖</span>
                    <span className="rev-logo-t rev-logo is-spaced">HERITAGE</span>
                  </div>
                </div>
                <div className="rev-slot">
                  <div className="rev-slot-in">
                    <span className="rev-logo-ic">◇</span>
                    <span className="rev-logo-t rev-logo is-light">SUMMIT</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ReviewsSection;
