<script>
  import { onMount } from 'svelte';
  import AdminLayout from '../../lib/components/AdminLayout.svelte';
  import Icon from '../../lib/components/Icon.svelte';
  import Loader from '../../lib/components/Loader.svelte';
  import {
    getPortfolioItems,
    createPortfolioItem,
    updatePortfolioItem,
    deletePortfolioItem
  } from '../../lib/api/portfolio.js';
  import { toastStore } from '../../lib/stores/toast.js';

  const emptyProject = () => ({
    title: '',
    slug: '',
    category: 'City Skylines',
    coverImage: '',
    images: [],
    client: '',
    location: '',
    year: new Date().getFullYear().toString(),
    description: '',
    featured: false,
    order: 99
  });

  let items = [];
  let loading = true;
  let editing = null;
  let imagesText = '';
  let saving = false;

  onMount(load);

  async function load() {
    loading = true;
    items = await getPortfolioItems();
    loading = false;
  }

  function openNew() {
    editing = emptyProject();
    imagesText = '';
  }

  function openEdit(item) {
    editing = { ...item };
    imagesText = (item.images || []).join('\n');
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
      toastStore.error('Give the project a title first.');
      return;
    }
    saving = true;
    const images = imagesText.split('\n').map((s) => s.trim()).filter(Boolean);
    const payload = {
      ...editing,
      slug: editing.slug?.trim() || slugify(editing.title),
      images: images.length ? images : editing.coverImage ? [editing.coverImage] : []
    };
    try {
      if (payload._id) {
        await updatePortfolioItem(payload._id, payload);
      } else {
        await createPortfolioItem(payload);
      }
      toastStore.success('Project saved.');
      editing = null;
      await load();
    } catch {
      toastStore.error('Could not save this project.');
    } finally {
      saving = false;
    }
  }

  async function handleDelete(item) {
    if (!confirm(`Delete "${item.title}"? This can't be undone.`)) return;
    try {
      await deletePortfolioItem(item._id);
      toastStore.success('Project deleted.');
      await load();
    } catch {
      toastStore.error('Could not delete this project.');
    }
  }
</script>

<AdminLayout title="Portfolio">
  <div class="toolbar">
    <p class="toolbar-hint">Projects shown here appear on the Portfolio page and, if featured, on the homepage.</p>
    <button class="btn btn-primary" on:click={openNew}>
      <Icon name="plus" size={15} /> Add Project
    </button>
  </div>

  {#if loading}
    <Loader label="Loading portfolio" />
  {:else if items.length === 0}
    <p class="empty">No projects yet — add your first one.</p>
  {:else}
    <div class="admin-grid">
      {#each items as item}
        <div class="admin-card card">
          <div class="admin-card-media">
            <img src={item.coverImage} alt={item.title} loading="lazy" />
            {#if item.featured}<span class="tag featured-tag">Featured</span>{/if}
          </div>
          <div class="admin-card-body">
            <span class="admin-card-title">{item.title}</span>
            <span class="admin-card-meta">{item.category} &middot; {item.year}</span>
          </div>
          <div class="admin-card-actions">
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
      <h2>{editing._id ? 'Edit Project' : 'Add Project'}</h2>
      <button class="icon-btn" aria-label="Close" on:click={closeForm}><Icon name="close" size={16} /></button>
    </div>
    <form on:submit={handleSave}>
      <div class="field">
        <label for="title">Title</label>
        <input id="title" type="text" bind:value={editing.title} required />
      </div>
      <div class="field-row">
        <div class="field">
          <label for="category">Category</label>
          <input id="category" type="text" bind:value={editing.category} />
        </div>
        <div class="field">
          <label for="year">Year</label>
          <input id="year" type="text" bind:value={editing.year} />
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="client">Client</label>
          <input id="client" type="text" bind:value={editing.client} />
        </div>
        <div class="field">
          <label for="location">Location</label>
          <input id="location" type="text" bind:value={editing.location} />
        </div>
      </div>
      <div class="field">
        <label for="coverImage">Cover Image URL</label>
        <input id="coverImage" type="text" bind:value={editing.coverImage} />
        {#if editing.coverImage}
          <img class="preview" src={editing.coverImage} alt="Cover preview" />
        {/if}
      </div>
      <div class="field">
        <label for="images">Gallery Image URLs <span class="hint">(one per line)</span></label>
        <textarea id="images" rows="3" bind:value={imagesText}></textarea>
      </div>
      <div class="field">
        <label for="description">Description</label>
        <textarea id="description" rows="3" bind:value={editing.description}></textarea>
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
          {saving ? 'Saving…' : 'Save Project'}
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
    max-width: 480px;
  }

  .empty {
    color: var(--color-text-dim);
    font-family: var(--font-mono);
    font-size: 13px;
    padding: 40px 0;
  }

  .admin-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
  }

  .admin-card {
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .admin-card-media {
    position: relative;
    aspect-ratio: 4/3;
  }

  .admin-card-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .featured-tag {
    position: absolute;
    top: 10px;
    right: 10px;
    background: rgba(10, 13, 18, 0.75);
  }

  .admin-card-body {
    padding: 14px 16px 4px;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .admin-card-title {
    font-size: 14.5px;
    font-weight: 600;
  }

  .admin-card-meta {
    font-family: var(--font-mono);
    font-size: 11.5px;
    color: var(--color-text-dim);
  }

  .admin-card-actions {
    display: flex;
    gap: 8px;
    padding: 14px 16px 16px;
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
    max-width: 560px;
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

  .preview {
    margin-top: 10px;
    border-radius: var(--radius-md);
    max-height: 140px;
    width: 100%;
    object-fit: cover;
    border: 1px solid var(--color-border);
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

  @media (max-width: 900px) {
    .admin-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 560px) {
    .admin-grid {
      grid-template-columns: 1fr;
    }
    .field-row {
      grid-template-columns: 1fr;
    }
  }
</style>
