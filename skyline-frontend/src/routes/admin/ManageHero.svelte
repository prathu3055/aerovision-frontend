<script>
  import { onMount } from 'svelte';
  import AdminLayout from '../../lib/components/AdminLayout.svelte';
  import Icon from '../../lib/components/Icon.svelte';
  import Loader from '../../lib/components/Loader.svelte';
  import { getSettings, updateSettings } from '../../lib/api/settings.js';
  import { toastStore } from '../../lib/stores/toast.js';

  let settings = null;
  let loading = true;
  let saving = false;

  onMount(async () => {
    settings = await getSettings();
    loading = false;
  });

  function addStat() {
    settings.stats = [...settings.stats, { label: 'New Stat', value: '0' }];
  }

  function removeStat(index) {
    settings.stats = settings.stats.filter((_, i) => i !== index);
  }

  async function handleSave() {
    saving = true;
    try {
      settings = await updateSettings(settings);
      toastStore.success('Homepage hero updated.');
    } catch {
      toastStore.error('Could not save changes.');
    } finally {
      saving = false;
    }
  }
</script>

<AdminLayout title="Homepage Hero">
  {#if loading}
    <Loader label="Loading" />
  {:else}
    <form class="card form-card" on:submit|preventDefault={handleSave}>
      <div class="field">
        <label for="heroEyebrow">Eyebrow Label</label>
        <input id="heroEyebrow" type="text" bind:value={settings.heroEyebrow} />
      </div>

      <div class="field">
        <label for="heroHeadline">Headline <span class="hint">(use a new line for each line break)</span></label>
        <textarea id="heroHeadline" rows="3" bind:value={settings.heroHeadline}></textarea>
      </div>

      <div class="field">
        <label for="heroSubheadline">Subheadline</label>
        <textarea id="heroSubheadline" rows="3" bind:value={settings.heroSubheadline}></textarea>
      </div>

      <div class="field">
        <label for="heroImage">Hero Image URL</label>
        <input id="heroImage" type="text" bind:value={settings.heroImage} />
        {#if settings.heroImage}
          <img class="preview" src={settings.heroImage} alt="Hero preview" />
        {/if}
      </div>

      <div class="field-row">
        <div class="field">
          <label for="primaryLabel">Primary Button Label</label>
          <input id="primaryLabel" type="text" bind:value={settings.heroPrimaryCtaLabel} />
        </div>
        <div class="field">
          <label for="primaryLink">Primary Button Link</label>
          <input id="primaryLink" type="text" bind:value={settings.heroPrimaryCtaLink} />
        </div>
      </div>

      <div class="field-row">
        <div class="field">
          <label for="secondaryLabel">Secondary Button Label</label>
          <input id="secondaryLabel" type="text" bind:value={settings.heroSecondaryCtaLabel} />
        </div>
        <div class="field">
          <label for="secondaryLink">Secondary Button Link</label>
          <input id="secondaryLink" type="text" bind:value={settings.heroSecondaryCtaLink} />
        </div>
      </div>

      <div class="field-row">
        <div class="field">
          <label for="telAlt">Telemetry — Altitude</label>
          <input id="telAlt" type="text" bind:value={settings.heroTelemetry.altitude} />
        </div>
        <div class="field">
          <label for="telPos">Telemetry — Coordinates</label>
          <input id="telPos" type="text" bind:value={settings.heroTelemetry.coordinates} />
        </div>
      </div>

      <div class="field">
        <div class="field-header">
          <label>Homepage Stats</label>
          <button type="button" class="btn btn-ghost btn-sm" on:click={addStat}>
            <Icon name="plus" size={14} /> Add Stat
          </button>
        </div>
        <div class="stats-editor">
          {#each settings.stats as stat, i}
            <div class="stat-row">
              <input type="text" bind:value={stat.value} placeholder="Value" />
              <input type="text" bind:value={stat.label} placeholder="Label" />
              <button type="button" class="icon-btn" aria-label="Remove stat" on:click={() => removeStat(i)}>
                <Icon name="trash" size={15} />
              </button>
            </div>
          {/each}
        </div>
      </div>

      <button class="btn btn-primary" type="submit" disabled={saving}>
        {saving ? 'Saving…' : 'Save Changes'}
      </button>
    </form>
  {/if}
</AdminLayout>

<style>
  .form-card {
    padding: 32px;
    display: flex;
    flex-direction: column;
    gap: 24px;
    max-width: 720px;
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

  .field-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  label {
    font-size: 13px;
    color: var(--color-text-muted);
    font-family: var(--font-mono);
    letter-spacing: 0.02em;
  }

  .hint {
    color: var(--color-text-dim);
    font-weight: 400;
  }

  input,
  textarea {
    background: var(--color-bg);
    border: 1px solid var(--color-border-strong);
    border-radius: var(--radius-sm);
    padding: 11px 13px;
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
    max-height: 180px;
    width: 100%;
    object-fit: cover;
    border: 1px solid var(--color-border);
  }

  .stats-editor {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .stat-row {
    display: grid;
    grid-template-columns: 100px 1fr 36px;
    gap: 10px;
    align-items: center;
  }

  .icon-btn {
    background: none;
    border: 1px solid var(--color-border-strong);
    border-radius: var(--radius-sm);
    color: var(--color-text-dim);
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .icon-btn:hover {
    color: var(--color-danger);
    border-color: var(--color-danger);
  }

  .btn-sm {
    padding: 8px 14px;
    font-size: 11px;
  }

  @media (max-width: 640px) {
    .field-row {
      grid-template-columns: 1fr;
    }
  }
</style>
