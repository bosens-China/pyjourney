import { useId, useState } from "react";
import { ChevronLeft, PauseCircle, Play, RotateCcw, Terminal } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  PythonCode,
} from "@/components/ui";
import { cn } from "@/lib/utils";

const CODE_LINES = [
  "def countdown(start: int):",
  "    n = start",
  "    while n > 0:",
  "        yield n",
  "        n -= 1",
] as const;

type GenStatus = "created" | "suspended" | "exhausted";

interface GeneratorStep {
  stepIndex: number;
  callLabel: string;
  activeLine: number;
  status: GenStatus;
  statusLabel: string;
  localStart: number;
  localN: number | null;
  yieldedNow: string;
  yieldedHistory: readonly number[];
  isStopIteration: boolean;
  explanation: string;
}

const STEPS: readonly GeneratorStep[] = [
  {
    stepIndex: 0,
    callLabel: "gen = countdown(3)",
    activeLine: 1,
    status: "created",
    statusLabel: "已创建 · 尚未启动",
    localStart: 3,
    localN: null,
    yieldedNow: "（尚未产出值）",
    yieldedHistory: [],
    isStopIteration: false,
    explanation:
      "调用含 yield 的函数时，Python 不会立刻执行函数体，而是直接返回一个停在函数门口的生成器对象 gen。此时 n 还没有创建。",
  },
  {
    stepIndex: 1,
    callLabel: "第 1 次 next(gen)",
    activeLine: 4,
    status: "suspended",
    statusLabel: "已在第 4 行冻结挂起",
    localStart: 3,
    localN: 3,
    yieldedNow: "3",
    yieldedHistory: [3],
    isStopIteration: false,
    explanation:
      "第 1 次调用 next(gen) 才真正进入函数体：执行 n = 3，判断 3 > 0 成立，走到 yield n 时吐出 3，并立刻冻结局部栈帧挂起等待。",
  },
  {
    stepIndex: 2,
    callLabel: "第 2 次 next(gen)",
    activeLine: 4,
    status: "suspended",
    statusLabel: "已在第 4 行冻结挂起",
    localStart: 3,
    localN: 2,
    yieldedNow: "2",
    yieldedHistory: [3, 2],
    isStopIteration: false,
    explanation:
      "从上次暂停的 yield n 下一行恢复！先执行 n -= 1 让 n 变成 2，回到 while 2 > 0 再次停在 yield n，吐出 2 并继续冻结状态。",
  },
  {
    stepIndex: 3,
    callLabel: "第 3 次 next(gen)",
    activeLine: 4,
    status: "suspended",
    statusLabel: "已在第 4 行冻结挂起",
    localStart: 3,
    localN: 1,
    yieldedNow: "1",
    yieldedHistory: [3, 2, 1],
    isStopIteration: false,
    explanation:
      "再次从第 5 行恢复：n -= 1 使 n 变为 1，while 1 > 0 依然成立，停在 yield n 吐出 1 后挂起。",
  },
  {
    stepIndex: 4,
    callLabel: "第 4 次 next(gen)",
    activeLine: 3,
    status: "exhausted",
    statusLabel: "已运行结束 · 抛出 StopIteration",
    localStart: 3,
    localN: 0,
    yieldedNow: "StopIteration",
    yieldedHistory: [3, 2, 1],
    isStopIteration: true,
    explanation:
      "从第 5 行恢复后执行 n -= 1，n 变成 0；回到第 3 行检查 while 0 > 0 不成立，函数自然走到末尾退出，Python 抛出 StopIteration，生成器永久结束。",
  },
];

const STATUS_BADGE_VARIANT: Record<GenStatus, "secondary" | "amber" | "crimson"> = {
  created: "secondary",
  suspended: "amber",
  exhausted: "crimson",
};

export function GeneratorStepper() {
  const [stepIndex, setStepIndex] = useState(0);
  const headingId = useId();

  const current = STEPS[stepIndex] ?? STEPS[0];
  const maxIndex = STEPS.length - 1;

  return (
    <Card aria-labelledby={headingId}>
      <CardHeader className="items-center">
        <div className="min-w-0 flex-1">
          <CardTitle id={headingId}>
            单步透视 yield：生成器如何“暂停并记住现场”
          </CardTitle>
          <CardDescription>
            反复点击 next(gen)，观察函数如何在 yield 处冻结局部变量并在下次从原地恢复
          </CardDescription>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setStepIndex(0)}
          disabled={stepIndex === 0}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          重置
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 进度指示与主控制 */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-book-line bg-secondary/70 px-3 py-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand" className="font-book-mono">
              {current.callLabel}
            </Badge>
            <Badge variant={STATUS_BADGE_VARIANT[current.status]}>
              {current.status === "suspended" && (
                <PauseCircle className="h-3 w-3" />
              )}
              {current.statusLabel}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
              disabled={stepIndex === 0}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              上一步
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={() => setStepIndex((prev) => Math.min(maxIndex, prev + 1))}
              disabled={stepIndex === maxIndex}
            >
              <Play className="h-3.5 w-3.5" />
              {stepIndex === maxIndex ? "已耗尽" : "执行 next(gen)"}
            </Button>
          </div>
        </div>

        {/* 左侧代码 + 右侧冻结帧状态 */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="flex flex-col justify-between rounded-lg border border-book-line bg-book-inset p-3.5 md:col-span-6">
            <div>
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="font-book-mono font-medium text-foreground">
                  countdown.py
                </span>
                <span>第 {current.activeLine} 行高亮</span>
              </div>

              <div className="overflow-x-auto pb-1">
                <div className="min-w-max space-y-1 text-[0.84rem] leading-7">
                  {CODE_LINES.map((line, idx) => {
                    const lineNo = idx + 1;
                    const isActive = current.activeLine === lineNo;
                    return (
                      <div
                        key={lineNo}
                        className={cn(
                          "flex items-center gap-2 rounded-md border-l-2 px-2 py-0.5 transition-colors",
                          isActive
                            ? current.isStopIteration
                              ? "border-book-crimson bg-book-crimson-soft"
                              : current.status === "suspended"
                                ? "border-book-amber bg-book-amber-soft"
                                : "border-primary bg-accent"
                            : "border-transparent opacity-80",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "w-3 shrink-0 text-center text-xs",
                            isActive
                              ? current.isStopIteration
                                ? "text-book-crimson"
                                : current.status === "suspended"
                                  ? "text-book-amber"
                                  : "text-primary"
                              : "text-transparent",
                          )}
                        >
                          ▸
                        </span>
                        <span className="w-4 shrink-0 text-right font-book-mono text-xs text-muted-foreground/80 select-none">
                          {lineNo}
                        </span>
                        <PythonCode code={line} inline />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-3 border-t border-book-line pt-3">
              <PythonCode code="gen = countdown(3)" />
            </div>
          </div>

          <div className="flex flex-col gap-3 md:col-span-6" aria-live="polite">
            {/* 局部状态（冻结帧） */}
            <div className="rounded-lg border border-book-line bg-background/70 p-3.5">
              <div className="text-xs font-semibold tracking-wide text-muted-foreground">
                生成器保存的局部变量现场
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <div className="inline-flex items-center gap-1.5 rounded-md border border-book-line bg-card px-2.5 py-1 font-book-mono text-xs">
                  <span className="text-muted-foreground">start</span>
                  <span className="text-muted-foreground">=</span>
                  <span className="font-semibold text-foreground">
                    {current.localStart}
                  </span>
                </div>
                <div
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-book-mono text-xs",
                    current.localN === null
                      ? "border-dashed border-book-line bg-secondary/40 text-muted-foreground"
                      : current.status === "suspended"
                        ? "border-book-amber/40 bg-book-amber-soft text-foreground"
                        : "border-book-line bg-card text-foreground",
                  )}
                >
                  <span className="text-muted-foreground">n</span>
                  <span className="text-muted-foreground">=</span>
                  <span className="font-semibold">
                    {current.localN === null ? "未赋值" : current.localN}
                  </span>
                </div>
              </div>
            </div>

            {/* 本次产出 & 已产出序列 */}
            <div className="rounded-lg border border-book-line bg-book-inset p-3.5">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5" />
                  本次调用结果
                </span>
                <span className="font-book-mono text-[0.72rem] font-normal">
                  累计产出：[{current.yieldedHistory.join(", ")}]
                </span>
              </div>
              <div
                className={cn(
                  "mt-2 font-book-mono text-sm font-semibold",
                  current.isStopIteration
                    ? "text-book-crimson"
                    : current.yieldedHistory.length === 0
                      ? "text-xs font-normal text-muted-foreground"
                      : "text-book-emerald",
                )}
              >
                {current.yieldedNow}
              </div>
            </div>

            {/* 原理解释 */}
            <div className="rounded-lg border border-book-line bg-background/70 p-3.5">
              <div className="text-xs font-semibold text-primary">
                发生了什么
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                {current.explanation}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
