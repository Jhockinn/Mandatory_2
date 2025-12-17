import { writable } from 'svelte/store';
import { api } from '../api.js';

function createAuthStore() {
  const { subscribe, set, update } = writable({
    user: null,
    isAuthenticated: false,
    isLoading: true
  });

  return {
    subscribe,
    
    async checkAuth() {
      try {
        const response = await api.checkAuth();
        if (response.authenticated) {
          set({
            user: response.user,
            isAuthenticated: true,
            isLoading: false
          });
        } else {
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false
          });
        }
      } catch (error) {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false
        });
      }
    },

    setUser(user) {
      set({
        user,
        isAuthenticated: true,
        isLoading: false
      });
    },

    logout() {
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false
      });
    }
  };
}

export const authStore = createAuthStore();
