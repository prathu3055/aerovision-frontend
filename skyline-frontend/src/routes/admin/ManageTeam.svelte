<script>
  import { onMount } from 'svelte';
  import AdminLayout from '../../lib/components/AdminLayout.svelte';
  import Icon from '../../lib/components/Icon.svelte';
  import Loader from '../../lib/components/Loader.svelte';
  import {
    getTeamMembers,
    createTeamMember,
    updateTeamMember,
    deleteTeamMember
  } from '../../lib/api/team.js';
  import { toastStore } from '../../lib/stores/toast.js';

  const emptyMember = () => ({
    name: '',
    role: '',
    bio: '',
    photo: '',
    order: 99
  });

  let items = [];
  let loading = true;
  let editing = null;
  let saving = false;

  onMount(load);

  async function load() {
    loading = true;
    items = await getTeamMembers();
    loading = false;
  }

  function openNew() {
    editing = emptyMember();
  }

  function openEdit(item) {
    editing = { ...item };
  }

  function closeForm() {
    editing = null;
  }

  async function handleSave(event) {
    event.preventDefault();
    if (!editing.name.trim()) {
      toastStore.error('Give the team member a name first.');
      return;
    }
    saving = true;
    try {
      if (editing._id) {
        await updateTeamMember(editing._id, editing);
      } else {
        await createTeamMember(editing);
      }
      toastStore.success('Team member saved.');
      editing = null;
      await load();
    } catch {
      toastStore.error('Could not save this team member.');
    } finally {
      saving = false;
    }
  }

  async function handleDelete(item) {
    if (!confirm(`Remove "${item.name}" from the team page?`)) return;
    try {
      await deleteTeamMember(item._id);
      toastStore.success('Team member removed.');
      await load();
    } catch {
      toastStore.error('Could not remove this team member.');
    }
  }
</script>

<AdminLayout title="Team">
  <div class="toolbar">
    <p class="toolbar-hint">These profiles appear in the crew section of the About page.</p>
    <button class="btn btn-primary" on:click={openNew}>
      <Icon name="plus" size={15} /> Add Team Member
    </button>
  </div>

  {#if loading}
    <Loader label="Loading team" />
  {:else if items.length === 0}
    <p class="empty">No team members yet — add your first one.</p>
  {:else}
    <div class="admin-grid">
      {#each items as item}
        <div class="admin-card card">
          <img class="photo" src={item.photo} alt={item.name} loading="lazy" />
          <div class="admin-card-body">
            <span class="admin-card-title">{item.name}</span>
            <span class="admin-card-meta">{item.role}</span>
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
      <h2>{editing._id ? 'Edit Team Member' : 'Add Team Member'}</h2>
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
      <div class="field">
        <label for="photo">Photo URL</label>
        <input id="photo" type="text" bind:value={editing.photo} />
        {#if editing.photo}
          <img class="preview" src={editing.photo} alt="Preview" />
        {/if}
      </div>
      <div class="field">
        <label for="bio">Bio</label>
        <textarea id="bio" rows="3" bind:value={editing.bio}></textarea>
      </div>
      <div class="field">
        <label for="order">Display Order</label>
        <input id="order" type="number" bind:value={editing.order} />
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" on:click={closeForm}>Cancel</button>
        <button type="submit" class="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save Team Member'}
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

  .admin-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
  }

  .admin-card {
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .photo {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
  }

  .admin-card-body {
    padding: 14px 14px 4px;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .admin-card-title {
    font-size: 14px;
    font-weight: 600;
  }

  .admin-card-meta {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--color-text-dim);
  }

  .admin-card-actions {
    display: flex;
    gap: 8px;
    padding: 14px;
  }

  .btn-sm {
    padding: 7px 10px;
    font-size: 10.5px;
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
    max-width: 480px;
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

  .preview {
    margin-top: 10px;
    border-radius: var(--radius-md);
    max-height: 140px;
    width: 100%;
    object-fit: cover;
    border: 1px solid var(--color-border);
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
