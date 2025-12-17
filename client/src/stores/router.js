import { writable } from 'svelte/store';

function createRouter() {
  const { subscribe, set } = writable(window.location.pathname);

  function navigate(path) {
    window.history.pushState({}, '', path);
    set(path);
  }

  // Handle browser back/forward buttons
  window.addEventListener('popstate', () => {
    set(window.location.pathname);
  });

  return {
    subscribe,
    navigate
  };
}

export const router = createRouter();
