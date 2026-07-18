<script>
  import Link from '../lib/router/Link.svelte';
  import Icon from '../lib/components/Icon.svelte';
</script>

<svelte:head>
  <title>Page Not Found — Skyline Aerials</title>
</svelte:head>

<section class="not-found">
  <span class="eyebrow">404 / Off Course</span>
  <h1>This page flew out of range.</h1>
  <p>The page you're looking for doesn't exist, or the link's out of date.</p>
  <Link to="/" className="btn btn-primary">
    <Icon name="arrow-left" size={15} /> Back To Home
  </Link>
</section>

<style>
  .not-found {
    min-height: 70vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 18px;
    padding: 120px 20px;
  }

  .not-found h1 {
    font-size: clamp(30px, 4vw, 44px);
    max-width: 500px;
  }

  .not-found p {
    color: var(--color-text-muted);
    max-width: 420px;
    margin-bottom: 12px;
  }
</style>
