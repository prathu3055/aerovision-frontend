<script>
  import Icon from './Icon.svelte';

  export let service;
  export let index = 0;
</script>

<article class="service-card card">
  <span class="service-index">{String(index + 1).padStart(2, '0')}</span>
  <div class="service-icon">
    <Icon name={service.icon} size={22} />
  </div>
  <h3 class="service-title">{service.title}</h3>
  <p class="service-desc">{service.description}</p>
  {#if service.deliverables?.length}
    <ul class="service-deliverables">
      {#each service.deliverables as item}
        <li><Icon name="check" size={13} /><span>{item}</span></li>
      {/each}
    </ul>
  {/if}
</article>

<style>
  .service-card {
    padding: 32px 28px;
    position: relative;
    transition: border-color var(--transition-fast), transform var(--transition-fast);
  }

  .service-card:hover {
    border-color: var(--color-border-strong);
    transform: translateY(-3px);
  }

  .service-index {
    position: absolute;
    top: 24px;
    right: 28px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--color-text-dim);
  }

  .service-icon {
    width: 44px;
    height: 44px;
    border-radius: var(--radius-md);
    background: rgba(232, 163, 61, 0.1);
    color: var(--color-accent);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20px;
  }

  .service-title {
    font-size: 20px;
    margin-bottom: 10px;
  }

  .service-desc {
    color: var(--color-text-muted);
    font-size: 14.5px;
    line-height: 1.6;
    margin-bottom: 18px;
  }

  .service-deliverables {
    list-style: none;
    margin: 0;
    padding: 16px 0 0;
    border-top: 1px solid var(--color-border);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .service-deliverables li {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--color-text-muted);
  }

  .service-deliverables :global(svg) {
    color: var(--color-accent);
    flex-shrink: 0;
  }
</style>
