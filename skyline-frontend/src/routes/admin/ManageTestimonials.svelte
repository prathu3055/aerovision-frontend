<script>
  import { onMount } from 'svelte';
  import AdminLayout from '../../lib/components/AdminLayout.svelte';
  import Icon from '../../lib/components/Icon.svelte';
  import Loader from '../../lib/components/Loader.svelte';
  import {
    getTestimonials,
    createTestimonial,
    updateTestimonial,
    deleteTestimonial
  } from '../../lib/api/testimonials.js';
  import { toastStore } from '../../lib/stores/toast.js';

  const emptyTestimonial = () => ({
    name: '',
    role: '',
    company: '',
    quote: '',
    avatar: '',
    rating: 5,
    order: 99
  });

  let items = [];
  let loading = true;
  let editing = null;
  let saving = false;

  onMount(load);

  async function load() {
    loading = true;
    items = await getTestimonials();
    loading = false;
  }

  function openNew() {
    editing = emptyTestimonial();
  }

  function openEdit(item) {
    editing = { ...item };
  }

  function closeForm() {
    editing = null;
  }

  async function handleSave(event) {
    event.preventDefault();
    if (!editing.name.trim() || !editing.quote.trim()) {
      toastStore.error('Add at least a name and a quote.');
      return;
    }
    saving = true;
    try {
      if (editing._id) {
        await updateTestimonial(editing._id, editing);
      } else {
        await createTestimonial(editing);
      }
      toastStore.success('Testimonial saved.');
      editing = null;
      await load();
    } catch {
      toastStore.error('Could not save this testimonial.');
    } finally {
      saving = false;
    }
  }

  async function handleDelete(item) {
    if (!confirm(`Delete the testimonial from "${item.name}"?`)) return;
    try {
      await deleteTestimonial(item._id);
      toastStore.success('Testimonial deleted.');
      await load();
    } catch {
      toastStore.error('Could not delete this testimonial.');
    }
  }
</script>

<AdminLayout title="Testimonials">
  <div class="toolbar">
    <p class="toolbar-hint">These appear in the client-report section on the homepage.</p>
    <button class="btn btn-primary" on:click={openNew}>
      <Icon name="plus" size={15} /> Add Testimonial
    </button>
  </div>

  {#if loading}
    <Loader label="Loading testimonials" />
  {:else if items.length === 0}
    <p class="empty">No testimonials yet — add your first one.</p>
  {:else}
    <div class="admin-list">
      {#each items as item}
        <div class="admin-row card">
          <img class="avatar" src={item.avatar} alt="" />
          <div class="admin-row-body">
            <span class="admin-row-title">{item.name} <span class="dim">— {item.role}, {item.company}</span></span>
            <span class="admin-row-desc">&ldquo;{item.quote}&rdquo;</span>
          </div>
          <div class="admin-row-actions">
            <button class="btn btn-ghost btn-sm" on:click={() => openEdit(item)}>
              <Icon name="edit" size={14} /> Edit
            </button>
            <button class="btn btn-danger btn-sm" on:click={() => handleDelete(item)}>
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
      <h2>{editing._id ? 'Edit Testimonial' : 'Add Testimonial'}</h2>
      <button class="icon-btn" aria-label="Close" on:click={closeForm}><Icon name="close" size={16} /></button>
    </div>
    <form on:submit={handleSave}>
      <div class="field-row">
        <div class="field">
          <label for="name">Name</label>
          <input id="name" type="text" bind:value={editing.name} required />
        </div>
        <div class="field">
          <label for="role">Role</label>
          <input id="role" type="text" bind:value={editing.role} />
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="company">Company</label>
          <input id="company" type="text" bind:value={editing.company} />
        </div>
        <div class="field">
          <label for="rating">Rating (1–5)</label>
          <input id="rating" type="number" min="1" max="5" bind:value={editing.rating} />
        </div>
      </div>
      <div class="field">
        <label for="avatar">Avatar Image URL</label>
        <input id="avatar" type="text" bind:value={editing.avatar} />
      </div>
      <div class="field">
        <label for="quote">Quote</label>
        <textarea id="quote" rows="4" bind:value={editing.quote} required></textarea>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" on:click={closeForm}>Cancel</button>
        <button type="submit" class="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save Testimonial'}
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

  .avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    object-fit: cover;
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
    font-size: 14px;
    font-weight: 600;
  }

  .dim {
    color: var(--color-text-dim);
    font-weight: 400;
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
    max-width: 520px;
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
  }

  label {
    font-size: 12.5px;
    color: var(--color-text-muted);
    font-family: var(--font-mono);
  }

  input,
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
  textarea:focus {
    outline: none;
    border-color: var(--color-accent);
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
