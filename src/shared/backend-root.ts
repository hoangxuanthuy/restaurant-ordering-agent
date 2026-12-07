/**
 * A wrapper around the backend (the service's per-conversation proxy) answers this key with the
 * backend it wraps, so anything kept per backend is shared by every conversation, as the
 * backend itself is.
 */
export const BACKEND_ROOT = Symbol("the backend under a wrapper");

export function backendRoot<T extends object>(backend: T): T {
  return ((backend as Record<symbol, unknown>)[BACKEND_ROOT] as T | undefined) ?? backend;
}
