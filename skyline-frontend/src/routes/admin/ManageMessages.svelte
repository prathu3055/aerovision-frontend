<script>
  import { onMount } from 'svelte';
  import AdminLayout from '../../lib/components/AdminLayout.svelte';
  import Icon from '../../lib/components/Icon.svelte';
  import Loader from '../../lib/components/Loader.svelte';
  import { getMessages, updateMessageStatus, deleteMessage } from '../../lib/api/messages.js';
  import { toastStore } from '../../lib/stores/toast.js';

  let messages = [];
  let loading = true;
  let openId = null;

  onMount(load);

  async function load() {
    loading = true;
    messages = await getMessages();
    loading = false;
  }

  function formatDate(iso) {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  }

  async function toggleOpen(message) {
    openId = openId === message._id ? null : message._id;
    if (message.status === 'new') {
      await updateMessageStatus(message._id, 'read');
      await load();
    }
  }

  async function handleDelete(message) {
    if (!confirm(`Delete this message from ${message.name}?`)) return;
    try {
      await deleteMessage(message._id);
      toastStore.success('Message deleted.');
      await load();
    } catch {
      toastStore.error('Could not delete this message.');
    }
  }
</script>

<AdminLayout title="Messages">
  <p class="toolbar-hint">Submissions from the Contact page land here.</p>

  {#if loading}
    <Loader label="Loading messages" />
  {:else if messages.length === 0}
    <p class="empty">No messages yet.</p>
  {:else}
    <div class="admin-list">
      {#each messages as message (message._id)}
        <div class="message-row card" class:is-open={openId === message._id}>
          <button class="message-summary" on:click={() => toggleOpen(message)}>
            {#if message.status === 'new'}
              <span class="new-dot" aria-label="New"></span>
            {:else}
              <span class="new-dot read" aria-hidden="true"></span>
            {/if}
            <div class="message-summary-body">
              <span class="message-name">{message.name}</span>
              <span class="message-preview">{message.projectType} &middot; {message.email}</span>
            </div>
            <span class="message-date">{formatDate(message.createdAt)}</span>
          </button>

          {#if openId === message._id}
            <div class="message-detail">
              <p>{message.message}</p>
              <div class="message-detail-meta">
                {#if message.phone}<span>{message.phone}</span>{/if}
                <a href={`mailto:${message.email}`} class="btn btn-ghost btn-sm">
                  <Icon name="mail" size={13} /> Reply By Email
                </a>
                <button class="btn btn-danger btn-sm" on:click={() => handleDelete(message)}>
                  <Icon name="trash" size={13} /> Delete
                </button>
              </div>
            </div>
          {/if}
        </div>
      {/each}
    </div>
  {/if}
</AdminLayout>

<style>
  .toolbar-hint {
    color: var(--color-text-dim);
    font-size: 13px;
    margin-bottom: 24px;
  }

  .empty {
    color: var(--color-text-dim);
    font-family: var(--font-mono);
    font-size: 13px;
    padding: 40px 0;
  }

  .admin-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .message-row {
    overflow: hidden;
  }

  .message-summary {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px 18px;
    background: none;
    border: none;
    text-align: left;
    color: var(--color-text);
  }

  .new-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--color-accent);
    box-shadow: 0 0 8px var(--color-accent-glow);
    flex-shrink: 0;
  }

  .new-dot.read {
    background: var(--color-border-strong);
    box-shadow: none;
  }

  .message-summary-body {
    display: flex;
    flex-direction: column;
    gap: 3px;
    flex-grow: 1;
    min-width: 0;
  }

  .message-name {
    font-size: 14.5px;
    font-weight: 600;
  }

  .message-preview {
    font-size: 12.5px;
    color: var(--color-text-dim);
  }

  .message-date {
    font-family: var(--font-mono);
    font-size: 11.5px;
    color: var(--color-text-dim);
    flex-shrink: 0;
  }

  .message-detail {
    padding: 0 18px 20px 42px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .message-detail p {
    font-size: 14px;
    line-height: 1.7;
    color: var(--color-text-muted);
  }

  .message-detail-meta {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  .message-detail-meta span {
    font-family: var(--font-mono);
    font-size: 12.5px;
    color: var(--color-text-dim);
  }

  .btn-sm {
    padding: 7px 12px;
    font-size: 11px;
  }
</style>
