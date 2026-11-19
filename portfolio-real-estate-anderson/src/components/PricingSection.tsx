import React, { useState } from 'react';

export const PricingSection: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'project'>('monthly');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('anderson@email.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isMonthly = billingCycle === 'monthly';

  return (
    <>
      <section className="prz prz-d is-in" id="pricing">
        <div className="prz-stage">
          <div className="prz-top is-in">
            <h2 className="prz-heading">
              <span className="prz-word" style={{ "--i": "0" } as any}>p</span>
              <span className="prz-word" style={{ "--i": "1" } as any}>r</span>
              <span className="prz-word" style={{ "--i": "2" } as any}>i</span>
              <span className="prz-word" style={{ "--i": "3" } as any}>c</span>
              <span className="prz-word" style={{ "--i": "4" } as any}>i</span>
              <span className="prz-word" style={{ "--i": "5" } as any}>n</span>
              <span className="prz-word" style={{ "--i": "6" } as any}>g</span>
            </h2>
          </div>
          <div className="prz-meta is-in">
            <div className="prz-meta-left">
              <p className="prz-hl">Simple, Transparent Pricing</p>
              <p className="prz-intro">
                No hidden fees and no surprises. You always know what you pay and what you get, from the first call to the final key.
              </p>
            </div>
            <div aria-label="Billing frequency" className="prz-toggle" role="tablist">
              <button
                aria-selected={isMonthly}
                className={`prz-tab ${isMonthly ? 'is-on' : ''}`}
                role="tab"
                type="button"
                onClick={() => setBillingCycle('monthly')}
              >
                Monthly
              </button>
              <button
                aria-selected={!isMonthly}
                className={`prz-tab ${!isMonthly ? 'is-on' : ''}`}
                role="tab"
                type="button"
                onClick={() => setBillingCycle('project')}
              >
                Project based
              </button>
            </div>
          </div>
          <div className="prz-track">
            <div className="prz-row is-in">
              {/* Card 1: Retainer / Project Advisory */}
              <div className="prz-card prz-plan is-in" style={{ "--c-bg": "#121212", "--c-fg": "#F7F6F3", "--c-muted": "rgba(247, 246, 243, 0.62)", "--c-hair": "rgba(247, 246, 243, 0.16)", "--c-strip": "rgba(247, 246, 243, 0.08)", "--c-tab": "#1e1e1e" } as any}>
                <div className="prz-card-in">
                  <div className="prz-plan-top">
                    <span className="prz-spots">
                      <span aria-hidden="true" className="prz-live"></span>
                      {isMonthly ? '2 spots available this month' : 'Limited project slots open'}
                    </span>
                    <h3 className="prz-card-title">Personalized real estate support</h3>
                    <p className="prz-card-text">
                      {isMonthly
                        ? 'Ongoing advisory, off-market deal access, and priority negotiation services tailored for high-net-worth buyers and investors.'
                        : 'Full transaction oversight from initial valuation and market staging to closing escrow and bespoke handover.'}
                    </p>
                  </div>
                  <div className="prz-strip">
                    <p aria-live="polite" className="prz-price">
                      <span className="prz-cur">$</span>
                      <span className="prz-digits">
                        {isMonthly ? (
                          <>
                            <span className="prz-digit from-top" style={{ "--i": "0" } as any}>1</span>
                            <span className="prz-digit from-bottom" style={{ "--i": "1" } as any}>2</span>
                            <span className="prz-digit from-top" style={{ "--i": "2" } as any}>0</span>
                            <span className="prz-digit from-bottom" style={{ "--i": "3" } as any}>0</span>
                          </>
                        ) : (
                          <>
                            <span className="prz-digit from-top" style={{ "--i": "0" } as any}>3</span>
                            <span className="prz-digit from-bottom" style={{ "--i": "1" } as any}>5</span>
                            <span className="prz-digit from-top" style={{ "--i": "2" } as any}>0</span>
                            <span className="prz-digit from-bottom" style={{ "--i": "3" } as any}>0</span>
                          </>
                        )}
                      </span>
                      <span className="prz-unit">{isMonthly ? '/ month' : '/ project'}</span>
                    </p>
                    <a className="prz-btn is-fill" href="#contact">
                      <span className="prz-btn-label">
                        <span className="prz-btn-a">Start your plan</span>
                        <span aria-hidden="true" className="prz-btn-b">Start your plan</span>
                      </span>
                      <span aria-hidden="true" className="prz-btn-box">
                        <span className="prz-btn-arr prz-btn-arr-a">↗</span>
                        <span className="prz-btn-arr prz-btn-arr-b">↗</span>
                      </span>
                    </a>
                  </div>
                  <div className="prz-items">
                    <p className="prz-inc">What's included</p>
                    <ul>
                      <li>
                        <span aria-hidden="true" className="prz-check">
                          <svg fill="none" height="1em" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" width="1em">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </span>
                        {isMonthly ? 'Dedicated 1-on-1 advisor availability' : 'Full end-to-end transaction representation'}
                      </li>
                      <li>
                        <span aria-hidden="true" className="prz-check">
                          <svg fill="none" height="1em" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" width="1em">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </span>
                        Exclusive off-market luxury property inventory
                      </li>
                      <li>
                        <span aria-hidden="true" className="prz-check">
                          <svg fill="none" height="1em" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" width="1em">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </span>
                        Comparative market analyses & yield modeling
                      </li>
                      <li>
                        <span aria-hidden="true" className="prz-check">
                          <svg fill="none" height="1em" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" width="1em">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </span>
                        Direct legal, escrow & architectural advisory coordination
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Card 2: Discovery Call Card */}
              <div className="prz-card prz-call is-in" style={{ "--c-bg": "#F7F6F3", "--c-fg": "#121212", "--c-muted": "rgba(18, 18, 18, 0.62)", "--c-hair": "#D9D7D2", "--c-strip": "rgba(18, 18, 18, 0.05)", "--c-tab": "#E4E1DB" } as any}>
                <div className="prz-card-in">
                  <div className="prz-call-top">
                    <div className="prz-avatar">
                      <img alt="Anderson" src="/images/prop_01.png" />
                    </div>
                    <h3 className="prz-card-title prz-call-title">Schedule a discovery call</h3>
                    <p className="prz-card-text">
                      Learn more about how Anderson can help with your property portfolio and whether our services match your goals.
                    </p>
                    <div className="prz-call-cta">
                      <a className="prz-btn is-line" href="#contact">
                        <span className="prz-btn-label">
                          <span className="prz-btn-a">Book a 15-min call</span>
                          <span aria-hidden="true" className="prz-btn-b">Book a 15-min call</span>
                        </span>
                        <span aria-hidden="true" className="prz-btn-box">
                          <span className="prz-btn-arr prz-btn-arr-a">↗</span>
                          <span className="prz-btn-arr prz-btn-arr-b">↗</span>
                        </span>
                      </a>
                    </div>
                  </div>
                  <div className="prz-rule" role="separator"></div>
                  <div className="prz-mail">
                    <div className="prz-mail-ic">
                      <svg fill="none" height="1.2em" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" width="1.2em">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                      </svg>
                    </div>
                    <div className="prz-mail-txt">
                      <span className="prz-mail-label">Prefer email?</span>
                      <span className="prz-mail-addr">anderson@email.com</span>
                    </div>
                    <button
                      aria-label="Copy email"
                      className="prz-copy"
                      type="button"
                      onClick={handleCopyEmail}
                    >
                      <svg aria-hidden="true" fill="none" height="1em" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="1em">
                        <rect height="13" rx="2" ry="2" width="13" x="9" y="9"></rect>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                      </svg>
                      <span className="prz-copy-tip">{copied ? 'Copied!' : 'Copy'}</span>
                    </button>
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

export default PricingSection;
