<script>
  import { onMount } from 'svelte';
  import AdminLayout from '../../lib/components/AdminLayout.svelte';
  import Link from '../../lib/router/Link.svelte';
  import Icon from '../../lib/components/Icon.svelte';
  import Loader from '../../lib/components/Loader.svelte';
  import { getServices } from '../../lib/api/services.js';
  import { getPortfolioItems } from '../../lib/api/portfolio.js';
  import { getTestimonials } from '../../lib/api/testimonials.js';
  import { getTeamMembers } from '../../lib/api/team.js';
  import { getMessages } from '../../lib/api/messages.js';

  let loading = true;
  let counts = { services: 0, portfolio: 0, testimonials: 0, team: 0, newMessages: 0 };

  onMount(async () => {
    const [services, portfolio, testimonials, team, messages] = await Promise.all([
      getServices(),
      getPortfolioItems(),
      getTestimonials(),
      getTeamMembers(),
      getMessages()
    ]);
    counts = {
      services: services.length,
      portfolio: portfolio.length,
      testimonials: testimonials.length,
      team: team.length,
      newMessages: messages.filter((m) => m.status === 'new').length
    };
    loading = false;
  });

  $: cards = [
    { label: 'Services', value: counts.services, icon: 'camera', to: '/admin/services' },
    { label: 'Portfolio Projects', value: counts.portfolio, icon: 'grid', to: '/admin/portfolio' },
    { label: 'Testimonials', value: counts.testimonials, icon: 'star', to: '/admin/testimonials' },
    { label: 'Team Members', value: counts.team, icon: 'users', to: '/admin/team' },
    { label: 'New Messages', value: counts.newMessages, icon: 'inbox', to: '/admin/messages' }
  ];
</script>

<AdminLayout title="Overview">
  {#if loading}
    <Loader label="Loading dashboard" />
  {:else}
    <p class="intro">
      Changes you make here update the live site immediately — this is the same content that
      renders on the public pages.
    </p>

    <div class="stat-cards">
      {#each cards as card}
        <Link to={card.to} className="stat-card card">
          <Icon name={card.icon} size={20} />
          <span class="stat-card-value">{card.value}</span>
          <span class="stat-card-label">{card.label}</span>
        </Link>
      {/each}
    </div>

    <div class="quick-links card">
      <h2>Quick Actions</h2>
      <div class="quick-links-grid">
        <Link to="/admin/hero" className="quick-link">
          <Icon name="film" size={16} /> Edit Homepage Hero
        </Link>
        <Link to="/admin/portfolio" className="quick-link">
          <Icon name="plus" size={16} /> Add A Portfolio Project
        </Link>
        <Link to="/admin/messages" className="quick-link">
          <Icon name="inbox" size={16} /> Review New Messages
        </Link>
        <Link to="/admin/settings" className="quick-link">
          <Icon name="settings" size={16} /> Update Contact Info
        </Link>
      </div>
    </div>
  {/if}
</AdminLayout>

<style>
  .intro {
    color: var(--color-text-muted);
    font-size: 14.5px;
    max-width: 640px;
    margin-bottom: 32px;
  }

  .stat-cards {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 16px;
    margin-bottom: 36px;
  }

  :global(.stat-card) {
    padding: 22px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    color: var(--color-text);
    transition: border-color var(--transition-fast), transform var(--transition-fast);
  }

  :global(.stat-card:hover) {
    border-color: var(--color-accent);
    transform: translateY(-2px);
  }

  :global(.stat-card svg) {
    color: var(--color-accent);
  }

  .stat-card-value {
    font-family: var(--font-display);
    font-size: 30px;
  }

  .stat-card-label {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--color-text-dim);
  }

  .quick-links {
    padding: 28px;
  }

  .quick-links h2 {
    font-size: 18px;
    margin-bottom: 18px;
  }

  .quick-links-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  :global(.quick-link) {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 16px;
    border: 1px solid var(--color-border-strong);
    border-radius: var(--radius-md);
    font-size: 13.5px;
    color: var(--color-text-muted);
    transition: all var(--transition-fast);
  }

  :global(.quick-link:hover) {
    border-color: var(--color-accent);
    color: var(--color-accent);
  }

  @media (max-width: 900px) {
    .stat-cards {
      grid-template-columns: repeat(3, 1fr);
    }
    .quick-links-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 560px) {
    .stat-cards {
      grid-template-columns: repeat(2, 1fr);
    }
  }
</style>
