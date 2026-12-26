import { useId, useState } from "react";
import { ArrowLeftRight, Minus, Plus, RotateCcw } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  PythonCode,
  Slider,
} from "@/components/ui";
import { cn } from "@/lib/utils";

const SAMPLE_STRINGS = [
  { id: "python", value: "PYTHON", label: '"PYTHON"' },
  { id: "journey", value: "PyJourney", label: '"PyJourney"' },
  { id: "digits", value: "0123456789", label: '"0123456789"' },
] as const;

const STEP_OPTIONS = [-3, -2, -1, 1, 2, 3] as const;

interface SlicePreset {
  id: string;
  label: string;
  start: number | null;
  stop: number | null;
  step: number;
}

const SLICE_PRESETS: readonly SlicePreset[] = [
  { id: "mid", label: "s[1:4]", start: 1, stop: 4, step: 1 },
  { id: "tail", label: "s[-3:]", start: -3, stop: null, step: 1 },
  { id: "even", label: "s[::2]", start: null, stop: null, step: 2 },
  { id: "rev", label: "s[::-1]", start: null, stop: null, step: -1 },
  { id: "rev-sub", label: "s[4:1:-1]", start: 4, stop: 1, step: -1 },
];

function computeSliceIndices(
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

function clampBound(value: number, length: number): number {
  return Math.max(-length, Math.min(length, value));
}

export function SliceExplorer() {
  const [sample, setSample] = useState<string>(SAMPLE_STRINGS[0].value);
  const [start, setStart] = useState<number | null>(1);
  const [stop, setStop] = useState<number | null>(4);
  const [step, setStep] = useState<number>(1);

  const headingId = useId();
  const startLabelId = useId();
  const stopLabelId = useId();

  const len = sample.length;
  const safeStart = start === null ? null : clampBound(start, len);
  const safeStop = stop === null ? null : clampBound(stop, len);

  const pickedIndices = computeSliceIndices(len, safeStart, safeStop, step);
  const pickedOrderMap = new Map<number, number>();
  pickedIndices.forEach((charIndex, order) => {
    pickedOrderMap.set(charIndex, order + 1);
  });

  const slicedText = pickedIndices.map((idx) => sample[idx] ?? "").join("");

  const startExpr = safeStart === null ? "" : String(safeStart);
  const stopExpr = safeStop === null ? "" : String(safeStop);
  const sliceExpr =
    step === 1
      ? `s[${startExpr}:${stopExpr}]`
      : `s[${startExpr}:${stopExpr}:${step}]`;
  const codeSnippet = `s = "${sample}"\n${sliceExpr}  # "${slicedText}"`;

  const applyPreset = (preset: SlicePreset) => {
    setStart(preset.start === null ? null : clampBound(preset.start, len));
    setStop(preset.stop === null ? null : clampBound(preset.stop, len));
    setStep(preset.step);
  };

  const handleSampleChange = (nextValue: string) => {
    setSample(nextValue);
    setStart((prev) => (prev === null ? null : clampBound(prev, nextValue.length)));
    setStop((prev) => (prev === null ? null : clampBound(prev, nextValue.length)));
  };

  const handleReset = () => {
    setSample(SAMPLE_STRINGS[0].value);
    setStart(1);
    setStop(4);
    setStep(1);
  };

  let directionNote: string;
  if (pickedIndices.length === 0) {
    directionNote =
      step > 0
        ? "当前起点不在终点的左侧，正向切片取不到字符，结果为空字符串 \"\"。"
        : "当前起点不在终点的右侧，反向切片取不到字符，结果为空字符串 \"\"。";
  } else if (step < 0) {
    directionNote = `步长 step = ${step} 为负数，Python 从右往左取字符（共选中 ${pickedIndices.length} 个字符）。`;
  } else {
    directionNote = `左闭右开区间：从起点出发，在终点下标之前停下，每步跨 ${step} 格（共选中 ${pickedIndices.length} 个字符）。`;
  }

  return (
    <Card aria-labelledby={headingId}>
      <CardHeader className="items-center">
        <div className="min-w-0 flex-1">
          <CardTitle id={headingId}>切片刻度尺：start、stop 与 step</CardTitle>
          <CardDescription>
            拖动起止边界、切换正负步长，对照正负双下标观察切片到底选中了哪些字符
          </CardDescription>
        </div>
        <Button variant="outline" size="sm" onClick={handleReset}>
          <RotateCcw className="h-3.5 w-3.5" />
          重置
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 样例与常见切片预设 */}
        <div className="flex flex-col gap-2.5 rounded-lg border border-book-line bg-secondary/70 p-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-medium text-muted-foreground">
              样例字符串：
            </span>
            {SAMPLE_STRINGS.map((item) => (
              <Button
                key={item.id}
                variant={sample === item.value ? "subtle" : "ghost"}
                size="sm"
                aria-pressed={sample === item.value}
                onClick={() => handleSampleChange(item.value)}
                className="font-book-mono"
              >
                {item.label}
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-medium text-muted-foreground">
              快捷切片：
            </span>
            {SLICE_PRESETS.map((preset) => {
              const isMatch =
                safeStart ===
                  (preset.start === null ? null : clampBound(preset.start, len)) &&
                safeStop ===
                  (preset.stop === null ? null : clampBound(preset.stop, len)) &&
                step === preset.step;
              return (
                <Button
                  key={preset.id}
                  variant={isMatch ? "subtle" : "outline"}
                  size="sm"
                  onClick={() => applyPreset(preset)}
                  className="font-book-mono"
                >
                  {preset.label}
                </Button>
              );
            })}
          </div>
        </div>

        {/* start / stop / step 控制器 */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* start */}
          <div className="flex flex-col justify-between gap-2 rounded-lg border border-book-line bg-background/70 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span id={startLabelId} className="font-medium text-muted-foreground">
                起点 <span className="font-book-mono text-foreground">start</span>
              </span>
              <div className="flex items-center gap-1.5">
                <Button
                  variant={safeStart === null ? "subtle" : "outline"}
                  size="sm"
                  aria-pressed={safeStart === null}
                  onClick={() => setStart(safeStart === null ? 0 : null)}
                  className="h-6 px-2 text-[0.7rem]"
                >
                  {safeStart === null ? "已省略 (None)" : "省略"}
                </Button>
                <Badge variant="brand" className="font-book-mono tabular-nums">
                  {safeStart === null ? "None" : safeStart}
                </Badge>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="减小 start"
                disabled={safeStart !== null && safeStart <= -len}
                onClick={() =>
                  setStart(safeStart === null ? 0 : Math.max(-len, safeStart - 1))
                }
              >
                <Minus className="h-3.5 w-3.5" />
              </Button>
              <Slider
                aria-labelledby={startLabelId}
                min={-len}
                max={len}
                step={1}
                disabled={safeStart === null}
                value={[safeStart ?? 0]}
                onValueChange={(vals) => {
                  const next = vals[0];
                  if (next !== undefined) setStart(next);
                }}
              />
              <Button
                variant="outline"
                size="icon"
                aria-label="增大 start"
                disabled={safeStart !== null && safeStart >= len}
                onClick={() =>
                  setStart(safeStart === null ? 0 : Math.min(len, safeStart + 1))
                }
              >
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {/* stop */}
          <div className="flex flex-col justify-between gap-2 rounded-lg border border-book-line bg-background/70 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span id={stopLabelId} className="font-medium text-muted-foreground">
                终点 <span className="font-book-mono text-foreground">stop</span>
              </span>
              <div className="flex items-center gap-1.5">
                <Button
                  variant={safeStop === null ? "subtle" : "outline"}
                  size="sm"
                  aria-pressed={safeStop === null}
                  onClick={() => setStop(safeStop === null ? len : null)}
                  className="h-6 px-2 text-[0.7rem]"
                >
                  {safeStop === null ? "已省略 (None)" : "省略"}
                </Button>
                <Badge variant="brand" className="font-book-mono tabular-nums">
                  {safeStop === null ? "None" : safeStop}
                </Badge>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="减小 stop"
                disabled={safeStop !== null && safeStop <= -len}
                onClick={() =>
                  setStop(safeStop === null ? len : Math.max(-len, safeStop - 1))
                }
              >
                <Minus className="h-3.5 w-3.5" />
              </Button>
              <Slider
                aria-labelledby={stopLabelId}
                min={-len}
                max={len}
                step={1}
                disabled={safeStop === null}
                value={[safeStop ?? len]}
                onValueChange={(vals) => {
                  const next = vals[0];
                  if (next !== undefined) setStop(next);
                }}
              />
              <Button
                variant="outline"
                size="icon"
                aria-label="增大 stop"
                disabled={safeStop !== null && safeStop >= len}
                onClick={() =>
                  setStop(safeStop === null ? len : Math.min(len, safeStop + 1))
                }
              >
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>

        {/* 步长 step 切换 */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-book-line bg-background/70 px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <ArrowLeftRight className="h-3.5 w-3.5 text-primary" />
            <span>
              步长 <span className="font-book-mono text-foreground">step</span>（不能为 0）：
            </span>
          </div>
          <div role="group" aria-label="选择步长" className="flex flex-wrap gap-1.5">
            {STEP_OPTIONS.map((option) => (
              <Button
                key={option}
                variant={step === option ? "subtle" : "outline"}
                size="sm"
                aria-pressed={step === option}
                onClick={() => setStep(option)}
                className="min-w-9 font-book-mono tabular-nums"
              >
                {option > 0 ? `+${option}` : option}
              </Button>
            ))}
          </div>
        </div>

        {/* 字符刻度尺（横向安全滚动） */}
        <div className="overflow-x-auto rounded-lg border border-book-line bg-book-inset p-3.5">
          <div className="min-w-max">
            <div className="mb-1.5 flex items-center gap-2 text-[0.72rem] text-muted-foreground">
              <span className="w-16 shrink-0 font-medium">正向索引</span>
              <div className="flex gap-1.5">
                {Array.from(sample, (_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "w-11 text-center font-book-mono tabular-nums",
                      pickedOrderMap.has(i)
                        ? "font-semibold text-primary"
                        : "text-muted-foreground",
                    )}
                  >
                    {i}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-16 shrink-0 text-[0.72rem] font-medium text-muted-foreground">
                字符位置
              </span>
              <div className="flex gap-1.5">
                {Array.from(sample, (ch, i) => {
                  const pickOrder = pickedOrderMap.get(i);
                  const isPicked = pickOrder !== undefined;

                  return (
                    <div
                      key={i}
                      className={cn(
                        "relative flex h-12 w-11 flex-col items-center justify-center rounded-md border font-book-mono transition-colors",
                        isPicked
                          ? step < 0
                            ? "border-book-amber bg-book-amber-soft text-foreground shadow-xs"
                            : "border-primary bg-accent text-foreground shadow-xs"
                          : "border-book-line bg-card text-muted-foreground opacity-65",
                      )}
                    >
                      <span className="text-base font-bold">{ch}</span>
                      {isPicked && (
                        <span
                          className={cn(
                            "text-[0.65rem] font-semibold tabular-nums",
                            step < 0 ? "text-book-amber" : "text-primary",
                          )}
                        >
                          #{pickOrder}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-1.5 flex items-center gap-2 text-[0.72rem] text-muted-foreground">
              <span className="w-16 shrink-0 font-medium">负向索引</span>
              <div className="flex gap-1.5">
                {Array.from(sample, (_, i) => {
                  const negIdx = i - len;
                  return (
                    <div
                      key={i}
                      className={cn(
                        "w-11 text-center font-book-mono tabular-nums",
                        pickedOrderMap.has(i)
                          ? "font-semibold text-foreground"
                          : "text-muted-foreground/80",
                      )}
                    >
                      {negIdx}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 代码表达式与结果 */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12" aria-live="polite">
          <div className="sm:col-span-7">
            <PythonCode code={codeSnippet} showLineNumbers />
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-book-line bg-background/70 p-3.5 sm:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-primary">切片结果</span>
                <Badge variant={slicedText.length > 0 ? "emerald" : "secondary"}>
                  长度 {slicedText.length}
                </Badge>
              </div>
              <div className="mt-2 overflow-x-auto rounded-md border border-book-line bg-book-inset px-2.5 py-1.5 text-sm">
                <div className="min-w-max">
                  <PythonCode code={`"${slicedText}"`} inline />
                </div>
              </div>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {directionNote}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
