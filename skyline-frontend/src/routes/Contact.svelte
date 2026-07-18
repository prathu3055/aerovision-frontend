<script>
  import { onMount } from 'svelte';
  import Icon from '../lib/components/Icon.svelte';
  import Loader from '../lib/components/Loader.svelte';
  import { getSettings } from '../lib/api/settings.js';
  import { submitMessage } from '../lib/api/messages.js';

  let settings = null;
  let loading = true;
  let submitting = false;
  let submitted = false;
  let errorMessage = '';

  let form = {
    name: '',
    email: '',
    phone: '',
    projectType: 'Aerial Cinematography',
    message: ''
  };

  const projectTypes = [
    'Aerial Cinematography',
    'Aerial Photography',
    'Mapping & Survey',
    'Post-Production',
    'Something Else'
  ];

  onMount(async () => {
    settings = await getSettings();
    loading = false;
  });

  async function handleSubmit(event) {
    event.preventDefault();
    errorMessage = '';

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      errorMessage = 'Please fill in your name, email and a short message.';
      return;
    }

    submitting = true;
    try {
      await submitMessage(form);
      submitted = true;
    } catch (err) {
      errorMessage = 'Something went wrong sending that — please try again.';
    } finally {
      submitting = false;
    }
  }

  function sendAnother() {
    submitted = false;
    form = { name: '', email: '', phone: '', projectType: projectTypes[0], message: '' };
  }
</script>

<svelte:head>
  <title>Contact — Skyline Aerials</title>
</svelte:head>

<section class="page-header">
  <div class="container">
    <span class="eyebrow">Contact</span>
    <h1>Let's plan the flight</h1>
    <p>Tell us about the shoot — location, dates and what you're trying to capture — and we'll follow up with availability and a quote.</p>
  </div>
</section>

{#if loading}
  <div class="page-loader"><Loader label="Loading" /></div>
{:else}
  <section class="section contact-section">
    <div class="container contact-grid">
      <div class="contact-info">
        <div class="info-row">
          <Icon name="mail" size={18} />
          <div>
            <span class="info-label">Email</span>
            <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
          </div>
        </div>
        <div class="info-row">
          <Icon name="phone" size={18} />
          <div>
            <span class="info-label">Phone</span>
            <a href={`tel:${settings.contactPhone.replace(/[^0-9+]/g, '')}`}>{settings.contactPhone}</a>
          </div>
        </div>
        <div class="info-row">
          <Icon name="pin" size={18} />
          <div>
            <span class="info-label">Studio</span>
            <span>{settings.address}</span>
          </div>
        </div>
        <div class="info-row">
          <Icon name="clock" size={18} />
          <div>
            <span class="info-label">Hours</span>
            <span>{settings.officeHours}</span>
          </div>
        </div>
      </div>

      <div class="contact-form-wrap card">
        {#if submitted}
          <div class="success-state">
            <div class="success-icon"><Icon name="check" size={22} /></div>
            <h2>Message sent</h2>
            <p>Thanks — a member of the crew will follow up within one business day.</p>
            <button class="btn btn-ghost" on:click={sendAnother}>Send Another Message</button>
          </div>
        {:else}
          <form on:submit={handleSubmit} novalidate>
            <div class="form-row two-col">
              <label>
                <span>Name</span>
                <input type="text" bind:value={form.name} placeholder="Full name" autocomplete="name" required />
              </label>
              <label>
                <span>Email</span>
                <input type="email" bind:value={form.email} placeholder="you@example.com" autocomplete="email" required />
              </label>
            </div>
            <div class="form-row two-col">
              <label>
                <span>Phone <em>(optional)</em></span>
                <input type="tel" bind:value={form.phone} placeholder="(555) 000-0000" autocomplete="tel" />
              </label>
              <label>
                <span>Project Type</span>
                <select bind:value={form.projectType}>
                  {#each projectTypes as type}
                    <option value={type}>{type}</option>
                  {/each}
                </select>
              </label>
            </div>
            <label>
              <span>Message</span>
              <textarea rows="5" bind:value={form.message} placeholder="Tell us about the shoot — location, dates, what you'd like captured." required></textarea>
            </label>

            {#if errorMessage}
              <p class="form-error">{errorMessage}</p>
            {/if}

            <button class="btn btn-primary submit-btn" type="submit" disabled={submitting}>
              {submitting ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        {/if}
      </div>
    </div>
  </section>
{/if}

<style>
  .page-header {
    padding: 160px 0 64px;
    background: var(--color-bg-alt);
    border-bottom: 1px solid var(--color-border);
  }

  .page-header h1 {
    font-size: clamp(36px, 5vw, 54px);
    margin: 16px 0 20px;
  }

  .page-header p {
    max-width: 560px;
    color: var(--color-text-muted);
    font-size: 16px;
    line-height: 1.7;
  }

  .page-loader {
    min-height: 40vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .contact-grid {
    display: grid;
    grid-template-columns: 1fr 1.6fr;
    gap: 56px;
  }

  .contact-info {
    display: flex;
    flex-direction: column;
    gap: 28px;
  }

  .info-row {
    display: flex;
    gap: 16px;
    align-items: flex-start;
    color: var(--color-text-muted);
  }

  .info-row :global(svg) {
    color: var(--color-accent);
    margin-top: 3px;
    flex-shrink: 0;
  }

  .info-row div {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .info-label {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-text-dim);
  }

  .info-row a {
    color: var(--color-text);
    font-size: 15px;
  }

  .info-row a:hover {
    color: var(--color-accent);
  }

  .contact-form-wrap {
    padding: 40px;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .form-row.two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 13.5px;
    color: var(--color-text-muted);
  }

  label em {
    font-style: normal;
    color: var(--color-text-dim);
  }

  input,
  select,
  textarea {
    background: var(--color-bg);
    border: 1px solid var(--color-border-strong);
    border-radius: var(--radius-sm);
    padding: 12px 14px;
    color: var(--color-text);
    resize: vertical;
  }

  input:focus,
  select:focus,
  textarea:focus {
    outline: none;
    border-color: var(--color-accent);
  }

  .submit-btn {
    align-self: flex-start;
    margin-top: 4px;
  }

  .form-error {
    color: var(--color-danger);
    font-size: 13.5px;
  }

  .success-state {
    text-align: center;
    padding: 30px 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .success-icon {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: rgba(107, 163, 104, 0.15);
    color: var(--color-success);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 8px;
  }

  .success-state h2 {
    font-size: 22px;
  }

  .success-state p {
    color: var(--color-text-muted);
    font-size: 14.5px;
    margin-bottom: 12px;
    max-width: 360px;
  }

  @media (max-width: 900px) {
    .contact-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 560px) {
    .form-row.two-col {
      grid-template-columns: 1fr;
    }
    .contact-form-wrap {
      padding: 26px;
    }
    .page-header {
      padding-top: 130px;
    }
  }
</style>
