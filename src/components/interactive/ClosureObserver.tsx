import { useId, useState } from "react";
import { ArrowRight, Box, Play, RotateCcw } from "lucide-react";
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

const FACTORY_CODE = `def make_counter():
    count = 0

    def step() -> int:
        nonlocal count
        count += 1
        return count

    return step

c1 = make_counter()
c2 = make_counter()`;

type InstanceKey = "c1" | "c2";

interface CallEntry {
  instance: InstanceKey;
  result: number;
}

const LEGB_LAYERS = [
  {
    code: "L",
    name: "Local 局部",
    detail: "step() 内部没有新建 count",
    hit: false,
  },
  {
    code: "E",
    name: "Enclosing 嵌套",
    detail: "命中专属 cell 中的 count，nonlocal 允许改写",
    hit: true,
  },
  {
    code: "G",
    name: "Global 全局",
    detail: "存放 make_counter、c1、c2（本步无需继续向上）",
    hit: false,
  },
  {
    code: "B",
    name: "Builtins 内置",
    detail: "int、print 等内置名称（本步无需继续向上）",
    hit: false,
  },
] as const;

export function ClosureObserver() {
  const [c1Count, setC1Count] = useState(0);
  const [c2Count, setC2Count] = useState(0);
  const [lastCalled, setLastCalled] = useState<InstanceKey | null>(null);
  const [history, setHistory] = useState<CallEntry[]>([]);
  const headingId = useId();

  const callC1 = () => {
    const next = c1Count + 1;
    setC1Count(next);
    setLastCalled("c1");
    setHistory((prev) => [...prev.slice(-5), { instance: "c1", result: next }]);
  };

  const callC2 = () => {
    const next = c2Count + 1;
    setC2Count(next);
    setLastCalled("c2");
    setHistory((prev) => [...prev.slice(-5), { instance: "c2", result: next }]);
  };

  const handleReset = () => {
    setC1Count(0);
    setC2Count(0);
    setLastCalled(null);
    setHistory([]);
  };

  const lastCode =
    lastCalled === "c1"
      ? `c1()  # -> ${c1Count}`
      : lastCalled === "c2"
        ? `c2()  # -> ${c2Count}`
        : "# 点击上方按钮调用 c1() 或 c2()";

  return (
    <Card aria-labelledby={headingId}>
      <CardHeader className="items-center">
        <div className="min-w-0 flex-1">
          <CardTitle id={headingId}>闭包状态与 LEGB 查找链观察器</CardTitle>
          <CardDescription>
            分别调用同一个工厂函数造出的 c1 与 c2，观察它们如何各自守住独立的 nonlocal 状态
          </CardDescription>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleReset}
          disabled={c1Count === 0 && c2Count === 0}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          重置计数器
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 调用按钮与实时结果 */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-book-line bg-secondary/70 p-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="default" size="sm" onClick={callC1} className="font-book-mono">
              <Play className="h-3.5 w-3.5" />
              调用 c1()
            </Button>
            <Button variant="subtle" size="sm" onClick={callC2} className="font-book-mono">
              <Play className="h-3.5 w-3.5" />
              调用 c2()
            </Button>
          </div>

          <div className="overflow-x-auto rounded-md border border-book-line bg-book-inset px-2.5 py-1 text-xs">
            <div className="min-w-max">
              <PythonCode code={lastCode} inline />
            </div>
          </div>
        </div>

        {/* 代码与两个独立闭包 cell */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-6">
            <PythonCode code={FACTORY_CODE} showLineNumbers />
          </div>

          <div className="flex flex-col gap-3 md:col-span-6" aria-live="polite">
            {/* c1 闭包实例 */}
            <div
              className={cn(
                "rounded-lg border p-3.5 transition-colors",
                lastCalled === "c1"
                  ? "border-primary bg-accent/60"
                  : "border-book-line bg-background/70",
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Box className="h-4 w-4 text-primary" />
                  <span className="font-book-mono text-sm font-bold text-foreground">
                    c1
                  </span>
                  <Badge variant="brand" className="font-book-mono">
                    cell @ 0xC1
                  </Badge>
                </div>
                <Badge variant={lastCalled === "c1" ? "emerald" : "secondary"}>
                  {lastCalled === "c1" ? "刚刚更新" : "独立闭包"}
                </Badge>
              </div>

              <div className="mt-2.5 flex items-center justify-between rounded-md border border-book-line bg-book-inset px-3 py-2 text-xs">
                <span className="text-muted-foreground">
                  自由变量 <span className="font-book-mono text-foreground">count</span>
                </span>
                <PythonCode code={`count = ${c1Count}`} inline />
              </div>
            </div>

            {/* c2 闭包实例 */}
            <div
              className={cn(
                "rounded-lg border p-3.5 transition-colors",
                lastCalled === "c2"
                  ? "border-book-emerald bg-book-emerald-soft/60"
                  : "border-book-line bg-background/70",
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Box className="h-4 w-4 text-book-emerald" />
                  <span className="font-book-mono text-sm font-bold text-foreground">
                    c2
                  </span>
                  <Badge variant="emerald" className="font-book-mono">
                    cell @ 0xC2
                  </Badge>
                </div>
                <Badge variant={lastCalled === "c2" ? "emerald" : "secondary"}>
                  {lastCalled === "c2" ? "刚刚更新" : "独立闭包"}
                </Badge>
              </div>

              <div className="mt-2.5 flex items-center justify-between rounded-md border border-book-line bg-book-inset px-3 py-2 text-xs">
                <span className="text-muted-foreground">
                  自由变量 <span className="font-book-mono text-foreground">count</span>
                </span>
                <PythonCode code={`count = ${c2Count}`} inline />
              </div>
            </div>

            {/* 最近调用记录 */}
            <div className="rounded-lg border border-book-line bg-book-inset px-3 py-2 text-xs">
              <div className="font-medium text-muted-foreground">最近调用输出</div>
              <div className="mt-1.5 flex flex-wrap gap-1.5 font-book-mono">
                {history.length === 0 ? (
                  <span className="text-muted-foreground">暂无调用记录</span>
                ) : (
                  history.map((entry, idx) => (
                    <Badge
                      key={idx}
                      variant={entry.instance === "c1" ? "brand" : "emerald"}
                    >
                      {entry.instance}() → {entry.result}
                    </Badge>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* LEGB 查找链 */}
        <div className="rounded-lg border border-book-line bg-background/70 p-3.5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">
              调用 {lastCalled ? `${lastCalled}()` : "step()"} 时对 count 的 LEGB 查找顺序
            </span>
            <Badge variant="outline">
              {lastCalled
                ? `命中 ${lastCalled} 的 E 层 cell`
                : "查找顺序：L → E → G → B"}
            </Badge>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {LEGB_LAYERS.map((layer, index) => (
              <div
                key={layer.code}
                className={cn(
                  "relative rounded-lg border p-2.5 text-xs transition-colors",
                  layer.hit
                    ? "border-book-emerald bg-book-emerald-soft text-foreground"
                    : index === 0
                      ? "border-book-line bg-secondary/70 text-muted-foreground"
                      : "border-dashed border-book-line bg-card/50 text-muted-foreground opacity-65",
                )}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-book-mono font-bold text-foreground">
                    {layer.code} · {layer.name.split(" ")[1]}
                  </span>
                  {layer.hit ? (
                    <Badge variant="emerald">命中</Badge>
                  ) : index === 0 ? (
                    <span className="inline-flex items-center gap-0.5 text-[0.68rem]">
                      跳过 <ArrowRight className="h-3 w-3" />
                    </span>
                  ) : (
                    <span className="text-[0.68rem]">未到达</span>
                  )}
                </div>
                <p className="mt-1 leading-relaxed">{layer.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
