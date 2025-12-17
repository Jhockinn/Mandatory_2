<script>
  import { router } from '../stores/router.js';
  import { authStore } from '../stores/auth.js';

  export let component;
  
  let isAuthenticated = false;
  let isLoading = true;

  authStore.subscribe(state => {
    isAuthenticated = state.isAuthenticated;
    isLoading = state.isLoading;
  });

  // Redirect to login if not authenticated
  $: if (!isLoading && !isAuthenticated) {
    router.navigate('/login');
  }
</script>

{#if isLoading}
  <div class="loading">
    <p>Loading...</p>
  </div>
{:else if isAuthenticated}
  <svelte:component this={component} />
{/if}

<style>
  .loading {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 60vh;
    font-size: 1.2rem;
  }
</style>
