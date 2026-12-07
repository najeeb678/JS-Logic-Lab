// @vitest-environment jsdom
import { renderHook, act } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useFilterStateWithUrl } from "./solution";

describe("useFilterStateWithUrl", () => {
  it("returns initial value immediately", () => {
    const { result } = renderHook(() => useFilterStateWithUrl("ford", 300));
    expect(result.current).toBe("ford");
  });

  it("debounces updates", async () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(
      ({ value, delay }) => useFilterStateWithUrl(value, delay),
      { initialProps: { value: "a", delay: 200 } }
    );
    rerender({ value: "ab", delay: 200 });
    rerender({ value: "abc", delay: 200 });
    expect(result.current).toBe("a");
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(result.current).toBe("abc");
    vi.useRealTimers();
  });
});
