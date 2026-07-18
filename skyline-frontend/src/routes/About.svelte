<script>
  import { onMount } from 'svelte';
  import Link from '../lib/router/Link.svelte';
  import Icon from '../lib/components/Icon.svelte';
  import Loader from '../lib/components/Loader.svelte';
  import { getTeamMembers } from '../lib/api/team.js';
  import { getSettings } from '../lib/api/settings.js';

  let team = [];
  let settings = null;
  let loading = true;

  const values = [
    { title: 'Airspace First', description: 'Every flight is authorized before the drone leaves the ground. No exceptions.' },
    { title: 'Redundant By Design', description: 'Dual battery systems, backup pilots and downloaded footage before we leave a site.' },
    { title: 'Shoot For The Edit', description: 'We plan every flight path with the final cut in mind, not just the coverage.' }
  ];

  const fleet = [
    { name: 'Cinema Rig', spec: 'Gimbal-stabilized, cinema-grade sensor, 6K RAW' },
    { name: 'Survey Rig', spec: 'RTK-enabled, multispectral sensor, mapping payload' },
    { name: 'Compact Rig', spec: 'Low-profile, tight-space and indoor-capable' }
  ];

  onMount(async () => {
    [team, settings] = await Promise.all([getTeamMembers(), getSettings()]);
    loading = false;
  });
</script>

<svelte:head>
  <title>About — Skyline Aerials</title>
</svelte:head>

<section class="page-header">
  <div class="container">
    <span class="eyebrow">About Skyline</span>
    <h1>Eleven years in the air</h1>
    <p>
      Skyline started in 2015 with one pilot and a single-camera rig, shooting sunrise flights
      over the bay before city permits opened at nine. Today we're a full crew of FAA-licensed
      pilots, cinematographers and mapping specialists flying nationwide.
    </p>
  </div>
</section>

{#if loading}
  <div class="page-loader"><Loader label="Loading" /></div>
{:else}
  <section class="section values-section">
    <div class="container">
      <div class="section-heading">
        <span class="eyebrow">What We Hold To</span>
        <h2>Values that shape every flight</h2>
      </div>
      <div class="values-grid">
        {#each values as value}
          <div class="value-card card">
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <section class="section team-section">
    <div class="container">
      <div class="section-heading">
        <span class="eyebrow">The Crew</span>
        <h2>Who's flying</h2>
      </div>
      <div class="team-grid">
        {#each team as member}
          <div class="team-card">
            <div class="team-photo">
              <img src={member.photo} alt={member.name} loading="lazy" />
            </div>
            <h3>{member.name}</h3>
            <span class="team-role">{member.role}</span>
            <p>{member.bio}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <section class="section fleet-section">
    <div class="container">
      <div class="section-heading">
        <span class="eyebrow">The Fleet</span>
        <h2>Hardware built for the mission</h2>
      </div>
      <div class="fleet-list">
        {#each fleet as rig}
          <div class="fleet-row">
            <span class="fleet-name">{rig.name}</span>
            <span class="fleet-spec">{rig.spec}</span>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <section class="cta-banner">
    <div class="container cta-banner-inner">
      <h2>Want to fly with us?</h2>
      <p>We're always looking to work with new clients and licensed pilots alike.</p>
      <Link to="/contact" className="btn btn-primary">
        Get In Touch <Icon name="arrow-right" size={15} />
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
    max-width: 640px;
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

  .section-heading {
    margin-bottom: 40px;
  }

  .section-heading h2 {
    font-size: clamp(26px, 3.2vw, 34px);
    margin-top: 12px;
  }

  .values-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .value-card {
    padding: 30px;
  }

  .value-card h3 {
    font-size: 18px;
    margin-bottom: 10px;
  }

  .value-card p {
    color: var(--color-text-muted);
    font-size: 14.5px;
    line-height: 1.6;
  }

  .team-section {
    background: var(--color-bg-alt);
  }

  .team-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
  }

  .team-photo {
    aspect-ratio: 4/5;
    border-radius: var(--radius-lg);
    overflow: hidden;
    margin-bottom: 16px;
    border: 1px solid var(--color-border);
  }

  .team-photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(45%);
  }

  .team-card h3 {
    font-size: 17px;
    margin-bottom: 4px;
  }

  .team-role {
    display: block;
    font-family: var(--font-mono);
    font-size: 11.5px;
    letter-spacing: 0.04em;
    color: var(--color-accent);
    margin-bottom: 10px;
  }

  .team-card p {
    font-size: 13.5px;
    color: var(--color-text-muted);
    line-height: 1.6;
  }

  .fleet-list {
    display: flex;
    flex-direction: column;
  }

  .fleet-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 22px 0;
    border-top: 1px solid var(--color-border);
  }

  .fleet-row:last-child {
    border-bottom: 1px solid var(--color-border);
  }

  .fleet-name {
    font-family: var(--font-display);
    font-size: 20px;
  }

  .fleet-spec {
    font-family: var(--font-mono);
    font-size: 12.5px;
    color: var(--color-text-dim);
    text-align: right;
  }

  .cta-banner {
    padding: 100px 0;
    background: radial-gradient(circle at 50% 0%, rgba(232, 163, 61, 0.12), transparent 60%), var(--color-bg-alt);
    border-top: 1px solid var(--color-border);
  }

  .cta-banner-inner {
    text-align: center;
    max-width: 560px;
  }

  .cta-banner-inner h2 {
    font-size: clamp(28px, 3.6vw, 38px);
    margin-bottom: 16px;
  }

  .cta-banner-inner p {
    color: var(--color-text-muted);
    margin-bottom: 28px;
  }

  @media (max-width: 980px) {
    .values-grid {
      grid-template-columns: 1fr 1fr;
    }
    .team-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 640px) {
    .values-grid,
    .team-grid {
      grid-template-columns: 1fr;
    }
    .fleet-row {
      flex-direction: column;
      align-items: flex-start;
      gap: 6px;
    }
    .fleet-spec {
      text-align: left;
    }
    .page-header {
      padding-top: 130px;
    }
  }
</style>
