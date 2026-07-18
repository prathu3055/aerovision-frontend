<script>
  import { onMount } from 'svelte';
  import Loader from '../lib/components/Loader.svelte';
  import PortfolioCard from '../lib/components/PortfolioCard.svelte';
  import { getPortfolioItems, getPortfolioCategories } from '../lib/api/portfolio.js';

  let items = [];
  let categories = ['All'];
  let activeCategory = 'All';
  let loading = true;

  onMount(async () => {
    categories = await getPortfolioCategories();
    await loadItems();
    loading = false;
  });

  async function loadItems() {
    items = await getPortfolioItems(activeCategory);
  }

  async function selectCategory(category) {
    activeCategory = category;
    loading = true;
    await loadItems();
    loading = false;
  }
</script>

<svelte:head>
  <title>Portfolio — Skyline Aerials</title>
</svelte:head>

<section class="page-header">
  <div class="container">
    <span class="eyebrow">Portfolio</span>
    <h1>Selected flights</h1>
    <p>A running archive of skylines, coastlines, job sites and events shot from above.</p>
  </div>
</section>

<section class="section portfolio-page">
  <div class="container">
    <div class="filter-bar" role="tablist" aria-label="Filter portfolio by category">
      {#each categories as category}
        <button
          class="filter-pill"
          class:active={activeCategory === category}
          role="tab"
          aria-selected={activeCategory === category}
          on:click={() => selectCategory(category)}
        >
          {category}
        </button>
      {/each}
    </div>

    {#if loading}
      <Loader label="Loading portfolio" />
    {:else if items.length === 0}
      <div class="empty-state">
        <p>No projects in this category yet.</p>
      </div>
    {:else}
      <div class="portfolio-grid">
        {#each items as project (project._id)}
          <PortfolioCard {project} />
        {/each}
      </div>
    {/if}
  </div>
</section>

<style>
  .page-header {
    padding: 160px 0 64px;
    background: var(--color-bg-alt);
    border-bottom: 1px solid var(--color-border);
  }

  .page-header h1 {
    font-size: clamp(36px, 5vw, 54px);
    margin: 16px 0 20px;
  }

  .page-header p {
    max-width: 560px;
    color: var(--color-text-muted);
    font-size: 16px;
    line-height: 1.7;
  }

  .filter-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 48px;
  }

  .filter-pill {
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    padding: 9px 18px;
    border-radius: 100px;
    border: 1px solid var(--color-border-strong);
    background: transparent;
    color: var(--color-text-muted);
    transition: all var(--transition-fast);
  }

  .filter-pill:hover {
    border-color: var(--color-accent);
    color: var(--color-text);
  }

  .filter-pill.active {
    background: var(--color-accent);
    border-color: var(--color-accent);
    color: #14100a;
  }

  .portfolio-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }

  .empty-state {
    padding: 60px 0;
    text-align: center;
    color: var(--color-text-dim);
    font-family: var(--font-mono);
    font-size: 13px;
  }

  @media (max-width: 980px) {
    .portfolio-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 640px) {
    .portfolio-grid {
      grid-template-columns: 1fr;
    }
    .page-header {
      padding-top: 130px;
    }
  }
</style>
