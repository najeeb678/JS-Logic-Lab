// @vitest-environment jsdom
import { renderHook, act } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useInventoryQueryStatus } from "./solution";

describe("useInventoryQueryStatus", () => {
  it("returns initial value immediately", () => {
    const { result } = renderHook(() => useInventoryQueryStatus("ford", 300));
    expect(result.current).toBe("ford");
  });

  it("debounces updates", async () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(
      ({ value, delay }) => useInventoryQueryStatus(value, delay),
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
