<script>
  import { onMount } from 'svelte';
  import Link from '../lib/router/Link.svelte';
  import Icon from '../lib/components/Icon.svelte';
  import Loader from '../lib/components/Loader.svelte';
  import { getPortfolioItem } from '../lib/api/portfolio.js';

  export let params;

  let project = null;
  let loading = true;
  let notFound = false;

  onMount(async () => {
    project = await getPortfolioItem(params.slug);
    notFound = !project;
    loading = false;
  });

  $: if (params?.slug) {
    // Re-fetch if the user navigates directly between two project pages.
    (async () => {
      loading = true;
      project = await getPortfolioItem(params.slug);
      notFound = !project;
      loading = false;
    })();
  }
</script>

<svelte:head>
  <title>{project ? `${project.title} — Skyline Aerials` : 'Project — Skyline Aerials'}</title>
</svelte:head>

{#if loading}
  <div class="page-loader"><Loader label="Loading project" /></div>
{:else if notFound}
  <div class="page-loader not-found">
    <p>We couldn't find that project.</p>
    <Link to="/portfolio" className="btn btn-ghost">Back To Portfolio</Link>
  </div>
{:else}
  <section class="project-hero">
    <img src={project.coverImage} alt={project.title} />
    <div class="project-hero-scrim"></div>
    <div class="container project-hero-content">
      <Link to="/portfolio" className="back-link">
        <Icon name="arrow-left" size={15} /> Back To Portfolio
      </Link>
      <span class="tag">{project.category}</span>
      <h1>{project.title}</h1>
    </div>
  </section>

  <section class="section project-body">
    <div class="container project-grid">
      <div class="project-description">
        <span class="eyebrow">About This Flight</span>
        <p>{project.description}</p>

        {#if project.images?.length > 1}
          <div class="project-gallery">
            {#each project.images as image}
              <img src={image} alt={`${project.title} still`} loading="lazy" />
            {/each}
          </div>
        {/if}
      </div>

      <aside class="project-facts card">
        <div class="fact">
          <span class="fact-label">Client</span>
          <span class="fact-value">{project.client}</span>
        </div>
        <div class="fact">
          <span class="fact-label">Location</span>
          <span class="fact-value">{project.location}</span>
        </div>
        <div class="fact">
          <span class="fact-label">Year</span>
          <span class="fact-value">{project.year}</span>
        </div>
        <div class="fact">
          <span class="fact-label">Category</span>
          <span class="fact-value">{project.category}</span>
        </div>
        <Link to="/contact" className="btn btn-primary fact-cta">Start A Similar Project</Link>
      </aside>
    </div>
  </section>
{/if}

<style>
  .page-loader {
    min-height: 60vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
  }

  .not-found p {
    color: var(--color-text-muted);
    font-family: var(--font-mono);
    font-size: 13px;
  }

  .project-hero {
    position: relative;
    height: 62vh;
    min-height: 420px;
    overflow: hidden;
  }

  .project-hero img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .project-hero-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(10, 13, 18, 0.5) 0%, rgba(10, 13, 18, 0.95) 100%);
  }

  .project-hero-content {
    position: absolute;
    bottom: 48px;
    left: 0;
    right: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }

  :global(.back-link) {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--color-text-muted);
    margin-bottom: 8px;
  }

  :global(.back-link:hover) {
    color: var(--color-accent);
  }

  .project-hero-content h1 {
    font-size: clamp(32px, 4.6vw, 50px);
  }

  .project-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 56px;
  }

  .project-description p {
    font-size: 17px;
    line-height: 1.8;
    color: var(--color-text-muted);
  }

  .project-gallery {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-top: 36px;
  }

  .project-gallery img {
    border-radius: var(--radius-md);
    aspect-ratio: 4/3;
    object-fit: cover;
  }

  .project-facts {
    padding: 28px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    height: fit-content;
    position: sticky;
    top: 100px;
  }

  .fact {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--color-border);
  }

  .fact:last-of-type {
    border-bottom: none;
    padding-bottom: 0;
  }

  .fact-label {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-text-dim);
  }

  .fact-value {
    font-size: 15px;
  }

  :global(.fact-cta) {
    width: 100%;
    margin-top: 4px;
  }

  @media (max-width: 880px) {
    .project-grid {
      grid-template-columns: 1fr;
    }
    .project-facts {
      position: static;
    }
  }
</style>
