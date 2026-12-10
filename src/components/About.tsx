import './Sections.css'

export function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="about-logo-wrap">
          <img
            src="/logo-320.webp"
            alt="H&B Software Solutions"
            className="about-logo"
            width={320}
            height={320}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="about-copy">
          <p className="eyebrow">About H&B</p>
          <h2 className="section-title">Technology That Moves Your Business Forward</h2>
          <p className="section-lead">
            At H&B Software Solutions, we combine technology, creativity, business
            strategy, and industry expertise to deliver solutions that solve real-world
            business challenges.
          </p>
          <p className="section-lead" style={{ marginTop: '1rem' }}>
            Whether you need a modern website, a powerful business application, AI
            automation, a dedicated technology team, or professional construction
            estimating services, our team works with you from planning and strategy
            through execution and delivery.
          </p>
          <div className="about-badge">Innovation • Technology • Growth</div>
        </div>
      </div>
    </section>
  )
}
