import { writable } from 'svelte/store';

function createToastStore() {
  const { subscribe, update } = writable([]);
  let idCounter = 0;

  function addToast(message, type = 'info', duration = 3000) {
    const id = idCounter++;
    
    update(toasts => [...toasts, { id, message, type }]);
    
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
    
    return id;
  }

  function removeToast(id) {
    update(toasts => toasts.filter(t => t.id !== id));
  }

  return {
    subscribe,
    success: (message, duration) => addToast(message, 'success', duration),
    error: (message, duration) => addToast(message, 'error', duration),
    info: (message, duration) => addToast(message, 'info', duration),
    remove: removeToast
  };
}

export const toast = createToastStore();
