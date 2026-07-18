<script>
  import { onMount } from 'svelte';
  import AdminLayout from '../../lib/components/AdminLayout.svelte';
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

  async function handleSave(event) {
    event.preventDefault();
    saving = true;
    try {
      settings = await updateSettings(settings);
      toastStore.success('Site settings updated.');
    } catch {
      toastStore.error('Could not save settings.');
    } finally {
      saving = false;
    }
  }
</script>

<AdminLayout title="Site Settings">
  {#if loading}
    <Loader label="Loading" />
  {:else}
    <form class="card form-card" on:submit={handleSave}>
      <h2 class="section-label">Studio Identity</h2>
      <div class="field-row">
        <div class="field">
          <label for="siteName">Site Name</label>
          <input id="siteName" type="text" bind:value={settings.siteName} />
        </div>
        <div class="field">
          <label for="tagline">Tagline</label>
          <input id="tagline" type="text" bind:value={settings.tagline} />
        </div>
      </div>

      <h2 class="section-label">Contact Details</h2>
      <div class="field-row">
        <div class="field">
          <label for="contactEmail">Contact Email</label>
          <input id="contactEmail" type="email" bind:value={settings.contactEmail} />
        </div>
        <div class="field">
          <label for="contactPhone">Contact Phone</label>
          <input id="contactPhone" type="text" bind:value={settings.contactPhone} />
        </div>
      </div>
      <div class="field">
        <label for="address">Studio Address</label>
        <input id="address" type="text" bind:value={settings.address} />
      </div>
      <div class="field">
        <label for="officeHours">Office Hours</label>
        <input id="officeHours" type="text" bind:value={settings.officeHours} />
      </div>

      <h2 class="section-label">Social Links</h2>
      <div class="field-row">
        <div class="field">
          <label for="instagram">Instagram URL</label>
          <input id="instagram" type="text" bind:value={settings.socialLinks.instagram} />
        </div>
        <div class="field">
          <label for="youtube">YouTube URL</label>
          <input id="youtube" type="text" bind:value={settings.socialLinks.youtube} />
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="linkedin">LinkedIn URL</label>
          <input id="linkedin" type="text" bind:value={settings.socialLinks.linkedin} />
        </div>
        <div class="field">
          <label for="twitter">Twitter / X URL</label>
          <input id="twitter" type="text" bind:value={settings.socialLinks.twitter} />
        </div>
      </div>

      <h2 class="section-label">Footer</h2>
      <div class="field">
        <label for="footerNote">Footer Note</label>
        <input id="footerNote" type="text" bind:value={settings.footerNote} />
      </div>

      <button class="btn btn-primary" type="submit" disabled={saving}>
        {saving ? 'Saving…' : 'Save Settings'}
      </button>
    </form>
  {/if}
</AdminLayout>

<style>
  .form-card {
    padding: 32px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    max-width: 720px;
  }

  .section-label {
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-accent);
    margin-top: 10px;
    padding-top: 16px;
    border-top: 1px solid var(--color-border);
  }

  .form-card > .section-label:first-child {
    margin-top: 0;
    padding-top: 0;
    border-top: none;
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
    font-size: 13px;
    color: var(--color-text-muted);
    font-family: var(--font-mono);
  }

  input {
    background: var(--color-bg);
    border: 1px solid var(--color-border-strong);
    border-radius: var(--radius-sm);
    padding: 11px 13px;
    color: var(--color-text);
    font-family: var(--font-body);
  }

  input:focus {
    outline: none;
    border-color: var(--color-accent);
  }

  @media (max-width: 640px) {
    .field-row {
      grid-template-columns: 1fr;
    }
  }
</style>
