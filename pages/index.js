import { useState } from 'react'
import Head from 'next/head'

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    adSpend: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <>
      <Head>
        <title>Adcraze | Performance-Driven Digital Advertising That Scales Revenue</title>
        <meta name="description" content="Stop wasting ad spend. We only win when you win. Performance-based advertising that scales your revenue—not your costs." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="landing-page">
        {/* Header */}
        <header className="header">
          <div className="container">
            <div className="logo">ADCRAZE</div>
            <nav className="nav">
              <a href="#services">Services</a>
              <a href="#results">Results</a>
              <a href="#process">Process</a>
              <a href="#contact" className="cta-button-small">Get Started</a>
            </nav>
            <button className="mobile-menu-btn">☰</button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="hero">
          <div className="container">
            <div className="hero-content">
              <div className="hero-text">
                <div className="badge">Performance-Based Advertising</div>
                <h1>Stop Burning Cash on Ads That Don't Convert</h1>
                <p className="hero-subtitle">
                  We only win when you win. Performance-driven campaigns that scale your revenue—not your costs.
                  No fluff, no excuses, just measurable growth.
                </p>
                <div className="hero-cta">
                  <a href="#contact" className="cta-button-primary">Book Free Strategy Call</a>
                  <a href="#results" className="cta-button-secondary">See Our Results</a>
                </div>
                <div className="trust-indicators">
                  <div className="trust-item">
                    <div className="trust-number">320%</div>
                    <div className="trust-label">Avg. ROAS</div>
                  </div>
                  <div className="trust-item">
                    <div className="trust-number">$47M+</div>
                    <div className="trust-label">Client Revenue</div>
                  </div>
                  <div className="trust-item">
                    <div className="trust-number">94%</div>
                    <div className="trust-label">Retention Rate</div>
                  </div>
                </div>
              </div>
              <div className="hero-visual">
                <div className="chart-card">
                  <div className="chart-header">Your Growth Trajectory</div>
                  <div className="chart">
                    <div className="bar" style={{height: '30%'}}><span>Month 1</span></div>
                    <div className="bar" style={{height: '55%'}}><span>Month 2</span></div>
                    <div className="bar" style={{height: '70%'}}><span>Month 3</span></div>
                    <div className="bar" style={{height: '90%'}}><span>Month 4</span></div>
                  </div>
                  <div className="chart-footer">Revenue Growth with Adcraze</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem/Agitation Section */}
        <section className="problem-section">
          <div className="container">
            <h2>Sound Familiar?</h2>
            <div className="problem-grid">
              <div className="problem-card">
                <div className="problem-icon">💸</div>
                <h3>Wasted Ad Spend</h3>
                <p>You're pouring money into ads but can't track where it goes or what it returns.</p>
              </div>
              <div className="problem-card">
                <div className="problem-icon">📉</div>
                <h3>Declining Performance</h3>
                <p>Campaigns that worked last quarter are tanking now. Your agency has no answers.</p>
              </div>
              <div className="problem-card">
                <div className="problem-icon">🤷</div>
                <h3>Zero Accountability</h3>
                <p>Monthly reports full of vanity metrics, but your revenue isn't growing.</p>
              </div>
              <div className="problem-card">
                <div className="problem-icon">⏱️</div>
                <h3>Slow to Adapt</h3>
                <p>By the time your team pivots, you've already burned thousands on dead campaigns.</p>
              </div>
            </div>
            <div className="problem-cta">
              <p className="problem-statement">
                <strong>Here's the truth:</strong> Most agencies get paid whether you succeed or not.
                That's why 76% of businesses are unhappy with their digital ad performance.
              </p>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="solution-section">
          <div className="container">
            <div className="solution-content">
              <div className="solution-text">
                <div className="section-label">The Adcraze Difference</div>
                <h2>Performance-Based Advertising That Actually Works</h2>
                <p className="solution-intro">
                  We're not here to impress you with industry jargon. We're here to scale your revenue.
                  Our model is simple: <strong>we eat our own cooking.</strong>
                </p>
                <div className="solution-features">
                  <div className="feature">
                    <div className="feature-icon">✓</div>
                    <div className="feature-content">
                      <h4>Pay for Performance</h4>
                      <p>Our fees are tied to your results. No results? We don't deserve your money.</p>
                    </div>
                  </div>
                  <div className="feature">
                    <div className="feature-icon">✓</div>
                    <div className="feature-content">
                      <h4>Real-Time Transparency</h4>
                      <p>Live dashboards showing exactly where every dollar goes and what it returns.</p>
                    </div>
                  </div>
                  <div className="feature">
                    <div className="feature-icon">✓</div>
                    <div className="feature-content">
                      <h4>Agile Optimization</h4>
                      <p>Daily monitoring and testing. We pivot before you lose money, not after.</p>
                    </div>
                  </div>
                  <div className="feature">
                    <div className="feature-icon">✓</div>
                    <div className="feature-content">
                      <h4>Full-Funnel Strategy</h4>
                      <p>From cold traffic to repeat customers. We optimize every stage for maximum ROI.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="solution-visual">
                <div className="dashboard-mockup">
                  <div className="mockup-header">
                    <div className="mockup-dot"></div>
                    <div className="mockup-dot"></div>
                    <div className="mockup-dot"></div>
                  </div>
                  <div className="mockup-content">
                    <div className="metric-row">
                      <span>ROAS</span>
                      <span className="metric-value positive">4.2x ↑</span>
                    </div>
                    <div className="metric-row">
                      <span>Cost Per Acquisition</span>
                      <span className="metric-value positive">$32 ↓</span>
                    </div>
                    <div className="metric-row">
                      <span>Conversion Rate</span>
                      <span className="metric-value positive">8.7% ↑</span>
                    </div>
                    <div className="metric-row">
                      <span>Revenue This Month</span>
                      <span className="metric-value">$127,430</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="services-section">
          <div className="container">
            <div className="section-header">
              <div className="section-label">What We Do</div>
              <h2>Revenue-Driving Advertising Across Every Platform</h2>
            </div>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-number">01</div>
                <h3>Paid Search (Google & Bing)</h3>
                <p>Capture high-intent buyers actively searching for what you sell. Optimized bidding and ad copy that converts.</p>
              </div>
              <div className="service-card">
                <div className="service-number">02</div>
                <h3>Paid Social (Meta, TikTok, LinkedIn)</h3>
                <p>Reach your ideal customers where they scroll. Creative that stops thumbs and drives clicks.</p>
              </div>
              <div className="service-card">
                <div className="service-number">03</div>
                <h3>E-commerce Performance Ads</h3>
                <p>Shopping campaigns engineered for online stores. Product feed optimization, dynamic retargeting, and checkout flow testing.</p>
              </div>
              <div className="service-card">
                <div className="service-number">04</div>
                <h3>Conversion Rate Optimization</h3>
                <p>Get more from your existing traffic. Landing page testing, UX audits, and funnel optimization.</p>
              </div>
              <div className="service-card">
                <div className="service-number">05</div>
                <h3>Analytics & Attribution</h3>
                <p>Know exactly what's working. Multi-touch attribution modeling and custom analytics setup.</p>
              </div>
              <div className="service-card">
                <div className="service-number">06</div>
                <h3>Retargeting & Customer Retention</h3>
                <p>Turn one-time buyers into repeat customers. Strategic remarketing that maximizes lifetime value.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section id="results" className="results-section">
          <div className="container">
            <div className="section-header">
              <div className="section-label">Proof, Not Promises</div>
              <h2>Real Clients. Real Results.</h2>
            </div>
            <div className="results-grid">
              <div className="result-card">
                <div className="result-company">DTC Fashion Brand</div>
                <div className="result-stat">
                  <span className="result-number">430%</span>
                  <span className="result-label">ROAS in 90 Days</span>
                </div>
                <p className="result-description">
                  Scaled from $12K to $87K monthly revenue by restructuring ad account and implementing aggressive testing framework.
                </p>
              </div>
              <div className="result-card">
                <div className="result-company">SaaS Company</div>
                <div className="result-stat">
                  <span className="result-number">-67%</span>
                  <span className="result-label">Cost Per Demo</span>
                </div>
                <p className="result-description">
                  Reduced acquisition costs from $240 to $78 per qualified demo while doubling lead volume through search + LinkedIn combo.
                </p>
              </div>
              <div className="result-card">
                <div className="result-company">Home Services Company</div>
                <div className="result-stat">
                  <span className="result-number">$2.1M</span>
                  <span className="result-label">Additional Revenue (12 Months)</span>
                </div>
                <p className="result-description">
                  Local service ads + retargeting strategy generated consistent 5x ROAS for emergency services business.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="process-section">
          <div className="container">
            <div className="section-header">
              <div className="section-label">How It Works</div>
              <h2>From Audit to Scale in 30 Days</h2>
            </div>
            <div className="process-timeline">
              <div className="process-step">
                <div className="process-step-number">1</div>
                <div className="process-step-content">
                  <h3>Deep-Dive Audit (Week 1)</h3>
                  <p>We analyze your current ad accounts, conversion data, and customer journey. No fluff—just what's broken and how to fix it.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="process-step-number">2</div>
                <div className="process-step-content">
                  <h3>Strategic Roadmap (Week 2)</h3>
                  <p>Custom growth plan with projected ROI, budget allocation, and testing priorities. You'll know exactly what to expect.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="process-step-number">3</div>
                <div className="process-step-content">
                  <h3>Launch & Optimize (Weeks 3-4)</h3>
                  <p>Campaigns go live with daily monitoring. We test aggressively and kill what doesn't work fast.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="process-step-number">4</div>
                <div className="process-step-content">
                  <h3>Scale & Refine (Ongoing)</h3>
                  <p>Double down on winners, expand to new channels, and continuously improve. Weekly sync calls keep you in the loop.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="testimonials-section">
          <div className="container">
            <div className="section-header">
              <div className="section-label">What Clients Say</div>
              <h2>Don't Take Our Word for It</h2>
            </div>
            <div className="testimonials-grid">
              <div className="testimonial-card">
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-text">
                  "Finally, an agency that treats our ad budget like their own money. ROAS went from 1.8x to 5.2x in three months. The transparency alone is worth it."
                </p>
                <div className="testimonial-author">
                  <strong>Sarah Chen</strong>
                  <span>CMO, Luxe Home Goods</span>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-text">
                  "We were bleeding cash on Facebook ads with our previous agency. Adcraze cut our CPA by 60% and tripled our monthly revenue in 6 months."
                </p>
                <div className="testimonial-author">
                  <strong>Marcus Rodriguez</strong>
                  <span>Founder, FitGear Pro</span>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-text">
                  "The performance-based model forced them to care about our success. Best decision we made was switching. They're partners, not vendors."
                </p>
                <div className="testimonial-author">
                  <strong>Jennifer Thompson</strong>
                  <span>COO, Peak Consulting Group</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <div className="urgency-badge">Limited Spots Available</div>
              <h2>Ready to Stop Wasting Money on Ads?</h2>
              <p className="cta-subtitle">
                We only take on 5 new clients per month to ensure exceptional results. Book your free strategy call today.
              </p>
              <div className="cta-benefits">
                <div className="cta-benefit">✓ Free account audit ($1,500 value)</div>
                <div className="cta-benefit">✓ Custom growth roadmap</div>
                <div className="cta-benefit">✓ No commitment required</div>
              </div>
              <a href="#contact" className="cta-button-primary large">Book Your Free Strategy Call</a>
              <p className="cta-guarantee">30-day money-back guarantee. If we don't improve your ROAS, you don't pay.</p>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="contact-section">
          <div className="container">
            <div className="contact-wrapper">
              <div className="contact-info">
                <h2>Let's Talk Growth</h2>
                <p>Tell us about your business and advertising challenges. We'll show you exactly how we can help.</p>
                <div className="contact-details">
                  <div className="contact-detail">
                    <div className="contact-detail-icon">📧</div>
                    <div>
                      <strong>Email</strong>
                      <p>hello@adcraze.agency</p>
                    </div>
                  </div>
                  <div className="contact-detail">
                    <div className="contact-detail-icon">💬</div>
                    <div>
                      <strong>Response Time</strong>
                      <p>Within 2 hours (business days)</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="contact-form-wrapper">
                {submitted ? (
                  <div className="success-message">
                    <div className="success-icon">✓</div>
                    <h3>Thanks! We'll be in touch soon.</h3>
                    <p>Expect a response within 2 hours during business days.</p>
                  </div>
                ) : (
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                        />
                      </div>
                      <div className="form-group">
                        <label>Work Email *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Company Name *</label>
                        <input
                          type="text"
                          name="company"
                          required
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Your Company Inc."
                        />
                      </div>
                      <div className="form-group">
                        <label>Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Current Monthly Ad Spend *</label>
                      <select
                        name="adSpend"
                        required
                        value={formData.adSpend}
                        onChange={handleChange}
                      >
                        <option value="">Select range...</option>
                        <option value="5k-15k">$5K - $15K</option>
                        <option value="15k-30k">$15K - $30K</option>
                        <option value="30k-50k">$30K - $50K</option>
                        <option value="50k+">$50K+</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>What's Your Biggest Challenge? *</label>
                      <textarea
                        name="message"
                        required
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us what's not working with your current advertising..."
                      ></textarea>
                    </div>
                    <button type="submit" className="submit-button">
                      Get My Free Strategy Call
                    </button>
                    <p className="form-privacy">
                      We respect your privacy. Your information will never be shared.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-brand">
                <div className="logo">ADCRAZE</div>
                <p>Performance-driven advertising that scales revenue.</p>
              </div>
              <div className="footer-links">
                <div className="footer-column">
                  <h4>Services</h4>
                  <a href="#services">Paid Search</a>
                  <a href="#services">Paid Social</a>
                  <a href="#services">E-commerce Ads</a>
                  <a href="#services">CRO</a>
                </div>
                <div className="footer-column">
                  <h4>Company</h4>
                  <a href="#results">Case Studies</a>
                  <a href="#process">Our Process</a>
                  <a href="#contact">Contact</a>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; 2025 Adcraze. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
