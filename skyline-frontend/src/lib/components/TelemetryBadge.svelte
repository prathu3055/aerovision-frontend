<script>
  export let altitude = '1,240 FT';
  export let coordinates = "37.7749\u00b0 N, 122.4194\u00b0 W";
  export let status = 'REC';
</script>

<div class="telemetry" role="img" aria-label="Flight telemetry readout, decorative">
  <div class="telemetry-row telemetry-status">
    <span class="rec-dot" aria-hidden="true"></span>
    <span>{status}</span>
  </div>
  <div class="telemetry-row">
    <span class="telemetry-label">ALT</span>
    <span>{altitude}</span>
  </div>
  <div class="telemetry-row">
    <span class="telemetry-label">POS</span>
    <span>{coordinates}</span>
  </div>
</div>

<style>
  .telemetry {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--color-text-muted);
    background: rgba(10, 13, 18, 0.55);
    border: 1px solid var(--color-border-strong);
    backdrop-filter: blur(6px);
    border-radius: var(--radius-md);
    padding: 14px 16px;
    display: inline-flex;
    flex-direction: column;
    gap: 8px;
    min-width: 220px;
  }

  .telemetry-row {
    display: flex;
    align-items: center;
    gap: 10px;
    letter-spacing: 0.04em;
  }

  .telemetry-status {
    color: var(--color-accent);
    letter-spacing: 0.12em;
  }

  .telemetry-label {
    color: var(--color-text-dim);
    width: 30px;
    flex-shrink: 0;
  }

  .rec-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--color-accent);
    box-shadow: 0 0 8px var(--color-accent-glow);
    animation: pulse 1.8s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.35; }
  }

  @media (prefers-reduced-motion: reduce) {
    .rec-dot {
      animation: none;
    }
  }
</style>
