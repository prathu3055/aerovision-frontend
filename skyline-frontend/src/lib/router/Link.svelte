<script>
  import { navigate, currentPath } from './router.js';

  export let to = '/';
  export let className = '';
  export let ariaLabel = undefined;

  $: isActive = $currentPath === to;

  function handleClick(event) {
    // Let modified clicks (new tab, etc.) behave natively.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    navigate(to);
  }
</script>

<a
  href={to}
  class={className}
  class:is-active={isActive}
  aria-label={ariaLabel}
  aria-current={isActive ? 'page' : undefined}
  on:click={handleClick}
>
  <slot />
</a>
