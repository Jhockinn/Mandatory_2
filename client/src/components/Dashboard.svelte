<script>
  import { onMount } from 'svelte';
  import { authStore } from '../stores/auth.js';
  import { api } from '../api.js';
  import { toast } from '../stores/toast.js';

  let user = null;
  let dashboardData = null;

  authStore.subscribe(state => {
    user = state.user;
  });

  onMount(async () => {
    try {
      dashboardData = await api.getDashboard();
    } catch (error) {
      toast.error('Failed to load dashboard data');
    }
  });
</script>

<div class="dashboard">
  <div class="dashboard-header">
    <h1>Dashboard</h1>
    {#if user}
      <p class="welcome">Welcome back, <strong>{user.username}</strong>! 👋</p>
    {/if}
  </div>

  <div class="dashboard-content">
    <div class="card">
      <h2>📊 Your Profile</h2>
      {#if user}
        <div class="profile-info">
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>User ID:</strong> {user.id}</p>
        </div>
      {/if}
    </div>

    <div class="card">
      <h2>🎯 Quick Stats</h2>
      {#if dashboardData}
        <p>{dashboardData.message}</p>
      {:else}
        <p>Loading dashboard data...</p>
      {/if}
    </div>

    <div class="card">
      <h2>ℹ️ Information</h2>
      <p>This is a protected route. You can only see this page because you're authenticated!</p>
      <p>Try logging out and attempting to access this page directly by typing the URL.</p>
    </div>
  </div>
</div>

<style>
  .dashboard {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
  }

  .dashboard-header {
    margin-bottom: 2rem;
  }

  h1 {
    color: #333;
    margin-bottom: 0.5rem;
  }

  .welcome {
    color: #666;
    font-size: 1.1rem;
  }

  .dashboard-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
  }

  .card {
    background: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }

  .card h2 {
    color: #4CAF50;
    margin-bottom: 1rem;
    font-size: 1.3rem;
  }

  .profile-info p {
    margin-bottom: 0.75rem;
    color: #555;
  }

  .profile-info strong {
    color: #333;
  }

  .card p {
    color: #666;
    line-height: 1.6;
  }
</style>
