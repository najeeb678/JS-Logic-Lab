/**
 * Async helper — implement retry/caching behavior.
 */
export type AsyncFn<T> = () => Promise<T>;

export interface RetryOptions {
  retries: number;
  delayMs: number;
}

export async function resolveConcurrentDealerFetches<T>(
  fn: AsyncFn<T>,
  options: RetryOptions = { retries: 0, delayMs: 0 }
): Promise<T> {
  // TODO: Retry failures up to options.retries.
  void options;
  return fn();
}
