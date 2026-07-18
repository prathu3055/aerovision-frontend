<script>
  import { onMount } from 'svelte';
  import AdminLayout from '../../lib/components/AdminLayout.svelte';
  import Icon from '../../lib/components/Icon.svelte';
  import Loader from '../../lib/components/Loader.svelte';
  import {
    getServices,
    createService,
    updateService,
    deleteService
  } from '../../lib/api/services.js';
  import { toastStore } from '../../lib/stores/toast.js';

  const emptyService = () => ({
    title: '',
    slug: '',
    icon: 'camera',
    description: '',
    deliverables: [],
    order: 99,
    featured: false
  });

  const iconOptions = ['film', 'camera', 'map', 'edit'];

  let services = [];
  let loading = true;
  let editing = null; // null = closed, object = editing/creating
  let deliverablesText = '';
  let saving = false;

  onMount(load);

  async function load() {
    loading = true;
    services = await getServices();
    loading = false;
  }

  function openNew() {
    editing = emptyService();
    deliverablesText = '';
  }

  function openEdit(service) {
    editing = { ...service };
    deliverablesText = (service.deliverables || []).join('\n');
  }

  function closeForm() {
    editing = null;
  }

  function slugify(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  async function handleSave(event) {
    event.preventDefault();
    if (!editing.title.trim()) {
      toastStore.error('Give the service a title first.');
      return;
    }
    saving = true;
    const payload = {
      ...editing,
      slug: editing.slug?.trim() || slugify(editing.title),
      deliverables: deliverablesText.split('\n').map((s) => s.trim()).filter(Boolean)
    };
    try {
      if (payload._id) {
        await updateService(payload._id, payload);
      } else {
        await createService(payload);
      }
      toastStore.success('Service saved.');
      editing = null;
      await load();
    } catch {
      toastStore.error('Could not save this service.');
    } finally {
      saving = false;
    }
  }

  async function handleDelete(service) {
    if (!confirm(`Delete "${service.title}"? This can't be undone.`)) return;
    try {
      await deleteService(service._id);
      toastStore.success('Service deleted.');
      await load();
    } catch {
      toastStore.error('Could not delete this service.');
    }
  }
</script>

<AdminLayout title="Services">
  <div class="toolbar">
    <p class="toolbar-hint">These cards power both the homepage preview and the full Services page.</p>
    <button class="btn btn-primary" on:click={openNew}>
      <Icon name="plus" size={15} /> Add Service
    </button>
  </div>

  {#if loading}
    <Loader label="Loading services" />
  {:else if services.length === 0}
    <p class="empty">No services yet — add your first one.</p>
  {:else}
    <div class="admin-list">
      {#each services as service}
        <div class="admin-row card">
          <div class="admin-row-icon"><Icon name={service.icon} size={18} /></div>
          <div class="admin-row-body">
            <span class="admin-row-title">{service.title}</span>
            <span class="admin-row-desc">{service.description}</span>
          </div>
          {#if service.featured}
            <span class="tag">Featured</span>
          {/if}
          <div class="admin-row-actions">
            <button class="btn btn-ghost btn-sm" on:click={() => openEdit(service)}>
              <Icon name="edit" size={14} /> Edit
            </button>
            <button class="btn btn-danger btn-sm" on:click={() => handleDelete(service)}>
              <Icon name="trash" size={14} />
            </button>
          </div>
        </div>
      {/each}
    </div>
  {/if}
</AdminLayout>

{#if editing}
  <div class="modal-backdrop" on:click={closeForm}></div>
  <div class="modal card">
    <div class="modal-header">
      <h2>{editing._id ? 'Edit Service' : 'Add Service'}</h2>
      <button class="icon-btn" aria-label="Close" on:click={closeForm}><Icon name="close" size={16} /></button>
    </div>
    <form on:submit={handleSave}>
      <div class="field">
        <label for="title">Title</label>
        <input id="title" type="text" bind:value={editing.title} required />
      </div>
      <div class="field">
        <label for="icon">Icon</label>
        <select id="icon" bind:value={editing.icon}>
          {#each iconOptions as icon}
            <option value={icon}>{icon}</option>
          {/each}
        </select>
      </div>
      <div class="field">
        <label for="description">Description</label>
        <textarea id="description" rows="3" bind:value={editing.description}></textarea>
      </div>
      <div class="field">
        <label for="deliverables">Deliverables <span class="hint">(one per line)</span></label>
        <textarea id="deliverables" rows="3" bind:value={deliverablesText}></textarea>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="order">Display Order</label>
          <input id="order" type="number" bind:value={editing.order} />
        </div>
        <label class="checkbox-field">
          <input type="checkbox" bind:checked={editing.featured} />
          <span>Show on homepage</span>
        </label>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" on:click={closeForm}>Cancel</button>
        <button type="submit" class="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save Service'}
        </button>
      </div>
    </form>
  </div>
{/if}

<style>
  .toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
    gap: 16px;
  }

  .toolbar-hint {
    color: var(--color-text-dim);
    font-size: 13px;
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

  .admin-row {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 16px 18px;
  }

  .admin-row-icon {
    width: 38px;
    height: 38px;
    border-radius: var(--radius-md);
    background: rgba(232, 163, 61, 0.1);
    color: var(--color-accent);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .admin-row-body {
    display: flex;
    flex-direction: column;
    gap: 3px;
    flex-grow: 1;
    min-width: 0;
  }

  .admin-row-title {
    font-size: 14.5px;
    font-weight: 600;
  }

  .admin-row-desc {
    font-size: 13px;
    color: var(--color-text-dim);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .admin-row-actions {
    display: flex;
    gap: 8px;
    flex-shrink: 0;
  }

  .btn-sm {
    padding: 8px 12px;
    font-size: 11px;
  }

  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(6, 8, 11, 0.7);
    backdrop-filter: blur(2px);
    z-index: 200;
  }

  .modal {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    max-width: 540px;
    max-height: 86vh;
    overflow-y: auto;
    padding: 28px;
    z-index: 201;
  }

  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
  }

  .modal-header h2 {
    font-size: 19px;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .field-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    align-items: center;
  }

  label {
    font-size: 12.5px;
    color: var(--color-text-muted);
    font-family: var(--font-mono);
  }

  .hint {
    color: var(--color-text-dim);
  }

  input,
  select,
  textarea {
    background: var(--color-bg);
    border: 1px solid var(--color-border-strong);
    border-radius: var(--radius-sm);
    padding: 10px 12px;
    color: var(--color-text);
    font-family: var(--font-body);
    resize: vertical;
  }

  input:focus,
  select:focus,
  textarea:focus {
    outline: none;
    border-color: var(--color-accent);
  }

  .checkbox-field {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-direction: row;
    font-family: var(--font-body);
    color: var(--color-text-muted);
    font-size: 13.5px;
    margin-top: 18px;
  }

  .checkbox-field input {
    width: auto;
  }

  .icon-btn {
    background: none;
    border: 1px solid var(--color-border-strong);
    border-radius: var(--radius-sm);
    color: var(--color-text-dim);
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 6px;
  }

  @media (max-width: 560px) {
    .field-row {
      grid-template-columns: 1fr;
    }
  }
</style>
