<script>
  export let label = 'Loading';
</script>

<div class="loader" role="status">
  <span class="loader-spinner" aria-hidden="true"></span>
  <span class="loader-label">{label}&hellip;</span>
</div>

<style>
  .loader {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 48px 0;
    color: var(--color-text-dim);
    font-family: var(--font-mono);
    font-size: 12.5px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    justify-content: center;
  }

  .loader-spinner {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 2px solid var(--color-border-strong);
    border-top-color: var(--color-accent);
    animation: spin 750ms linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  @media (prefers-reduced-motion: reduce) {
    .loader-spinner {
      animation: none;
    }
  }
</style>
