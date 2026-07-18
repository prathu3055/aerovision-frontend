<script>
  import { currentPath, matchRoute } from './router.js';
  import NotFound from '../../routes/NotFound.svelte';

  // routes: array of { path: string, component: SvelteComponent }
  export let routes = [];

  $: match = (() => {
    for (const route of routes) {
      const params = matchRoute(route.path, $currentPath);
      if (params) {
        return { component: route.component, params };
      }
    }
    return null;
  })();
</script>

{#if match}
  <svelte:component this={match.component} params={match.params} />
{:else}
  <NotFound />
{/if}
