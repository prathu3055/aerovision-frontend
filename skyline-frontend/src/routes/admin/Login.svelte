<script>
  import { onMount } from 'svelte';
  import Link from '../../lib/router/Link.svelte';
  import Icon from '../../lib/components/Icon.svelte';
  import { authStore } from '../../lib/stores/auth.js';
  import { navigate } from '../../lib/router/router.js';

  let email = '';
  let password = '';
  let error = '';
  let submitting = false;

  onMount(() => {
    if ($authStore.isAuthenticated) {
      navigate('/admin');
    }
  });

  async function handleSubmit(event) {
    event.preventDefault();
    error = '';
    submitting = true;
    try {
      await authStore.login(email, password);
      navigate('/admin');
    } catch (err) {
      error = err.message || 'Something went wrong. Please try again.';
    } finally {
      submitting = false;
    }
  }
</script>

<svelte:head>
  <title>Studio Access — Skyline Aerials</title>
</svelte:head>

<div class="login-screen">
  <div class="login-card card">
    <Link to="/" className="login-brand">
      <Icon name="film" size={20} />
      <span>Skyline</span>
    </Link>
    <span class="eyebrow">Studio Access</span>
    <h1>Sign in to the dashboard</h1>
    <p class="login-sub">Manage services, portfolio, testimonials and site content.</p>

    <form on:submit={handleSubmit}>
      <label>
        <span>Email</span>
        <input type="email" bind:value={email} placeholder="admin@skylineaerials.com" autocomplete="username" required />
      </label>
      <label>
        <span>Password</span>
        <input type="password" bind:value={password} placeholder="••••••••" autocomplete="current-password" required />
      </label>

      {#if error}
        <p class="login-error">{error}</p>
      {/if}

      <button class="btn btn-primary login-submit" type="submit" disabled={submitting}>
        {submitting ? 'Signing in…' : 'Sign In'}
      </button>
    </form>

    <p class="demo-hint">Demo credentials: <code>admin@skylineaerials.com</code> / <code>skyline2026</code></p>

    <Link to="/" className="back-to-site">
      <Icon name="arrow-left" size={14} /> Back to site
    </Link>
  </div>
</div>

<style>
  .login-screen {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background:
      radial-gradient(circle at 20% 10%, rgba(232, 163, 61, 0.08), transparent 55%),
      var(--color-bg);
  }

  .login-card {
    width: 100%;
    max-width: 420px;
    padding: 40px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  :global(.login-brand) {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--font-display);
    font-size: 19px;
    color: var(--color-text);
    margin-bottom: 24px;
    width: fit-content;
  }

  :global(.login-brand svg) {
    color: var(--color-accent);
  }

  .login-card h1 {
    font-size: 24px;
    margin: 10px 0 8px;
  }

  .login-sub {
    color: var(--color-text-muted);
    font-size: 14px;
    margin-bottom: 28px;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 13.5px;
    color: var(--color-text-muted);
  }

  input {
    background: var(--color-bg);
    border: 1px solid var(--color-border-strong);
    border-radius: var(--radius-sm);
    padding: 12px 14px;
    color: var(--color-text);
  }

  input:focus {
    outline: none;
    border-color: var(--color-accent);
  }

  .login-error {
    color: var(--color-danger);
    font-size: 13.5px;
  }

  .login-submit {
    margin-top: 4px;
    width: 100%;
  }

  .demo-hint {
    margin-top: 22px;
    font-size: 12px;
    color: var(--color-text-dim);
    line-height: 1.6;
  }

  .demo-hint code {
    background: var(--color-surface-hover);
    padding: 2px 5px;
    border-radius: 3px;
    font-family: var(--font-mono);
  }

  :global(.back-to-site) {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 20px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--color-text-dim);
    width: fit-content;
  }

  :global(.back-to-site:hover) {
    color: var(--color-accent);
  }
</style>
