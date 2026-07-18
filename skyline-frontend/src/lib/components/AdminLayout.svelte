<script>
  import { onMount } from 'svelte';
  import Link from '../router/Link.svelte';
  import Icon from './Icon.svelte';
  import { authStore } from '../stores/auth.js';
  import { navigate, currentPath } from '../router/router.js';

  export let title = 'Dashboard';

  const navItems = [
    { to: '/admin', label: 'Overview', icon: 'layout' },
    { to: '/admin/hero', label: 'Homepage Hero', icon: 'film' },
    { to: '/admin/services', label: 'Services', icon: 'camera' },
    { to: '/admin/portfolio', label: 'Portfolio', icon: 'grid' },
    { to: '/admin/testimonials', label: 'Testimonials', icon: 'star' },
    { to: '/admin/team', label: 'Team', icon: 'users' },
    { to: '/admin/messages', label: 'Messages', icon: 'inbox' },
    { to: '/admin/settings', label: 'Site Settings', icon: 'settings' }
  ];

  onMount(() => {
    if (!$authStore.isAuthenticated) {
      navigate('/admin/login');
    }
  });

  async function handleLogout() {
    await authStore.logout();
    navigate('/admin/login');
  }
</script>

{#if $authStore.isAuthenticated}
  <div class="admin-shell">
    <aside class="admin-sidebar">
      <Link to="/admin" className="admin-brand">
        <Icon name="film" size={18} />
        <span>Skyline Studio</span>
      </Link>

      <nav class="admin-nav" aria-label="Admin">
        {#each navItems as item}
          <Link
            to={item.to}
            className={`admin-nav-link${$currentPath === item.to ? ' is-active' : ''}`}
          >
            <Icon name={item.icon} size={17} />
            <span>{item.label}</span>
          </Link>
        {/each}
      </nav>

      <div class="admin-sidebar-footer">
        <Link to="/" className="admin-view-site">
          <Icon name="external" size={15} />
          <span>View Live Site</span>
        </Link>
        <button class="admin-logout" on:click={handleLogout}>
          <Icon name="logout" size={16} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>

    <main class="admin-main">
      <header class="admin-header">
        <h1>{title}</h1>
        <span class="admin-user">{$authStore.user?.name}</span>
      </header>
      <div class="admin-content">
        <slot />
      </div>
    </main>
  </div>
{:else}
  <div class="admin-redirect">
    <p>Redirecting to sign in&hellip;</p>
  </div>
{/if}

<style>
  .admin-shell {
    display: grid;
    grid-template-columns: 260px 1fr;
    min-height: 100vh;
    background: var(--color-bg);
  }

  .admin-redirect {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-dim);
    font-family: var(--font-mono);
  }

  .admin-sidebar {
    background: var(--color-bg-alt);
    border-right: 1px solid var(--color-border);
    padding: 28px 20px;
    display: flex;
    flex-direction: column;
    position: sticky;
    top: 0;
    height: 100vh;
  }

  :global(.admin-brand) {
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: var(--font-display);
    font-size: 18px;
    color: var(--color-text);
    padding: 0 8px 28px;
  }

  :global(.admin-brand svg) {
    color: var(--color-accent);
  }

  .admin-nav {
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex-grow: 1;
  }

  :global(.admin-nav-link) {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 12px;
    border-radius: var(--radius-md);
    color: var(--color-text-muted);
    font-size: 14px;
    transition: all var(--transition-fast);
  }

  :global(.admin-nav-link:hover) {
    background: var(--color-surface-hover);
    color: var(--color-text);
  }

  :global(.admin-nav-link.is-active) {
    background: rgba(232, 163, 61, 0.1);
    color: var(--color-accent);
  }

  .admin-sidebar-footer {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-top: 16px;
    border-top: 1px solid var(--color-border);
  }

  :global(.admin-view-site) {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    font-size: 13px;
    color: var(--color-text-muted);
    border-radius: var(--radius-md);
  }

  :global(.admin-view-site:hover) {
    color: var(--color-accent);
  }

  .admin-logout {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    font-size: 13px;
    color: var(--color-text-muted);
    background: none;
    border: none;
    border-radius: var(--radius-md);
    text-align: left;
  }

  .admin-logout:hover {
    color: var(--color-danger);
    background: var(--color-surface-hover);
  }

  .admin-main {
    padding: 36px 44px 80px;
    max-width: 1100px;
  }

  .admin-header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: 32px;
  }

  .admin-header h1 {
    font-size: 28px;
  }

  .admin-user {
    font-family: var(--font-mono);
    font-size: 12.5px;
    color: var(--color-text-dim);
  }

  @media (max-width: 900px) {
    .admin-shell {
      grid-template-columns: 1fr;
    }
    .admin-sidebar {
      position: relative;
      height: auto;
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
    .admin-nav {
      flex-direction: row;
      flex-wrap: wrap;
    }
    .admin-sidebar-footer {
      flex-direction: row;
      border-top: none;
      padding-top: 0;
    }
    .admin-main {
      padding: 28px 20px 60px;
    }
  }
</style>
