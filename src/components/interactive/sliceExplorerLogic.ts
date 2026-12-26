export const SAMPLE_STRINGS = [
  { id: "python", value: "PYTHON", label: '"PYTHON"' },
  { id: "journey", value: "PyJourney", label: '"PyJourney"' },
  { id: "digits", value: "0123456789", label: '"0123456789"' },
] as const;

export const STEP_OPTIONS = [-3, -2, -1, 1, 2, 3] as const;

export interface SlicePreset {
  id: string;
  label: string;
  start: number | null;
  stop: number | null;
  step: number;
}

export const SLICE_PRESETS: readonly SlicePreset[] = [
  { id: "mid", label: "s[1:4]", start: 1, stop: 4, step: 1 },
  { id: "tail", label: "s[-3:]", start: -3, stop: null, step: 1 },
  { id: "even", label: "s[::2]", start: null, stop: null, step: 2 },
  { id: "rev", label: "s[::-1]", start: null, stop: null, step: -1 },
  { id: "rev-sub", label: "s[4:1:-1]", start: 4, stop: 1, step: -1 },
];

export function computeSliceIndices(
  length: number,
  start: number | null,
  stop: number | null,
  step: number,
): number[] {
  if (step > 0) {
    const s =
      start === null
        ? 0
        : start < 0
          ? Math.max(0, start + length)
          : Math.min(length, start);
    const e =
      stop === null
        ? length
        : stop < 0
          ? Math.max(0, stop + length)
          : Math.min(length, stop);
    const indices: number[] = [];
    for (let i = s; i < e; i += step) {
      indices.push(i);
    }
    return indices;
  }

  const s =
    start === null
      ? length - 1
      : start < 0
        ? Math.max(-1, start + length)
        : Math.min(length - 1, start);
  const e =
    stop === null
      ? -1
      : stop < 0
        ? Math.max(-1, stop + length)
        : Math.min(length - 1, stop);
  const indices: number[] = [];
  for (let i = s; i > e; i += step) {
    indices.push(i);
  }
  return indices;
}

export function clampBound(value: number, length: number): number {
  return Math.max(-length, Math.min(length, value));
}

export function formatSliceSnippet(
  sample: string,
  start: number | null,
  stop: number | null,
  step: number,
  slicedText: string,
): string {
  const startExpr = start === null ? "" : String(start);
  const stopExpr = stop === null ? "" : String(stop);
  const sliceExpr =
    step === 1
      ? `s[${startExpr}:${stopExpr}]`
      : `s[${startExpr}:${stopExpr}:${step}]`;
  return `s = "${sample}"\n${sliceExpr}  # "${slicedText}"`;
}

export function getSliceDirectionNote(
  pickedCount: number,
  step: number,
): string {
  if (pickedCount === 0) {
    return step > 0
      ? '当前起点不在终点的左侧，正向切片取不到字符，结果为空字符串 ""。'
      : '当前起点不在终点的右侧，反向切片取不到字符，结果为空字符串 ""。';
  }
  if (step < 0) {
    return `步长 step = ${step} 为负数，Python 从右往左取字符（共选中 ${pickedCount} 个字符）。`;
  }
  return `左闭右开区间：从起点出发，在终点下标之前停下，每步跨 ${step} 格（共选中 ${pickedCount} 个字符）。`;
}
