<script>
  import { router } from '../stores/router.js';
  import { authStore } from '../stores/auth.js';
  import { api } from '../api.js';
  import { toast } from '../stores/toast.js';

  let isAuthenticated = false;
  let user = null;

  authStore.subscribe(state => {
    isAuthenticated = state.isAuthenticated;
    user = state.user;
  });

  function goTo(path) {
    return (e) => {
      e.preventDefault();
      router.navigate(path);
    };
  }

  async function handleLogout() {
    try {
      await api.logout();
      authStore.logout();
      toast.success('Logged out successfully');
      router.navigate('/');
    } catch (error) {
      toast.error('Logout failed');
    }
  }
</script>

<nav class="navbar">
  <div class="nav-container">
    <a href="/" class="logo" on:click={goTo('/')}>
      🔐 Auth System
    </a>

    <div class="nav-links">
      {#if isAuthenticated}
        <a href="/dashboard" class="nav-link" on:click={goTo('/dashboard')}>Dashboard</a>
        <span class="user-name">Hi, {user?.username}!</span>
        <button on:click={handleLogout} class="btn-logout">Logout</button>
      {:else}
        <a href="/login" class="nav-link" on:click={goTo('/login')}>Login</a>
        <a href="/signup" class="nav-link" on:click={goTo('/signup')}>Sign Up</a>
      {/if}
    </div>
  </div>
</nav>

<style>
  .navbar {
    background: #333;
    color: white;
    padding: 1rem 0;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }

  .nav-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .logo {
    font-size: 1.5rem;
    font-weight: bold;
    color: white;
    text-decoration: none;
  }

  .logo:hover {
    color: #4CAF50;
  }

  .nav-links {
    display: flex;
    gap: 1.5rem;
    align-items: center;
  }

  .nav-link {
    color: white;
    text-decoration: none;
    transition: color 0.2s;
  }

  .nav-link:hover {
    color: #4CAF50;
  }

  .user-name {
    color: #4CAF50;
    font-weight: 500;
  }

  .btn-logout {
    padding: 0.5rem 1rem;
    background: #f44336;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 500;
  }

  .btn-logout:hover {
    background: #d32f2f;
  }
</style>
