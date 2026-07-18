import { writable } from 'svelte/store';

function createToastStore() {
  const { subscribe, update } = writable([]);
  let counter = 0;

  function push(message, type = 'success', duration = 3200) {
    const id = ++counter;
    update((toasts) => [...toasts, { id, message, type }]);
    if (duration > 0) {
      setTimeout(() => dismiss(id), duration);
    }
    return id;
  }

  function dismiss(id) {
    update((toasts) => toasts.filter((t) => t.id !== id));
  }

  return {
    subscribe,
    success: (message) => push(message, 'success'),
    error: (message) => push(message, 'error'),
    dismiss
  };
}

export const toastStore = createToastStore();
