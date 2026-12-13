export interface VirtualRange { startIndex: number; endIndex: number; offsetTop: number; totalHeight: number }

export class VariableHeightList {
  private heights: number[] = [];
  private prefix: number[] = [0];
  private estimatedHeight: number;
  constructor(count: number, estimatedHeight = 40) {
    if (count < 0 || estimatedHeight <= 0) throw new Error("invalid list configuration");
    this.estimatedHeight = estimatedHeight;
    this.heights = Array(count).fill(estimatedHeight);
    this.rebuild();
  }
  private rebuild() { this.prefix = [0]; let t = 0; for (const h of this.heights) { t += h; this.prefix.push(t); } }
  get count() { return this.heights.length; }
  get totalHeight() { return this.prefix[this.prefix.length - 1] ?? 0; }
  setCount(count: number) {
    if (count < 0) throw new Error("count must not be negative");
    while (this.heights.length < count) this.heights.push(this.estimatedHeight);
    this.heights.length = count; this.rebuild();
  }
  measure(index: number, height: number) {
    if (index < 0 || index >= this.heights.length) throw new RangeError(`index out of range: ${index}`);
    if (height < 0) throw new Error("height must not be negative");
    this.heights[index] = height; this.rebuild();
  }
  heightAt(index: number): number { return this.heights[index] ?? this.estimatedHeight; }
  offsetAt(index: number): number { return this.prefix[Math.max(0, Math.min(index, this.heights.length))] ?? 0; }
  indexAtOffset(offset: number): number {
    if (offset <= 0) return 0;
    let lo = 0, hi = this.heights.length;
    while (lo < hi) { const mid = Math.floor((lo + hi) / 2); if ((this.prefix[mid + 1] ?? 0) <= offset) lo = mid + 1; else hi = mid; }
    return Math.min(lo, Math.max(0, this.heights.length - 1));
  }
  range(scrollTop: number, viewportHeight: number, overscan = 3): VirtualRange {
    if (!this.heights.length) return { startIndex: 0, endIndex: 0, offsetTop: 0, totalHeight: 0 };
    const first = this.indexAtOffset(scrollTop);
    const startIndex = Math.max(0, first - overscan);
    const bottom = scrollTop + viewportHeight;
    const bottomIndex = this.indexAtOffset(bottom);
    const bottomExclusive = this.offsetAt(bottomIndex) >= bottom ? bottomIndex : bottomIndex + 1;
    const endIndex = Math.min(this.heights.length, bottomExclusive + overscan);
    return { startIndex, endIndex, offsetTop: this.offsetAt(startIndex), totalHeight: this.totalHeight };
  }
  stickyHeaderIndex(scrollTop: number): number { return this.indexAtOffset(scrollTop); }
}
export function computeRange(count: number, rowHeight: number, scrollTop: number, viewportHeight: number, overscan = 5): VirtualRange {
  return new VariableHeightList(count, rowHeight).range(scrollTop, viewportHeight, overscan);
}
