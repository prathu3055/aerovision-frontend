<script>
  import { onMount } from 'svelte';
  import Router from './lib/router/Router.svelte';
  import Navbar from './lib/components/Navbar.svelte';
  import Footer from './lib/components/Footer.svelte';
  import ToastHost from './lib/components/ToastHost.svelte';
  import { currentPath } from './lib/router/router.js';
  import { getSettings } from './lib/api/settings.js';

  import Home from './routes/Home.svelte';
  import Services from './routes/Services.svelte';
  import Portfolio from './routes/Portfolio.svelte';
  import ProjectDetail from './routes/ProjectDetail.svelte';
  import About from './routes/About.svelte';
  import Contact from './routes/Contact.svelte';

  import AdminLogin from './routes/admin/Login.svelte';
  import AdminDashboard from './routes/admin/Dashboard.svelte';
  import AdminHero from './routes/admin/ManageHero.svelte';
  import AdminServices from './routes/admin/ManageServices.svelte';
  import AdminPortfolio from './routes/admin/ManagePortfolio.svelte';
  import AdminTestimonials from './routes/admin/ManageTestimonials.svelte';
  import AdminTeam from './routes/admin/ManageTeam.svelte';
  import AdminMessages from './routes/admin/ManageMessages.svelte';
  import AdminSettings from './routes/admin/ManageSettings.svelte';

  const routes = [
    { path: '/', component: Home },
    { path: '/services', component: Services },
    { path: '/portfolio', component: Portfolio },
    { path: '/portfolio/:slug', component: ProjectDetail },
    { path: '/about', component: About },
    { path: '/contact', component: Contact },

    { path: '/admin/login', component: AdminLogin },
    { path: '/admin', component: AdminDashboard },
    { path: '/admin/hero', component: AdminHero },
    { path: '/admin/services', component: AdminServices },
    { path: '/admin/portfolio', component: AdminPortfolio },
    { path: '/admin/testimonials', component: AdminTestimonials },
    { path: '/admin/team', component: AdminTeam },
    { path: '/admin/messages', component: AdminMessages },
    { path: '/admin/settings', component: AdminSettings }
  ];

  let settings = null;

  onMount(async () => {
    settings = await getSettings();
  });

  // Admin routes render their own full-screen layout (login screen /
  // sidebar dashboard) so the public Navbar + Footer should stay hidden
  // there.
  $: isAdminRoute = $currentPath.startsWith('/admin');
</script>

{#if !isAdminRoute}
  <Navbar siteName={settings?.siteName || 'Skyline'} />
{/if}

<main>
  <Router {routes} />
</main>

{#if !isAdminRoute}
  <Footer settings={settings || {}} />
{/if}

<ToastHost />
