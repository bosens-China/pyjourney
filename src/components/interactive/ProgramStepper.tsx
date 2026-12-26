import { useId, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, Terminal } from "lucide-react";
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

const UNIT_PRICE = 28;
const MAX_STEP = 4;

interface MemoryItem {
  name: string;
  value: number;
  definedAtStep: number;
}

export function ProgramStepper() {
  const [cups, setCups] = useState(3);
  const [step, setStep] = useState(0);
  const headingId = useId();
  const cupsLabelId = useId();
  const stepLabelId = useId();

  const total = cups * UNIT_PRICE;

  const codeLines = [
    `cups = ${cups}`,
    `unit_price = ${UNIT_PRICE}`,
    "total = cups * unit_price",
    'print(f"一共需要支付 {total} 元")',
  ] as const;

  const stepDescriptions: readonly string[] = [
    "程序准备就绪，还没有运行任何一行。点击「下一步」或拖动进度条，跟着 Python 逐行往下读。",
    `把咖啡杯数 ${cups} 记进名为 cups 的标签里，后面的步骤随时可以取用它。`,
    `把每杯单价 ${UNIT_PRICE} 记进 unit_price，电脑现在同时记住了杯数和单价。`,
    `取出 cups（${cups}）和 unit_price（${UNIT_PRICE}）相乘，算出结果 ${total}，再贴上 total 标签。`,
    `把 total（${total}）填进一句话里，通过 print 显示到屏幕上，程序顺利结束。`,
  ];

  const allMemory: readonly MemoryItem[] = [
    { name: "cups", value: cups, definedAtStep: 1 },
    { name: "unit_price", value: UNIT_PRICE, definedAtStep: 2 },
    { name: "total", value: total, definedAtStep: 3 },
  ];
  const visibleMemory = allMemory.filter((item) => step >= item.definedAtStep);

  const handleReset = () => {
    setStep(0);
    setCups(3);
  };

  return (
    <Card aria-labelledby={headingId}>
      <CardHeader className="items-center">
        <div className="min-w-0 flex-1">
          <CardTitle id={headingId}>跟着电脑逐行执行一段结账程序</CardTitle>
          <CardDescription>
            先调一下买几杯咖啡，再一步步观察电脑如何记忆数据并输出结果
          </CardDescription>
        </div>
        <Button variant="outline" size="sm" onClick={handleReset}>
          <RotateCcw className="h-3.5 w-3.5" />
          重置
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 参数调节与步骤控制 */}
        <div className="grid grid-cols-1 gap-3 rounded-lg border border-book-line bg-secondary/70 p-3.5 sm:grid-cols-2">
          <div className="flex flex-col justify-between gap-1.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span id={cupsLabelId} className="font-medium text-muted-foreground">
                更改第 1 行的杯数{" "}
                <span className="font-book-mono text-foreground">cups</span>
              </span>
              <Badge
                variant="brand"
                className="shrink-0 whitespace-nowrap font-book-mono tabular-nums"
              >
                {cups} 杯
              </Badge>
            </div>
            <Slider
              aria-labelledby={cupsLabelId}
              min={1}
              max={6}
              step={1}
              value={[cups]}
              onValueChange={(values) => {
                const next = values[0];
                if (next !== undefined) setCups(next);
              }}
            />
          </div>

          <div className="flex flex-col justify-between gap-1.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span id={stepLabelId} className="font-medium text-muted-foreground">
                执行进度
              </span>
              <Badge
                variant="outline"
                className="shrink-0 whitespace-nowrap tabular-nums"
              >
                {step === 0 ? "准备运行（0 / 4）" : `第 ${step} / ${MAX_STEP} 行`}
              </Badge>
            </div>
            <Slider
              aria-labelledby={stepLabelId}
              min={0}
              max={MAX_STEP}
              step={1}
              value={[step]}
              onValueChange={(values) => {
                const next = values[0];
                if (next !== undefined) setStep(next);
              }}
            />
          </div>
        </div>

        {/* 主体：左侧代码 + 右侧状态 */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="flex flex-col justify-between rounded-lg border border-book-line bg-book-inset p-3.5 md:col-span-7">
            <div>
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="font-book-mono font-medium text-foreground">
                  cafe_bill.py
                </span>
                <span>点击任意一行可直接跳转</span>
              </div>

              <div className="overflow-x-auto pb-1">
                <div className="min-w-max space-y-1 text-[0.85rem] leading-7">
                  {codeLines.map((line, index) => {
                    const lineNumber = index + 1;
                    const isActive = step === lineNumber;
                    const isDone = step > lineNumber;

                    return (
                      <button
                        key={lineNumber}
                        type="button"
                        onClick={() => setStep(lineNumber)}
                        className={cn(
                          "flex w-full cursor-pointer items-center gap-2 rounded-md border-l-2 px-2 py-1 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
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

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-book-line pt-3">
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

          <div className="flex flex-col gap-3 md:col-span-5" aria-live="polite">
            <div className="rounded-lg border border-book-line bg-background/70 p-3.5">
              <div className="text-xs font-semibold tracking-wide text-primary">
                这一步在做什么
              </div>
              <div className="mt-1.5 text-sm leading-relaxed text-foreground">
                {stepDescriptions[step]}
              </div>
            </div>

            <div className="rounded-lg border border-book-line bg-background/70 p-3.5">
              <div className="text-xs font-semibold tracking-wide text-muted-foreground">
                电脑此刻记住的数据
              </div>
              {visibleMemory.length === 0 ? (
                <div className="mt-2 text-xs text-muted-foreground">
                  还没有记住任何数据
                </div>
              ) : (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {visibleMemory.map((item) => {
                    const isFresh = step === item.definedAtStep;
                    return (
                      <div
                        key={item.name}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-book-mono text-xs transition-colors",
                          isFresh
                            ? "border-primary bg-accent text-foreground"
                            : "border-book-line bg-card text-foreground",
                        )}
                      >
                        <span className="text-muted-foreground">{item.name}</span>
                        <span aria-hidden="true" className="text-muted-foreground">
                          =
                        </span>
                        <span className="font-semibold text-foreground">
                          {item.value}
                        </span>
                        {isFresh && (
                          <Badge variant="brand" className="ml-0.5 px-1.5 py-0 text-[0.66rem]">
                            刚写入
                          </Badge>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="rounded-lg border border-book-line bg-book-inset p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground">
                <Terminal className="h-3.5 w-3.5 text-muted-foreground" />
                屏幕输出
              </div>
              <div className="mt-2 min-h-6 font-book-mono text-xs leading-relaxed">
                {step === MAX_STEP ? (
                  <span className="font-medium text-book-emerald">
                    一共需要支付 {total} 元
                  </span>
                ) : (
                  <span className="text-muted-foreground">等待第 4 行输出…</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
