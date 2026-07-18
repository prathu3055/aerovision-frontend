<script>
  import { toastStore } from '../stores/toast.js';
  import Icon from './Icon.svelte';
</script>

<div class="toast-host" aria-live="polite">
  {#each $toastStore as toast (toast.id)}
    <div class="toast toast-{toast.type}">
      <Icon name={toast.type === 'error' ? 'close' : 'check'} size={15} />
      <span>{toast.message}</span>
      <button aria-label="Dismiss" on:click={() => toastStore.dismiss(toast.id)}>
        <Icon name="close" size={13} />
      </button>
    </div>
  {/each}
</div>

<style>
  .toast-host {
    position: fixed;
    bottom: 24px;
    right: 24px;
    z-index: 999;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .toast {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    border-radius: var(--radius-md);
    background: var(--color-surface);
    border: 1px solid var(--color-border-strong);
    box-shadow: var(--shadow-card);
    font-size: 13.5px;
    min-width: 240px;
    max-width: 340px;
  }

  .toast-success {
    color: var(--color-text);
  }

  .toast-success :global(svg:first-child) {
    color: var(--color-success);
  }

  .toast-error :global(svg:first-child) {
    color: var(--color-danger);
  }

  .toast button {
    margin-left: auto;
    background: none;
    border: none;
    color: var(--color-text-dim);
    display: flex;
  }

  @media (max-width: 480px) {
    .toast-host {
      left: 16px;
      right: 16px;
      bottom: 16px;
    }
    .toast {
      max-width: none;
    }
  }
</style>
