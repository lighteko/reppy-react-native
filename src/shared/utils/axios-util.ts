const AUTH_TOKEN_KEY = "accessToken";

const memoryStorage = new Map<string, string>();

/**
 * Default token helpers for template projects.
 * You can later replace this implementation with SecureStore/MMKV.
 */
export const setAuthToken = (token: string) => {
  memoryStorage.set(AUTH_TOKEN_KEY, token);
};

export const getAuthToken = () => {
  return memoryStorage.get(AUTH_TOKEN_KEY) ?? null;
};

export const removeAuthToken = () => {
  memoryStorage.delete(AUTH_TOKEN_KEY);
};
