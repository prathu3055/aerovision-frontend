<script>
  import { onMount } from 'svelte';
  import Link from '../lib/router/Link.svelte';
  import Icon from '../lib/components/Icon.svelte';
  import Loader from '../lib/components/Loader.svelte';
  import TelemetryBadge from '../lib/components/TelemetryBadge.svelte';
  import ServiceCard from '../lib/components/ServiceCard.svelte';
  import PortfolioCard from '../lib/components/PortfolioCard.svelte';
  import TestimonialCard from '../lib/components/TestimonialCard.svelte';
  import { getSettings } from '../lib/api/settings.js';
  import { getServices } from '../lib/api/services.js';
  import { getFeaturedPortfolioItems } from '../lib/api/portfolio.js';
  import { getTestimonials } from '../lib/api/testimonials.js';
  import { seedProcess } from '../lib/data/seed.js';

  let settings = null;
  let services = [];
  let portfolioItems = [];
  let testimonials = [];
  let loading = true;

  onMount(async () => {
    [settings, services, portfolioItems, testimonials] = await Promise.all([
      getSettings(),
      getServices(),
      getFeaturedPortfolioItems(),
      getTestimonials()
    ]);
    loading = false;
  });
</script>

<svelte:head>
  <title>Skyline — Cinematic Aerial Photography & Videography</title>
</svelte:head>

{#if loading}
  <div class="page-loader"><Loader label="Loading" /></div>
{:else}
  <section class="hero">
    <div class="hero-media">
      <img src={settings.heroImage} alt="Drone in flight over a foggy coastline at dusk" />
      <div class="hero-scrim"></div>
    </div>

    <div class="container hero-content">
      <span class="eyebrow">{settings.heroEyebrow}</span>
      <h1 class="hero-headline">
        {#each settings.heroHeadline.split('\n') as line}
          <span class="hero-line">{line}</span>
        {/each}
      </h1>
      <p class="hero-subheadline">{settings.heroSubheadline}</p>

      <div class="hero-ctas">
        <Link to={settings.heroPrimaryCtaLink} className="btn btn-primary">
          {settings.heroPrimaryCtaLabel}
          <Icon name="arrow-right" size={15} />
        </Link>
        <Link to={settings.heroSecondaryCtaLink} className="btn btn-ghost">
          {settings.heroSecondaryCtaLabel}
        </Link>
      </div>

      <div class="hero-telemetry">
        <TelemetryBadge
          altitude={settings.heroTelemetry.altitude}
          coordinates={settings.heroTelemetry.coordinates}
          status={settings.heroTelemetry.status}
        />
      </div>
    </div>
  </section>

  <section class="stats-bar">
    <div class="container stats-grid">
      {#each settings.stats as stat}
        <div class="stat">
          <span class="stat-value">{stat.value}</span>
          <span class="stat-label">{stat.label}</span>
        </div>
      {/each}
    </div>
  </section>

  <section class="section services-section">
    <div class="container">
      <div class="section-heading">
        <span class="eyebrow">What We Do</span>
        <h2>Every altitude, every angle</h2>
        <Link to="/services" className="section-link">
          View All Services <Icon name="arrow-right" size={14} />
        </Link>
      </div>
      <div class="services-grid">
        {#each services.filter((s) => s.featured) as service, i}
          <ServiceCard {service} index={i} />
        {/each}
      </div>
    </div>
  </section>

  <section class="section portfolio-section">
    <div class="container">
      <div class="section-heading">
        <span class="eyebrow">Selected Work</span>
        <h2>Recent flights</h2>
        <Link to="/portfolio" className="section-link">
          View Full Portfolio <Icon name="arrow-right" size={14} />
        </Link>
      </div>
      <div class="portfolio-grid">
        {#each portfolioItems as project}
          <PortfolioCard {project} />
        {/each}
      </div>
    </div>
  </section>

  <section class="section process-section">
    <div class="container">
      <div class="section-heading centered">
        <span class="eyebrow">How A Shoot Works</span>
        <h2>From flight plan to final cut</h2>
      </div>
      <div class="process-grid">
        {#each seedProcess as step, i}
          <div class="process-step">
            <span class="process-number">{String(step.step).padStart(2, '0')}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            {#if i < seedProcess.length - 1}
              <div class="process-connector" aria-hidden="true"></div>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </section>

  <section class="section testimonials-section">
    <div class="container">
      <div class="section-heading centered">
        <span class="eyebrow">Client Reports</span>
        <h2>What flying with us is like</h2>
      </div>
      <div class="testimonials-grid">
        {#each testimonials as testimonial}
          <TestimonialCard {testimonial} />
        {/each}
      </div>
    </div>
  </section>

  <section class="cta-banner">
    <div class="container cta-banner-inner">
      <h2>Ready to see it from above?</h2>
      <p>Tell us about the shoot and we'll get back to you with availability and a quote within one business day.</p>
      <Link to="/contact" className="btn btn-primary">
        Start A Project <Icon name="arrow-right" size={15} />
      </Link>
    </div>
  </section>
{/if}

<style>
  .page-loader {
    min-height: 60vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* ---- Hero ---- */
  .hero {
    position: relative;
    min-height: 92vh;
    display: flex;
    align-items: flex-end;
    overflow: hidden;
  }

  .hero-media {
    position: absolute;
    inset: 0;
    z-index: 0;
  }

  .hero-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 40%;
  }

  .hero-scrim {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(180deg, rgba(10, 13, 18, 0.55) 0%, rgba(10, 13, 18, 0.35) 35%, rgba(10, 13, 18, 0.92) 92%),
      linear-gradient(90deg, rgba(10, 13, 18, 0.75) 0%, rgba(10, 13, 18, 0.15) 55%);
  }

  .hero-content {
    position: relative;
    z-index: 1;
    padding-bottom: 88px;
    padding-top: 120px;
    max-width: 760px;
  }

  .hero-headline {
    font-size: clamp(40px, 6vw, 72px);
    margin: 18px 0 24px;
    display: flex;
    flex-direction: column;
  }

  .hero-subheadline {
    font-size: 17px;
    line-height: 1.7;
    color: var(--color-text-muted);
    max-width: 560px;
    margin-bottom: 36px;
  }

  .hero-ctas {
    display: flex;
    gap: 14px;
    margin-bottom: 40px;
    flex-wrap: wrap;
  }

  /* ---- Stats ---- */
  .stats-bar {
    border-bottom: 1px solid var(--color-border);
    background: var(--color-bg-alt);
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    padding: 40px 0;
  }

  .stat {
    display: flex;
    flex-direction: column;
    gap: 6px;
    text-align: center;
    border-left: 1px solid var(--color-border);
  }

  .stat:first-child {
    border-left: none;
  }

  .stat-value {
    font-family: var(--font-display);
    font-size: 30px;
    color: var(--color-accent);
  }

  .stat-label {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--color-text-dim);
  }

  /* ---- Section heading ---- */
  .section-heading {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 44px;
    flex-wrap: wrap;
  }

  .section-heading h2 {
    font-size: clamp(28px, 3.4vw, 38px);
    margin-top: 12px;
  }

  .section-heading.centered {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  :global(.section-link) {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono);
    font-size: 12.5px;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--color-text-muted);
    padding-bottom: 4px;
    border-bottom: 1px solid var(--color-border-strong);
    transition: color var(--transition-fast), border-color var(--transition-fast);
  }

  :global(.section-link:hover) {
    color: var(--color-accent);
    border-color: var(--color-accent);
  }

  /* ---- Services / Portfolio grids ---- */
  .services-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .portfolio-section {
    background: var(--color-bg-alt);
  }

  .portfolio-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }

  /* ---- Process ---- */
  .process-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 32px;
  }

  .process-step {
    position: relative;
    padding-top: 20px;
    border-top: 1px solid var(--color-border-strong);
  }

  .process-number {
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--color-accent);
    display: block;
    margin-bottom: 14px;
  }

  .process-step h3 {
    font-size: 18px;
    margin-bottom: 10px;
  }

  .process-step p {
    color: var(--color-text-muted);
    font-size: 14px;
    line-height: 1.6;
  }

  /* ---- Testimonials ---- */
  .testimonials-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  /* ---- CTA banner ---- */
  .cta-banner {
    padding: 100px 0;
    background:
      radial-gradient(circle at 50% 0%, rgba(232, 163, 61, 0.12), transparent 60%),
      var(--color-bg-alt);
    border-top: 1px solid var(--color-border);
  }

  .cta-banner-inner {
    text-align: center;
    max-width: 620px;
  }

  .cta-banner-inner h2 {
    font-size: clamp(30px, 4vw, 44px);
    margin-bottom: 18px;
  }

  .cta-banner-inner p {
    color: var(--color-text-muted);
    margin-bottom: 32px;
    font-size: 16px;
    line-height: 1.6;
  }

  @media (max-width: 980px) {
    .services-grid,
    .portfolio-grid,
    .testimonials-grid {
      grid-template-columns: repeat(2, 1fr);
    }
    .process-grid {
      grid-template-columns: repeat(2, 1fr);
    }
    .stats-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
    }
    .stat {
      border-left: none;
    }
  }

  @media (max-width: 640px) {
    .services-grid,
    .portfolio-grid,
    .testimonials-grid,
    .process-grid {
      grid-template-columns: 1fr;
    }
    .hero-content {
      padding-top: 100px;
    }
  }
</style>
