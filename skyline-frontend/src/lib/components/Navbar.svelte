<script>
  import { onMount } from 'svelte';
  import Link from '../router/Link.svelte';
  import Icon from './Icon.svelte';
  import { currentPath } from '../router/router.js';

  export let siteName = 'Skyline';

  let scrolled = false;
  let mobileOpen = false;

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
    { to: '/portfolio', label: 'Portfolio' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' }
  ];

  onMount(() => {
    const onScroll = () => (scrolled = window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });

  // Close the mobile menu whenever the route changes.
  $: $currentPath, (mobileOpen = false);
</script>

<header class="navbar" class:scrolled>
  <div class="container navbar-inner">
    <Link to="/" className="brand">
      <Icon name="film" size={18} />
      <span>{siteName}</span>
    </Link>

    <nav class="nav-links" aria-label="Primary">
      {#each navLinks as link}
        <Link to={link.to} className="nav-link">{link.label}</Link>
      {/each}
    </nav>

    <div class="navbar-actions">
      <Link to="/contact" className="btn btn-primary nav-cta">Get A Quote</Link>
      <button
        class="menu-toggle"
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileOpen}
        on:click={() => (mobileOpen = !mobileOpen)}
      >
        <Icon name={mobileOpen ? 'close' : 'menu'} size={22} />
      </button>
    </div>
  </div>

  {#if mobileOpen}
    <nav class="mobile-nav" aria-label="Mobile">
      {#each navLinks as link}
        <Link to={link.to} className="mobile-nav-link">{link.label}</Link>
      {/each}
      <Link to="/contact" className="btn btn-primary mobile-cta">Get A Quote</Link>
    </nav>
  {/if}
</header>

<style>
  .navbar {
    position: sticky;
    top: 0;
    z-index: 100;
    width: 100%;
    background: transparent;
    border-bottom: 1px solid transparent;
    transition: background var(--transition), border-color var(--transition);
  }

  .navbar.scrolled {
    background: rgba(10, 13, 18, 0.86);
    backdrop-filter: blur(14px);
    border-bottom-color: var(--color-border);
  }

  .navbar-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 76px;
  }

  :global(.brand) {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--font-display);
    font-size: 21px;
    letter-spacing: 0.01em;
    color: var(--color-text);
  }

  :global(.brand svg) {
    color: var(--color-accent);
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 36px;
  }

  :global(.nav-link) {
    font-family: var(--font-mono);
    font-size: 12.5px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--color-text-muted);
    padding: 6px 0;
    position: relative;
    transition: color var(--transition-fast);
  }

  :global(.nav-link::after) {
    content: '';
    position: absolute;
    left: 0;
    bottom: -2px;
    width: 0;
    height: 1px;
    background: var(--color-accent);
    transition: width var(--transition-fast);
  }

  :global(.nav-link:hover),
  :global(.nav-link.is-active) {
    color: var(--color-text);
  }

  :global(.nav-link:hover::after),
  :global(.nav-link.is-active::after) {
    width: 100%;
  }

  .navbar-actions {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .menu-toggle {
    display: none;
    background: none;
    border: none;
    color: var(--color-text);
    padding: 6px;
  }

  .mobile-nav {
    display: none;
  }

  @media (max-width: 880px) {
    .nav-links,
    :global(.nav-cta) {
      display: none;
    }

    .menu-toggle {
      display: inline-flex;
    }

    .mobile-nav {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 12px var(--container-pad) 24px;
      background: rgba(10, 13, 18, 0.97);
      border-bottom: 1px solid var(--color-border);
    }

    :global(.mobile-nav-link) {
      padding: 14px 4px;
      border-bottom: 1px solid var(--color-border);
      font-family: var(--font-mono);
      font-size: 13px;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--color-text-muted);
    }

    :global(.mobile-cta) {
      margin-top: 16px;
      width: 100%;
    }
  }
</style>
