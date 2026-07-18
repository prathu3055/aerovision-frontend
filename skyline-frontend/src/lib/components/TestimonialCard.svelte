<script>
  import Icon from './Icon.svelte';

  export let testimonial;
</script>

<article class="testimonial-card card">
  <div class="testimonial-stars" aria-label={`${testimonial.rating} out of 5 stars`}>
    {#each Array(testimonial.rating || 5) as _}
      <Icon name="star" size={14} />
    {/each}
  </div>
  <p class="testimonial-quote">&ldquo;{testimonial.quote}&rdquo;</p>
  <div class="testimonial-person">
    <img src={testimonial.avatar} alt="" aria-hidden="true" />
    <div>
      <span class="testimonial-name">{testimonial.name}</span>
      <span class="testimonial-role">{testimonial.role}, {testimonial.company}</span>
    </div>
  </div>
</article>

<style>
  .testimonial-card {
    padding: 32px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    height: 100%;
  }

  .testimonial-stars {
    display: flex;
    gap: 3px;
    color: var(--color-accent);
  }

  .testimonial-quote {
    font-family: var(--font-display);
    font-size: 18px;
    font-style: italic;
    line-height: 1.55;
    color: var(--color-text);
    flex-grow: 1;
  }

  .testimonial-person {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .testimonial-person img {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    object-fit: cover;
    filter: grayscale(20%);
  }

  .testimonial-name {
    display: block;
    font-size: 14px;
    font-weight: 600;
  }

  .testimonial-role {
    display: block;
    font-size: 12.5px;
    color: var(--color-text-dim);
  }
</style>
