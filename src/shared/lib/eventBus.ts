type EventCallback<T = void> = (data: T) => void;

export const eventBus = (() => {
  const listeners = new Map<string, Set<EventCallback<any>>>();

  return {
    $on<T = void>(event: string, callback: EventCallback<T>) {
      if (!listeners.has(event)) {
        listeners.set(event, new Set());
      }
      listeners.get(event)!.add(callback as EventCallback<any>);
    },

    $emit<T = void>(event: string, data?: T) {
      const callbacks = listeners.get(event);
      if (!callbacks) {
        return;
      }
      callbacks.forEach(callback => {
        callback(data);
      });
    },

    $remove<T = void>(event: string, callback: EventCallback<T>) {
      const callbacks = listeners.get(event);
      if (!callbacks) {
        return;
      }
      callbacks.delete(callback as EventCallback<any>);
      if (callbacks.size === 0) {
        listeners.delete(event);
      }
    },
  };
})();
