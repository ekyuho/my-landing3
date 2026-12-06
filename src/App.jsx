import content from './content';
import './App.css';

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="button-arrow">
      <path d="M4 10h11M10 5l5 5-5 5" />
    </svg>
  );
}

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>;
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label={content.accessibility.brandLink}>
          <BrandMark />
          <span>{content.brand.name}</span>
        </a>
        <nav className="main-nav" aria-label={content.navigation.label}>
          {content.navigation.links.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <a className="header-cta" href={content.hero.buttonHref}>{content.navigation.action}<ArrowIcon /></a>
      </header>

      <main>
        <section className="hero section-shell" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" />{content.hero.eyebrow}</p>
            <h1 id="hero-title">{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <a className="button button--primary" href={content.hero.buttonHref}>
              {content.hero.button}<ArrowIcon />
            </a>
            <p className="hero-note">{content.hero.note}</p>
          </div>
          <div className="hero-art" role="img" aria-label={content.accessibility.decorative}>
            <div className="art-orbit art-orbit--outer" />
            <div className="art-orbit art-orbit--inner" />
            <div className="art-sun" />
            <div className="art-home">
              <div className="home-roof" />
              <div className="home-body">
                <div className="home-window home-window--left" />
                <div className="home-door" />
                <div className="home-window home-window--right" />
              </div>
              <div className="home-base" />
            </div>
            <div className="heat-wave heat-wave--one" />
            <div className="heat-wave heat-wave--two" />
            <div className="heat-wave heat-wave--three" />
            <div className="art-label art-label--top"><span />{content.brand.tagline}</div>
            <div className="art-label art-label--bottom">{content.concerns.cards[1].title} {content.concerns.cards[1].description}</div>
          </div>
        </section>

        <section className="concerns section-pad" id={content.concerns.id} aria-labelledby="concerns-title">
          <div className="section-shell">
            <SectionHeading eyebrow={content.concerns.eyebrow} title={content.concerns.title} description={content.concerns.description} />
            <div className="concern-grid">
              {content.concerns.cards.map((card) => (
                <article className="concern-card" key={card.number}>
                  <span className="card-number">{card.number}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="card-spark" aria-hidden="true">✳</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="service section-pad" id={content.service.id} aria-labelledby="service-title">
          <div className="section-shell service-layout">
            <div className="service-copy">
              <SectionHeading eyebrow={content.service.eyebrow} title={content.service.title} description={content.service.description} />
              <p className="service-note"><span className="note-mark" aria-hidden="true">✓</span>{content.service.note}</p>
            </div>
            <div className="service-points">
              {content.service.points.map((point) => (
                <article className="service-point" key={point.number}>
                  <span className="point-number">{point.number}</span>
                  <div><h3>{point.title}</h3><p>{point.description}</p></div>
                  <span className="point-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
              <div className="service-visual" aria-hidden="true">
                <div className="visual-line visual-line--one" />
                <div className="visual-line visual-line--two" />
                <div className="visual-line visual-line--three" />
                <div className="visual-dot visual-dot--one" />
                <div className="visual-dot visual-dot--two" />
                <div className="visual-dot visual-dot--three" />
                <span className="visual-caption">{content.service.points[0].title}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="process section-pad" id={content.process.id} aria-labelledby="process-title">
          <div className="section-shell">
            <SectionHeading eyebrow={content.process.eyebrow} title={content.process.title} description={content.process.description} />
            <div className="process-grid">
              {content.process.steps.map((step, index) => (
                <article className="process-card" key={step.number}>
                  <div className="process-card-top"><span>{step.number}</span>{index < content.process.steps.length - 1 && <i aria-hidden="true" />}</div>
                  <div className="process-icon" aria-hidden="true">{index === 0 ? '⌁' : index === 1 ? '⌕' : '↗'}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="closing section-pad" id={content.closing.id} aria-labelledby="closing-title">
          <div className="closing-inner section-shell">
            <div className="closing-orb closing-orb--one" aria-hidden="true" />
            <div className="closing-orb closing-orb--two" aria-hidden="true" />
            <p className="eyebrow">{content.closing.eyebrow}</p>
            <h2 id="closing-title">{content.closing.title}</h2>
            <p className="closing-description">{content.closing.description}</p>
            <a className="button button--light" href={content.closing.buttonHref}>{content.closing.button}<ArrowIcon /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <a className="brand brand--footer" href="#home" aria-label={content.accessibility.brandLink}>
          <BrandMark /><span>{content.brand.name}</span>
        </a>
        <p>{content.footer.note}</p>
        <a className="back-top" href="#home">{content.footer.backToTop} ↑</a>
      </footer>
    </>
  );
}

export default App;
