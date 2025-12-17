<script>
  import { onMount } from 'svelte';
  import { router } from './stores/router.js';
  import { authStore } from './stores/auth.js';
  
  import Navbar from './components/Navbar.svelte';
  import Home from './components/Home.svelte';
  import Login from './components/Login.svelte';
  import Signup from './components/Signup.svelte';
  import Dashboard from './components/Dashboard.svelte';
  import PrivateRoute from './components/PrivateRoute.svelte';
  import Toast from './components/Toast.svelte';

  let currentPath = '/';
  
  router.subscribe(path => {
    currentPath = path;
  });

  onMount(() => {
    // Check authentication status on app load
    authStore.checkAuth();
  });
</script>

<div class="app">
  <Navbar />
  <main>
    {#if currentPath === '/'}
      <Home />
    {:else if currentPath === '/login'}
      <Login />
    {:else if currentPath === '/signup'}
      <Signup />
    {:else if currentPath === '/dashboard'}
      <PrivateRoute component={Dashboard} />
    {:else}
      <Home />
    {/if}
  </main>
</div>

<Toast />

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    background: #f5f5f5;
  }

  :global(*) {
    box-sizing: border-box;
  }

  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  main {
    flex: 1;
  }
</style>
