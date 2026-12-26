import { useId, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, Tag } from "lucide-react";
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

const CODE_LINES = ["a = 10", "b = a", "a = 20"] as const;
const MAX_STEP = CODE_LINES.length;

interface StepDetail {
  title: string;
  description: string;
  aTarget: "10" | "20" | null;
  bTarget: "10" | null;
  showObj20: boolean;
  identityText: string;
}

const STEP_DETAILS: readonly StepDetail[] = [
  {
    title: "准备就绪",
    description:
      "还没有贴出任何名字标签。点击「下一步」或直接点击左侧代码行，观察名字怎样绑定到对象上。",
    aTarget: null,
    bTarget: null,
    showObj20: false,
    identityText: "尚未绑定任何名字",
  },
  {
    title: "第 1 行：a = 10",
    description:
      "内存中准备好整数对象 10，然后把标签 a 贴到它身上。注意：是标签指向对象，不是把 10 塞进叫 a 的盒子里。",
    aTarget: "10",
    bTarget: null,
    showObj20: false,
    identityText: "a 指向 10",
  },
  {
    title: "第 2 行：b = a",
    description:
      "b = a 不会复制出一份新的 10，而是查看 a 此刻贴在哪个对象上，再把新标签 b 也贴到同一个对象 10 上。",
    aTarget: "10",
    bTarget: "10",
    showObj20: false,
    identityText: "a is b → True（指向同一对象）",
  },
  {
    title: "第 3 行：a = 20",
    description:
      "对 a 重新赋值，只是把标签 a 从 10 上撕下来，改贴到新对象 20 上。原来的 10 完全没被修改，标签 b 依然指着 10。",
    aTarget: "20",
    bTarget: "10",
    showObj20: true,
    identityText: "a is b → False（a == 20，b == 10）",
  },
];

export function NameBindingExplorer() {
  const [step, setStep] = useState(0);
  const headingId = useId();
  const detail = STEP_DETAILS[step] ?? STEP_DETAILS[0];

  const obj10Active = detail.aTarget === "10" || detail.bTarget === "10";
  const obj20Active = detail.aTarget === "20";

  return (
    <Card aria-labelledby={headingId}>
      <CardHeader className="items-center">
        <div className="min-w-0 flex-1">
          <CardTitle id={headingId}>名字绑定与重新赋值的真相</CardTitle>
          <CardDescription>
            逐步执行这 3 行代码，观察「标签贴在对象上」为何不会因重新赋值改变 b
          </CardDescription>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setStep(0)}
          disabled={step === 0}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          重置
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 步骤快捷切换 */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-book-line bg-secondary/70 px-3 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {CODE_LINES.map((line, idx) => {
              const lineStep = idx + 1;
              const isCurrent = step === lineStep;
              return (
                <Button
                  key={line}
                  variant={isCurrent ? "subtle" : "ghost"}
                  size="sm"
                  aria-pressed={isCurrent}
                  onClick={() => setStep(lineStep)}
                  className="font-book-mono"
                >
                  {lineStep}. {line}
                </Button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setStep((prev) => Math.max(0, prev - 1))}
              disabled={step === 0}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              上一步
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={() => setStep((prev) => Math.min(MAX_STEP, prev + 1))}
              disabled={step === MAX_STEP}
            >
              下一步
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* 主体：代码与对象指向图分层展示，避免中等宽度下挤压裁切 */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 rounded-lg border border-book-line bg-book-inset p-3.5 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <div className="mb-2 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="font-book-mono font-medium text-foreground">
                  binding_demo.py
                </span>
                <Badge variant="outline" className="tabular-nums">
                  {step} / {MAX_STEP}
                </Badge>
              </div>

              <div className="overflow-x-auto pb-1">
                <div className="min-w-max space-y-1 text-[0.85rem] leading-7">
                  {CODE_LINES.map((line, index) => {
                    const lineNumber = index + 1;
                    const isActive = step === lineNumber;
                    const isDone = step > lineNumber;

                    return (
                      <button
                        key={line}
                        type="button"
                        onClick={() => setStep(lineNumber)}
                        className={cn(
                          "flex w-full cursor-pointer items-center gap-2 rounded-md border-l-2 bg-transparent px-2 py-1 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          isActive
                            ? "border-primary bg-accent"
                            : "border-transparent hover:bg-secondary",
                          !isActive && !isDone && "opacity-75 hover:opacity-100",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "w-3 shrink-0 text-center text-xs",
                            isActive ? "text-primary" : "text-transparent",
                          )}
                        >
                          ▸
                        </span>
                        <span className="w-4 shrink-0 text-right font-book-mono text-xs text-muted-foreground/80 select-none">
                          {lineNumber}
                        </span>
                        <PythonCode code={line} inline />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div
              aria-live="polite"
              className="flex flex-col justify-center rounded-lg border border-book-line bg-background/80 p-3.5 sm:col-span-7"
            >
              <div className="text-xs font-semibold text-primary">{detail.title}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {detail.description}
              </p>
            </div>
          </div>

          {/* 名字标签 -> 内存对象 */}
          <div className="flex flex-col justify-between rounded-lg border border-book-line bg-background/70 p-3.5">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <Tag className="h-3.5 w-3.5 text-primary" />
                名字标签与内存对象
              </div>
              <Badge
                variant={step === 2 ? "emerald" : step === 3 ? "brand" : "secondary"}
                className="font-book-mono"
              >
                {detail.identityText}
              </Badge>
            </div>

            <div className="py-2">
              <div className="mx-auto grid w-full max-w-[460px] grid-cols-[minmax(0,1fr)_36px_minmax(0,1.45fr)] items-center gap-y-4 sm:grid-cols-[minmax(108px,1fr)_52px_minmax(172px,1.4fr)]">
                {/* 第一行：标签 a <-> 对象 10 */}
                <div
                  className={cn(
                    "flex min-h-14 flex-wrap items-center justify-between gap-1 rounded-lg border px-2.5 py-2 transition-all sm:px-3",
                    detail.aTarget
                      ? step === 1 || step === 3
                        ? "border-primary bg-accent shadow-xs"
                        : "border-border bg-card"
                      : "border-dashed border-book-line bg-secondary/40 opacity-65",
                  )}
                >
                  <span className="font-book-mono text-sm font-semibold text-foreground">
                    a
                  </span>
                  <Badge variant={detail.aTarget ? "brand" : "secondary"}>
                    {detail.aTarget ? "标签" : "未绑定"}
                  </Badge>
                </div>

                {/* 中间 SVG 连线区（跨两行） */}
                <div className="row-span-2 flex h-32 items-center justify-center">
                  <svg
                    viewBox="0 0 56 128"
                    className="h-32 w-9 overflow-visible sm:w-14"
                    aria-hidden="true"
                  >
                    <defs>
                      <marker
                        id={`${headingId}-arrow-brand`}
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="6"
                        markerHeight="6"
                        orient="auto"
                      >
                        <path
                          d="M 1 1 L 9 5 L 1 9 z"
                          fill="var(--rp-c-brand)"
                        />
                      </marker>
                      <marker
                        id={`${headingId}-arrow-emerald`}
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="6"
                        markerHeight="6"
                        orient="auto"
                      >
                        <path
                          d="M 1 1 L 9 5 L 1 9 z"
                          fill="var(--book-accent-emerald)"
                        />
                      </marker>
                    </defs>

                    {/* a -> 10 */}
                    {detail.aTarget === "10" && (
                      <line
                        x1="2"
                        y1="28"
                        x2="52"
                        y2="28"
                        stroke="var(--rp-c-brand)"
                        strokeWidth="2.2"
                        markerEnd={`url(#${headingId}-arrow-brand)`}
                      />
                    )}

                    {/* a -> 20 */}
                    {detail.aTarget === "20" && (
                      <path
                        d="M 2 28 C 28 28, 28 100, 52 100"
                        fill="none"
                        stroke="var(--rp-c-brand)"
                        strokeWidth="2.2"
                        markerEnd={`url(#${headingId}-arrow-brand)`}
                      />
                    )}

                    {/* b -> 10 */}
                    {detail.bTarget === "10" && (
                      <path
                        d="M 2 100 C 28 100, 28 28, 52 28"
                        fill="none"
                        stroke="var(--book-accent-emerald)"
                        strokeWidth="2.2"
                        markerEnd={`url(#${headingId}-arrow-emerald)`}
                      />
                    )}
                  </svg>
                </div>

                {/* 对象 10 */}
                <div
                  className={cn(
                    "flex min-h-14 flex-wrap items-center justify-between gap-1.5 rounded-lg border px-2.5 py-2 transition-all sm:px-3",
                    obj10Active
                      ? "border-book-emerald/60 bg-book-emerald-soft"
                      : "border-dashed border-book-line bg-secondary/40 opacity-65",
                  )}
                >
                  <div className="min-w-0">
                    <div className="font-book-mono text-sm font-bold text-foreground">
                      10
                    </div>
                    <div className="font-book-mono text-[0.68rem] whitespace-nowrap text-muted-foreground">
                      int · #0x10a
                    </div>
                  </div>
                  <Badge variant={obj10Active ? "emerald" : "secondary"}>
                    {step === 3 ? "未受影响" : obj10Active ? "对象" : "待创建"}
                  </Badge>
                </div>

                {/* 第二行：标签 b <-> 对象 20 */}
                <div
                  className={cn(
                    "flex min-h-14 flex-wrap items-center justify-between gap-1 rounded-lg border px-2.5 py-2 transition-all sm:px-3",
                    detail.bTarget
                      ? step === 2
                        ? "border-book-emerald bg-book-emerald-soft shadow-xs"
                        : "border-book-emerald/50 bg-card"
                      : "border-dashed border-book-line bg-secondary/40 opacity-65",
                  )}
                >
                  <span className="font-book-mono text-sm font-semibold text-foreground">
                    b
                  </span>
                  <Badge variant={detail.bTarget ? "emerald" : "secondary"}>
                    {detail.bTarget ? "标签" : "未绑定"}
                  </Badge>
                </div>

                {/* 对象 20 */}
                <div
                  className={cn(
                    "flex min-h-14 flex-wrap items-center justify-between gap-1.5 rounded-lg border px-2.5 py-2 transition-all sm:px-3",
                    obj20Active
                      ? "border-primary bg-accent shadow-xs"
                      : "border-dashed border-book-line bg-secondary/30 opacity-60",
                  )}
                >
                  <div className="min-w-0">
                    <div className="font-book-mono text-sm font-bold text-foreground">
                      20
                    </div>
                    <div className="font-book-mono text-[0.68rem] whitespace-nowrap text-muted-foreground">
                      int · #0x14f
                    </div>
                  </div>
                  <Badge variant={obj20Active ? "brand" : "secondary"}>
                    {obj20Active ? "新对象" : "尚未出现"}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="mt-2 rounded-lg border border-book-line bg-book-inset px-3 py-2 text-xs text-muted-foreground">
              关键结论：Python 里的变量赋值不是「改写盒子里的数字」，而是「把名字贴到某个对象上」。
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
