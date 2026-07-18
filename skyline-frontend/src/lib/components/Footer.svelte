<script>
  import Link from '../router/Link.svelte';
  import Icon from './Icon.svelte';

  export let settings = {};

  $: year = new Date().getFullYear();
</script>

<footer class="footer">
  <div class="container footer-top">
    <div class="footer-brand">
      <Link to="/" className="brand">
        <Icon name="film" size={18} />
        <span>{settings.siteName || 'Skyline'}</span>
      </Link>
      <p class="footer-tagline">{settings.tagline || 'Cinematic Aerials'}</p>
      <div class="footer-socials">
        {#if settings.socialLinks?.instagram}
          <a href={settings.socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" size={18} /></a>
        {/if}
        {#if settings.socialLinks?.youtube}
          <a href={settings.socialLinks.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Icon name="youtube" size={18} /></a>
        {/if}
        {#if settings.socialLinks?.linkedin}
          <a href={settings.socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={18} /></a>
        {/if}
        {#if settings.socialLinks?.twitter}
          <a href={settings.socialLinks.twitter} target="_blank" rel="noreferrer" aria-label="Twitter / X"><Icon name="twitter" size={18} /></a>
        {/if}
      </div>
    </div>

    <div class="footer-col">
      <span class="footer-heading">Navigate</span>
      <Link to="/" className="footer-link">Home</Link>
      <Link to="/services" className="footer-link">Services</Link>
      <Link to="/portfolio" className="footer-link">Portfolio</Link>
      <Link to="/about" className="footer-link">About</Link>
      <Link to="/contact" className="footer-link">Contact</Link>
    </div>

    <div class="footer-col">
      <span class="footer-heading">Studio</span>
      {#if settings.contactEmail}
        <a class="footer-link" href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
      {/if}
      {#if settings.contactPhone}
        <a class="footer-link" href={`tel:${settings.contactPhone.replace(/[^0-9+]/g, '')}`}>{settings.contactPhone}</a>
      {/if}
      {#if settings.address}
        <span class="footer-link footer-static">{settings.address}</span>
      {/if}
    </div>
  </div>

  <div class="horizon-divider"></div>

  <div class="container footer-bottom">
    <p class="footer-legal">
      &copy; {year} {settings.siteName || 'Skyline'}. {settings.footerNote || ''}
    </p>
    <Link to="/admin/login" className="footer-admin-link">Studio Access</Link>
  </div>
</footer>

<style>
  .footer {
    background: var(--color-bg-alt);
    padding-top: 72px;
  }

  .footer-top {
    display: grid;
    grid-template-columns: 1.4fr 1fr 1fr;
    gap: 48px;
    padding-bottom: 56px;
  }

  .footer-tagline {
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-text-dim);
    margin-top: 12px;
  }

  .footer-socials {
    display: flex;
    gap: 14px;
    margin-top: 24px;
  }

  .footer-socials a {
    color: var(--color-text-muted);
    transition: color var(--transition-fast);
  }

  .footer-socials a:hover {
    color: var(--color-accent);
  }

  .footer-col {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .footer-heading {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--color-text-dim);
    margin-bottom: 4px;
  }

  :global(.footer-link) {
    color: var(--color-text-muted);
    font-size: 14.5px;
    transition: color var(--transition-fast);
    width: fit-content;
  }

  .footer-static {
    max-width: 220px;
  }

  :global(.footer-link:hover) {
    color: var(--color-accent);
  }

  .footer-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 22px 0 32px;
  }

  .footer-legal {
    font-size: 13px;
    color: var(--color-text-dim);
  }

  :global(.footer-admin-link) {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-text-dim);
    border: 1px solid var(--color-border-strong);
    padding: 6px 12px;
    border-radius: 100px;
    transition: all var(--transition-fast);
  }

  :global(.footer-admin-link:hover) {
    color: var(--color-accent);
    border-color: var(--color-accent);
  }

  @media (max-width: 780px) {
    .footer-top {
      grid-template-columns: 1fr;
      gap: 36px;
    }

    .footer-bottom {
      flex-direction: column;
      align-items: flex-start;
      gap: 14px;
    }
  }
</style>
