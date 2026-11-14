import type { Metadata } from "next";
import Link from "next/link";
import styles from "./platform.module.scss";

export const metadata: Metadata = {
  title: "Daycare website platform | Coming soon",
  description:
    "A daycare website platform in development, designed to make it easier for schools to create a welcoming online presence.",
  robots: { index: false, follow: false },
};

const websiteFeatures = [
  {
    number: "01",
    title: "Make it yours",
    description: "Choose a color palette and bring your school’s personality to the page.",
  },
  {
    number: "02",
    title: "Tell your story",
    description: "Arrange reusable sections for your programs, photos and information.",
  },
  {
    number: "03",
    title: "Keep it fresh",
    description: "Update your website content as your school grows and changes.",
  },
];

export default function PlatformPage() {
  return (
    <div className={styles.platform} lang="en">
      <a className={styles.skipLink} href="#main">Skip to content</a>
      <header className={styles.header}>
        <Link className={styles.brand} href="/platform" aria-label="Daycare website platform home">
          <span className={styles.brandMark} aria-hidden="true">✦</span>
          <span>little<span className={styles.brandAccent}>space</span></span>
          <span className={styles.brandTag}>A DAYCARE PLATFORM CONCEPT</span>
        </Link>
        <nav className={styles.navigation} aria-label="Main navigation">
          <a href="#website">The website</a>
          <a href="#roadmap">What’s next</a>
          <a className={styles.navButton} href="#plans">Our approach <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="main">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span /> Made for the little moments</p>
            <h1 id="hero-title">A little space for your <em>big impact.</em></h1>
            <p className={styles.heroDescription}>
              A thoughtful website platform for daycares, designed to help
              families find you and feel at home.
            </p>
            <div className={styles.actions}>
              <a className={styles.primaryButton} href="#website">Explore the idea <span aria-hidden="true">↗</span></a>
              <a className={styles.secondaryButton} href="#roadmap">See what’s planned <span aria-hidden="true">→</span></a>
            </div>
            <p className={styles.availability}>Currently in development · Sign-up is not yet available</p>
          </div>
          <div className={styles.preview} aria-label="Illustration of a sample daycare website">
            <div className={styles.previewTop}>
              <span><i /><i /><i /></span>
              <span>your school’s website</span>
              <span aria-hidden="true">✦</span>
            </div>
            <div className={styles.previewContent}>
              <div className={styles.previewNav}><b>sunny<span>days</span></b><small>Our story &nbsp; Programs &nbsp; Contact</small></div>
              <div className={styles.previewInner}>
                <p>WELCOME TO SUNNY DAYS</p>
                <h2>Small hands.<br /><em>Bright futures.</em></h2>
                <span>A happy place to learn, play and grow together.</span>
                <div className={styles.previewPill}>Discover our school <span aria-hidden="true">↗</span></div>
              </div>
              <div className={styles.previewArt} aria-hidden="true">
                <span className={styles.sun}>✺</span>
                <span className={styles.hillOne} />
                <span className={styles.hillTwo} />
                <span className={styles.flower}>✿</span>
              </div>
            </div>
            <div className={styles.floatingNote}><span aria-hidden="true">✳</span><div><b>Built for your school</b><small>Your story, your style</small></div></div>
          </div>
        </section>

        <section className={styles.intro} id="website">
          <div className={styles.sectionHeading}>
            <p className={styles.kicker}>A WARM WELCOME STARTS HERE</p>
            <h2>Your school is special.<br /><em>Your website can be, too.</em></h2>
            <p>Start with the essentials and create a welcoming place for families to learn about your school.</p>
          </div>
          <div className={styles.featureGrid}>
            {websiteFeatures.map((feature) => (
              <article className={styles.feature} key={feature.number}>
                <span className={styles.featureNumber}>{feature.number}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.roadmap} id="roadmap">
          <div>
            <p className={styles.kicker}>A LITTLE ROOM TO GROW</p>
            <h2>Start with a website.<br /><em>Grow from there.</em></h2>
            <p>We’re starting with website building. These additional features are ideas for future development, not available services.</p>
          </div>
          <ul className={styles.roadmapList}>
            <li><span>01</span><div><b>Custom domains</b><p>Connect an address that belongs to your school.</p></div><small>PLANNED</small></li>
            <li><span>02</span><div><b>Family &amp; teacher portals</b><p>A place for announcements and school updates.</p></div><small>PLANNED</small></li>
            <li><span>03</span><div><b>Payments</b><p>Tools to help schools manage family payments.</p></div><small>PLANNED</small></li>
          </ul>
        </section>

        <section className={styles.plans} id="plans">
          <span className={styles.plansIcon} aria-hidden="true">✳</span>
          <p className={styles.kicker}>SIMPLE BY DESIGN</p>
          <h2>Made with schools<br /><em>and budgets in mind.</em></h2>
          <p>We’re working toward an affordable website plan. Pricing, availability and plan details will be confirmed before launch.</p>
          <a href="#main">Back to the top <span aria-hidden="true">↑</span></a>
        </section>
      </main>
      <footer className={styles.footer}>
        <b>little<span>space</span></b>
        <p>A daycare platform concept in development.</p>
        <span>Made for communities that care <span aria-hidden="true">✦</span></span>
      </footer>
    </div>
  );
}
