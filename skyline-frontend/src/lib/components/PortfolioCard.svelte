<script>
  import Link from '../router/Link.svelte';

  export let project;
</script>

<Link to={`/portfolio/${project.slug}`} className="portfolio-card">
  <div class="portfolio-media">
    <img src={project.coverImage} alt={project.title} loading="lazy" />
    <span class="portfolio-category tag">{project.category}</span>
  </div>
  <div class="portfolio-meta">
    <h3>{project.title}</h3>
    <span class="portfolio-location">{project.location} &middot; {project.year}</span>
  </div>
</Link>

<style>
  :global(.portfolio-card) {
    display: block;
    color: var(--color-text);
  }

  .portfolio-media {
    position: relative;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    border-radius: var(--radius-lg);
    border: 1px solid var(--color-border);
    background: var(--color-surface);
  }

  .portfolio-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(35%) brightness(0.82) contrast(1.05);
    transition: transform 500ms cubic-bezier(0.16, 1, 0.3, 1), filter var(--transition);
  }

  :global(.portfolio-card:hover) .portfolio-media img {
    transform: scale(1.05);
    filter: grayscale(0%) brightness(0.95) contrast(1.05);
  }

  .portfolio-category {
    position: absolute;
    bottom: 14px;
    left: 14px;
    background: rgba(10, 13, 18, 0.7);
    backdrop-filter: blur(4px);
  }

  .portfolio-meta {
    padding-top: 16px;
  }

  .portfolio-meta h3 {
    font-size: 19px;
    margin-bottom: 6px;
  }

  .portfolio-location {
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 0.04em;
    color: var(--color-text-dim);
  }
</style>
