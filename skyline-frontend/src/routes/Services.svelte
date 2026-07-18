<script>
  import { onMount } from 'svelte';
  import Link from '../lib/router/Link.svelte';
  import Icon from '../lib/components/Icon.svelte';
  import Loader from '../lib/components/Loader.svelte';
  import ServiceCard from '../lib/components/ServiceCard.svelte';
  import { getServices } from '../lib/api/services.js';

  let services = [];
  let loading = true;

  onMount(async () => {
    services = await getServices();
    loading = false;
  });
</script>

<svelte:head>
  <title>Services — Skyline Aerials</title>
</svelte:head>

<section class="page-header">
  <div class="container">
    <span class="eyebrow">Services</span>
    <h1>What we fly for</h1>
    <p>
      From cinematic reels to survey-grade mapping data, every mission is flown by an FAA
      Part&nbsp;107 licensed crew on stabilized, redundant hardware.
    </p>
  </div>
</section>

{#if loading}
  <div class="page-loader"><Loader label="Loading services" /></div>
{:else}
  <section class="section">
    <div class="container">
      <div class="services-grid">
        {#each services as service, i}
          <ServiceCard {service} index={i} />
        {/each}
      </div>
    </div>
  </section>

  <section class="section cta-strip">
    <div class="container cta-strip-inner">
      <div>
        <h2>Not sure which service fits your shoot?</h2>
        <p>Tell us what you're trying to capture and we'll recommend the right setup.</p>
      </div>
      <Link to="/contact" className="btn btn-primary">
        Talk To The Studio <Icon name="arrow-right" size={15} />
      </Link>
    </div>
  </section>
{/if}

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

  .page-loader {
    min-height: 40vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .services-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }

  .cta-strip {
    padding-top: 0;
  }

  .cta-strip-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    padding: 44px 48px;
    flex-wrap: wrap;
  }

  .cta-strip-inner h2 {
    font-size: 24px;
    margin-bottom: 8px;
  }

  .cta-strip-inner p {
    color: var(--color-text-muted);
    font-size: 14.5px;
  }

  @media (max-width: 700px) {
    .services-grid {
      grid-template-columns: 1fr;
    }
    .page-header {
      padding-top: 130px;
    }
  }
</style>
