import { describe, expect, it } from "vitest";
import { VariableHeightList, computeRange } from "../src/virtualList";

describe("VariableHeightList", () => {
  it("computes fixed-height ranges", () => {
    const range = computeRange(100000, 20, 200, 100, 0);
    expect(range).toMatchObject({ startIndex: 10, endIndex: 15, totalHeight: 2_000_000 });
  });
  it("handles measured heights and offsets", () => {
    const list = new VariableHeightList(5, 10);
    list.measure(1, 100);
    expect(list.totalHeight).toBe(140);
    expect(list.offsetAt(2)).toBe(110);
    expect(list.indexAtOffset(50)).toBe(1);
    expect(list.range(0, 20, 0).endIndex).toBe(2);
  });
  it("resizes count", () => {
    const list = new VariableHeightList(3, 10);
    list.setCount(5); expect(list.count).toBe(5);
    list.setCount(2); expect(list.totalHeight).toBe(20);
  });
});
