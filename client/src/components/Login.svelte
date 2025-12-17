<script>
  import { router } from '../stores/router.js';
  import { api } from '../api.js';
  import { authStore } from '../stores/auth.js';
  import { toast } from '../stores/toast.js';

  let email = '';
  let password = '';
  let isLoading = false;

  function goTo(path) {
    return (e) => {
      e.preventDefault();
      router.navigate(path);
    };
  }

  async function handleLogin(e) {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    isLoading = true;

    try {
      const response = await api.login(email, password);
      authStore.setUser(response.user);
      toast.success('Login successful! 🎉');
      router.navigate('/dashboard');
    } catch (error) {
      toast.error(error.message || 'Login failed');
    } finally {
      isLoading = false;
    }
  }
</script>

<div class="auth-container">
  <div class="auth-card">
    <h1>Login</h1>
    <form on:submit={handleLogin}>
      <div class="form-group">
        <label for="email">Email</label>
        <input 
          type="email" 
          id="email" 
          bind:value={email}
          placeholder="Enter your email"
          required
        />
      </div>

      <div class="form-group">
        <label for="password">Password</label>
        <input 
          type="password" 
          id="password" 
          bind:value={password}
          placeholder="Enter your password"
          required
        />
      </div>

      <button type="submit" class="btn-primary" disabled={isLoading}>
        {isLoading ? 'Logging in...' : 'Login'}
      </button>
    </form>

    <p class="auth-link">
      Don't have an account? <a href="/signup" on:click={goTo('/signup')}>Sign up</a>
    </p>
  </div>
</div>

<style>
  .auth-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh;
    padding: 20px;
  }

  .auth-card {
    background: white;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    width: 100%;
    max-width: 400px;
  }

  h1 {
    margin-bottom: 1.5rem;
    color: #333;
    text-align: center;
  }

  .form-group {
    margin-bottom: 1.5rem;
  }

  label {
    display: block;
    margin-bottom: 0.5rem;
    color: #555;
    font-weight: 500;
  }

  input {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
    box-sizing: border-box;
  }

  input:focus {
    outline: none;
    border-color: #4CAF50;
  }

  .btn-primary {
    width: 100%;
    padding: 0.75rem;
    background: #4CAF50;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
    cursor: pointer;
    font-weight: 500;
  }

  .btn-primary:hover:not(:disabled) {
    background: #45a049;
  }

  .btn-primary:disabled {
    background: #ccc;
    cursor: not-allowed;
  }

  .auth-link {
    text-align: center;
    margin-top: 1rem;
    color: #666;
  }

  .auth-link a {
    color: #4CAF50;
    text-decoration: none;
    font-weight: 500;
  }

  .auth-link a:hover {
    text-decoration: underline;
  }
</style>
