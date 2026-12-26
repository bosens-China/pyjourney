import { useId, useState } from "react";
import { ArrowUp, ChevronLeft, ChevronRight, Wrench } from "lucide-react";
import {
  Badge, Button, Card, CardContent, CardDescription,
  CardHeader, CardTitle, PythonCode, Tabs, TabsList, TabsTrigger,
} from "@/components/ui";
import { cn } from "@/lib/utils";

type RegionId = "error" | "code" | "location";

interface TracebackCase {
  id: string;
  tabLabel: string;
  tabHint: string;
  hasHeader: boolean;
  locationLine: string;
  codeLine: string;
  pointerLine: string;
  errorLine: string;
  explanations: Record<RegionId, string>;
  fixTip: string;
}

const READING_ORDER: readonly {
  step: number;
  region: RegionId;
  shortLabel: string;
  fullTitle: string;
}[] = [
  { step: 1, region: "error", shortLabel: "先看最底行", fullTitle: "第 1 步（最底行）：错误类型与原因" },
  { step: 2, region: "code", shortLabel: "再看指针位置", fullTitle: "第 2 步（代码与指针）：出问题的代码片段" },
  { step: 3, region: "location", shortLabel: "最后看行号", fullTitle: "第 3 步（文件与行号）：回编辑器精确定位" },
];

const ACTIVE_REGION_STYLES: Record<RegionId, string> = {
  error: "border-book-crimson bg-book-crimson-soft",
  code: "border-book-amber bg-book-amber-soft",
  location: "border-primary bg-accent",
};

const ROW_BTN_CLASS =
  "mt-1 flex w-full cursor-pointer items-start gap-3 rounded-md border-l-2 bg-transparent px-2.5 py-1.5 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring";

const TRACEBACK_CASES: readonly TracebackCase[] = [
  {
    id: "name-error",
    tabLabel: "NameError",
    tabHint: "变量名拼错",
    hasHeader: true,
    locationLine: '  File "cafe_bill.py", line 4, in <module>',
    codeLine: "    print(totla)",
    pointerLine: "          ^^^^^",
    errorLine: "NameError: name 'totla' is not defined. Did you mean: 'total'?",
    explanations: {
      error: "先看最底行：NameError 表示 Python 不认识 totla 这个名字；Python 3.15 还贴心地猜出了你原本想写的是 total。",
      code: "往上扫一眼代码：^^^^^ 像荧光笔一样直接画在 totla 下方，不用整行肉眼找错。",
      location: "最后看文件与行号：去 cafe_bill.py 的第 4 行修改即可。",
    },
    fixTip: "把第 4 行的 totla 改回之前定义过的 total。",
  },
  {
    id: "zero-division",
    tabLabel: "ZeroDivisionError",
    tabHint: "除以零",
    hasHeader: true,
    locationLine: '  File "score.py", line 3, in <module>',
    codeLine: "    average = score / count",
    pointerLine: "              ~~~~~~^~~~~~~",
    errorLine: "ZeroDivisionError: division by zero",
    explanations: {
      error: "先看最底行：ZeroDivisionError 告诉你触发了“除以零”，这在数学和 Python 里都是不允许的。",
      code: "往上看到底是哪一次除法出错：~~~~~~^~~~~~~ 标出了整个 score / count 表达式，^ 精准指着除号 /，说明此刻 count 等于 0。",
      location: "最后看文件与行号：打开 score.py 第 3 行，顺便往上看 count 为什么变成了 0。",
    },
    fixTip: "在除法前先判断 if count > 0:，或确认 count 没有被误设为 0。",
  },
  {
    id: "syntax-error",
    tabLabel: "SyntaxError",
    tabHint: "漏写冒号",
    hasHeader: false,
    locationLine: '  File "exam.py", line 2',
    codeLine: "    if score >= 60",
    pointerLine: "                  ^",
    errorLine: "SyntaxError: expected ':'",
    explanations: {
      error: "先看最底行：SyntaxError 说明代码还没开始运行就因为格式不合语法被拦下了，expected ':' 直接告诉你少了一个英文冒号。",
      code: "往上看到指针 ^ 停在行尾 60 的正后方，那里正是 if 语句必须补上冒号的位置。",
      location: "最后看文件与行号：回到 exam.py 第 2 行补全语法即可。",
    },
    fixTip: "在第 2 行末尾加上英文冒号，写成 if score >= 60:。",
  },
];

export function TracebackAnatomy() {
  const [caseId, setCaseId] = useState(TRACEBACK_CASES[0].id);
  const [stepIndex, setStepIndex] = useState(0);
  const headingId = useId();

  const currentCase =
    TRACEBACK_CASES.find((item) => item.id === caseId) ?? TRACEBACK_CASES[0];
  const currentStep = READING_ORDER[stepIndex] ?? READING_ORDER[0];
  const activeRegion = currentStep.region;

  const selectRegion = (region: RegionId) => {
    const found = READING_ORDER.findIndex((item) => item.region === region);
    if (found !== -1) setStepIndex(found);
  };

  const handleCaseChange = (nextId: string) => {
    setCaseId(nextId);
    setStepIndex(0);
  };

  const regionStyle = (region: RegionId) =>
    activeRegion === region
      ? ACTIVE_REGION_STYLES[region]
      : "border-transparent bg-transparent hover:bg-secondary/80";

  return (
    <Card aria-labelledby={headingId}>
      <CardHeader className="items-center">
        <div className="min-w-0 flex-1">
          <CardTitle id={headingId}>从下往上拆解一条 Python 3.15 报错信息</CardTitle>
          <CardDescription>
            切换常见报错类型，按 1 → 2 → 3 顺序或直接点击报错区域查看含义
          </CardDescription>
        </div>
        <Badge variant="secondary">
          <ArrowUp className="h-3.5 w-3.5 text-primary" />
          从下往上读
        </Badge>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 报错示例 Tabs */}
        <Tabs value={currentCase.id} onValueChange={handleCaseChange}>
          <TabsList aria-label="报错示例" className="w-full justify-start sm:w-auto">
            {TRACEBACK_CASES.map((item) => (
              <TabsTrigger key={item.id} value={item.id}>
                <span className="font-book-mono">{item.tabLabel}</span>
                <span className="text-[0.72rem] opacity-80">· {item.tabHint}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* 推荐阅读顺序步进条 */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-book-line bg-secondary/70 px-3 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-medium text-muted-foreground">
              推荐阅读顺序：
            </span>
            {READING_ORDER.map((item, idx) => {
              const isCurrent = idx === stepIndex;
              return (
                <Button
                  key={item.region}
                  variant={isCurrent ? "subtle" : "ghost"}
                  size="sm"
                  aria-pressed={isCurrent}
                  onClick={() => setStepIndex(idx)}
                >
                  {item.step}. {item.shortLabel}
                </Button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="icon"
              aria-label="上一步"
              onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
              disabled={stepIndex === 0}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="下一步"
              onClick={() =>
                setStepIndex((prev) => Math.min(READING_ORDER.length - 1, prev + 1))
              }
              disabled={stepIndex === READING_ORDER.length - 1}
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* 可点击解剖的 Traceback 区域 */}
        <div className="overflow-x-auto rounded-lg border border-book-line bg-book-inset p-3.5 text-[0.84rem] leading-6">
          <div className="min-w-max font-book-mono">
            {currentCase.hasHeader && (
              <div className="px-2.5 py-0.5 whitespace-pre text-muted-foreground">
                Traceback (most recent call last):
              </div>
            )}

            <button
              type="button"
              onClick={() => selectRegion("location")}
              className={cn(ROW_BTN_CLASS, regionStyle("location"))}
            >
              <Badge
                variant={activeRegion === "location" ? "brand" : "outline"}
                className="w-20 justify-center rounded px-1.5 py-0.5 font-sans text-[0.7rem]"
              >
                ③ 行号
              </Badge>
              <span className="whitespace-pre text-foreground">
                {currentCase.locationLine}
              </span>
            </button>

            <button
              type="button"
              onClick={() => selectRegion("code")}
              className={cn(ROW_BTN_CLASS, regionStyle("code"))}
            >
              <Badge
                variant={activeRegion === "code" ? "amber" : "outline"}
                className="mt-0.5 w-20 justify-center rounded px-1.5 py-0.5 font-sans text-[0.7rem]"
              >
                ② 位置
              </Badge>
              <span className="flex flex-col whitespace-pre">
                <PythonCode code={currentCase.codeLine} inline />
                <span className="font-semibold text-book-crimson">
                  {currentCase.pointerLine}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => selectRegion("error")}
              className={cn(ROW_BTN_CLASS, regionStyle("error"))}
            >
              <Badge
                variant={activeRegion === "error" ? "crimson" : "outline"}
                className="w-20 justify-center rounded px-1.5 py-0.5 font-sans text-[0.7rem]"
              >
                ① 先看这里
              </Badge>
              <span className="font-semibold whitespace-pre text-book-crimson">
                {currentCase.errorLine}
              </span>
            </button>
          </div>
        </div>

        {/* 解读与修复建议 */}
        <div className="space-y-3" aria-live="polite">
          <div className="rounded-lg border border-book-line bg-background/70 p-3.5">
            <div className="text-xs font-semibold text-primary">
              {currentStep.fullTitle}
            </div>
            <div className="mt-1.5 text-sm leading-relaxed text-foreground">
              {currentCase.explanations[activeRegion]}
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-lg border border-book-emerald/30 bg-book-emerald-soft px-3.5 py-2.5 text-xs leading-relaxed text-foreground">
            <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0 text-book-emerald" />
            <div>
              <span className="font-semibold text-book-emerald">怎么修：</span>
              <span className="text-muted-foreground">{currentCase.fixTip}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
