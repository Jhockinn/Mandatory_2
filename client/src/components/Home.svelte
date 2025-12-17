<script>
  import { router } from '../stores/router.js';
  import { authStore } from '../stores/auth.js';

  let isAuthenticated = false;

  authStore.subscribe(state => {
    isAuthenticated = state.isAuthenticated;
  });

  function goTo(path) {
    return (e) => {
      e.preventDefault();
      router.navigate(path);
    };
  }
</script>

<div class="home">
  <div class="hero">
    <h1>🔐 Welcome to Auth System</h1>
    <p class="subtitle">A secure fullstack authentication system built with Express and Svelte</p>
    
    {#if isAuthenticated}
      <div class="cta-buttons">
        <button class="btn-primary" on:click={goTo('/dashboard')}>Go to Dashboard</button>
      </div>
    {:else}
      <div class="cta-buttons">
        <button class="btn-primary" on:click={goTo('/login')}>Login</button>
        <button class="btn-secondary" on:click={goTo('/signup')}>Sign Up</button>
      </div>
    {/if}
  </div>

  <div class="features">
    <h2>Features</h2>
    <div class="feature-grid">
      <div class="feature-card">
        <span class="icon">🔒</span>
        <h3>Secure Authentication</h3>
        <p>Password hashing with bcrypt and secure session management</p>
      </div>

      <div class="feature-card">
        <span class="icon">🛡️</span>
        <h3>Protected Routes</h3>
        <p>Route protection ensuring only authenticated users can access sensitive pages</p>
      </div>

      <div class="feature-card">
        <span class="icon">📧</span>
        <h3>Email Notifications</h3>
        <p>Welcome emails and login notifications sent automatically</p>
      </div>

      <div class="feature-card">
        <span class="icon">💾</span>
        <h3>SQLite Database</h3>
        <p>Lightweight and efficient local database for user management</p>
      </div>
    </div>
  </div>
</div>

<style>
  .home {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
  }

  .hero {
    text-align: center;
    padding: 4rem 2rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 12px;
    color: white;
    margin-bottom: 3rem;
  }

  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }

  .subtitle {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    opacity: 0.9;
  }

  .cta-buttons {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }

  .btn-primary, .btn-secondary {
    padding: 0.875rem 2rem;
    border: none;
    border-radius: 6px;
    font-size: 1rem;
    cursor: pointer;
    font-weight: 600;
    transition: transform 0.2s;
  }

  .btn-primary {
    background: white;
    color: #667eea;
  }

  .btn-primary:hover {
    transform: translateY(-2px);
  }

  .btn-secondary {
    background: transparent;
    color: white;
    border: 2px solid white;
  }

  .btn-secondary:hover {
    background: rgba(255,255,255,0.1);
    transform: translateY(-2px);
  }

  .features {
    padding: 2rem 0;
  }

  .features h2 {
    text-align: center;
    color: #333;
    margin-bottom: 2rem;
    font-size: 2rem;
  }

  .feature-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
  }

  .feature-card {
    background: white;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    text-align: center;
    transition: transform 0.2s;
  }

  .feature-card:hover {
    transform: translateY(-5px);
  }

  .icon {
    font-size: 3rem;
    display: block;
    margin-bottom: 1rem;
  }

  .feature-card h3 {
    color: #333;
    margin-bottom: 0.5rem;
  }

  .feature-card p {
    color: #666;
    line-height: 1.6;
  }
</style>
