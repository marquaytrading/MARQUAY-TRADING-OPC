import Image from "next/image";

const viberLink = "viber://chat?number=%2B639761275903";

const offerings = [
  {
    number: "01",
    title: "Cakes",
    description: "Animal-themed cakes, personal designs, and custom cakes made to your request.",
    tone: "cake",
  },
  {
    number: "02",
    title: "Food",
    description: "Animal-themed and regular food options.",
    tone: "food",
  },
  {
    number: "03",
    title: "Desserts & beverages",
    description: "Desserts and beverages from MARCAKE TRADING OPC.",
    tone: "sweet",
  },
  {
    number: "04",
    title: "Food packs & catering",
    description: "Food packs and catering services. Message us to inquire or place an order.",
    tone: "gathering",
  },
];

function ViberButton({ className = "" }: { className?: string }) {
  return (
    <a className={`viber-button ${className}`} href={viberLink}>
      <span>Message us on Viber</span>
      <span className="button-arrow" aria-hidden="true">↗</span>
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="MARCAKE TRADING OPC home">
          <span className="brand-mark">
            <Image src="/marca-logo.jpg" alt="" width={48} height={58} priority />
          </span>
          <span className="brand-name">MARCAKE <span>TRADING OPC</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#offerings">Our offerings</a>
          <a href="#contact">Contact</a>
        </nav>
        <ViberButton className="header-cta" />
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Based in Taguig · Serving Luzon</p>
          <h1>Made to make<br /><em>you smile.</em></h1>
          <p className="hero-description">
            Animal-themed cakes, custom designs, and more from MARCAKE TRADING OPC.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#offerings">Browse our offerings <span aria-hidden="true">↓</span></a>
            <a className="text-link" href={viberLink}>Ask or order on Viber <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-note"><span className="note-rule" /> Cakes · Food · Desserts · Beverages</div>
        </div>
        <div className="hero-art" aria-label="MARCAKE Siamese cat logo">
          <div className="art-halo" />
          <div className="logo-frame"><Image src="/marca-logo.jpg" alt="MARCAKE brown and orange Siamese cat logo" width={360} height={480} priority /></div>
          <span className="art-caption">A little MARCAKE character</span>
          <span className="art-spark spark-one" aria-hidden="true">✳</span>
          <span className="art-spark spark-two" aria-hidden="true">✳</span>
        </div>
        <div className="hero-bottom-line" aria-hidden="true"><span>01</span><span className="line" /><span>Scroll to explore</span></div>
      </section>

      <section className="offerings section-wrap" id="offerings">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A little something for everyone</p>
            <h2>Explore our <em>offerings.</em></h2>
          </div>
          <p className="section-intro">Browse what we offer, then message us on Viber with your questions or order.</p>
        </div>
        <div className="offering-grid">
          {offerings.map((item) => (
            <article className={`offering-card ${item.tone}`} key={item.number}>
              <div className="card-topline"><span>{item.number}</span><span className="card-symbol" aria-hidden="true">✳</span></div>
              <div className="card-illustration" aria-hidden="true"><span className="illustration-ring" /><span className="illustration-core" /></div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a href={viberLink} className="card-link">Inquire on Viber <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
        <p className="catalog-note">For product details, availability, and orders, please message us directly.</p>
      </section>

      <section className="custom-section">
        <div className="custom-inner">
          <div className="custom-stamp" aria-hidden="true"><span>made<br />your way</span><span className="stamp-star">✳</span></div>
          <div className="custom-copy">
            <p className="eyebrow">Have an idea in mind?</p>
            <h2>Your design.<br /><em>Your MARCAKE.</em></h2>
            <p>Tell us about the cake you have in mind. For custom cakes, food packs, or catering inquiries, start a conversation with us on Viber.</p>
            <ViberButton />
          </div>
          <div className="custom-ornament" aria-hidden="true"><span>✳</span><span>✳</span><span>✳</span></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <div>
            <p className="eyebrow">Questions or ready to order?</p>
            <h2>Let’s talk<br /><em>on Viber.</em></h2>
          </div>
          <div className="contact-action">
            <p>Message MARCAKE TRADING OPC to inquire about products, custom cakes, food packs, and catering.</p>
            <ViberButton />
            <a className="phone-number" href={viberLink}>+639761275903</a>
          </div>
        </div>
        <div className="contact-decoration" aria-hidden="true">M</div>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#top">MARCAKE <span>TRADING OPC</span></a>
        <p>Based in Taguig, Philippines · Selling anywhere in Luzon</p>
        <a href={viberLink}>Viber ↗</a>
        <span className="copyright">© MARCAKE TRADING OPC</span>
      </footer>
      <div className="mobile-viber"><ViberButton /></div>
    </main>
  );
}
