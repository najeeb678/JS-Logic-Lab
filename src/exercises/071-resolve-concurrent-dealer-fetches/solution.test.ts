import { describe, expect, it, vi } from "vitest";
import { resolveConcurrentDealerFetches } from "./solution";

describe("resolveConcurrentDealerFetches", () => {
  it("returns result on first success", async () => {
    const fn = vi.fn(async () => 42);
    await expect(resolveConcurrentDealerFetches(fn, { retries: 2, delayMs: 0 })).resolves.toBe(42);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("retries until success", async () => {
    let calls = 0;
    const fn = vi.fn(async () => {
      calls += 1;
      if (calls < 3) throw new Error("fail");
      return "ok";
    });
    await expect(resolveConcurrentDealerFetches(fn, { retries: 3, delayMs: 0 })).resolves.toBe("ok");
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it("throws after exhausting retries", async () => {
    const fn = vi.fn(async () => {
      throw new Error("always");
    });
    await expect(resolveConcurrentDealerFetches(fn, { retries: 2, delayMs: 0 })).rejects.toThrow("always");
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it("waits delay between retries", async () => {
    vi.useFakeTimers();
    let calls = 0;
    const fn = vi.fn(async () => {
      calls += 1;
      if (calls < 2) throw new Error("nope");
      return 1;
    });
    const p = resolveConcurrentDealerFetches(fn, { retries: 2, delayMs: 10 });
    await vi.advanceTimersByTimeAsync(10);
    await expect(p).resolves.toBe(1);
    vi.useRealTimers();
  });
});
