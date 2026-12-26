import { useId, useState } from "react";
import { ArrowRight, Play, RefreshCw, RotateCcw, Terminal } from "lucide-react";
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

const ITEMS = [10, 20, 30] as const;

type ActionKind = "init" | "next" | "stop" | "loop-it" | "loop-nums";

interface ActionSnapshot {
  kind: ActionKind;
  code: string;
  output: string;
  explanation: string;
}

export function IteratorCursorExplorer() {
  const [cursor, setCursor] = useState(0);
  const [raisedStop, setRaisedStop] = useState(false);
  const [snapshot, setSnapshot] = useState<ActionSnapshot>({
    kind: "init",
    code: "nums = [10, 20, 30]\nit = iter(nums)",
    output: "it 已就绪，游标停在第 0 个元素之前",
    explanation:
      "nums 是可迭代的列表容器；调用 iter(nums) 会生成一个独立的单向游标 it，准备从头读取元素。",
  });
  const headingId = useId();

  const isExhausted = cursor >= ITEMS.length;

  const handleNext = () => {
    if (cursor < ITEMS.length) {
      const value = ITEMS[cursor];
      const nextCursor = cursor + 1;
      setCursor(nextCursor);
      setRaisedStop(false);
      setSnapshot({
        kind: "next",
        code: "next(it)",
        output: `${value}`,
        explanation:
          nextCursor < ITEMS.length
            ? `next(it) 取出当前游标指向的 ${value}，并把游标往前推进 1 格（注意原列表 nums 依然完整保存着 3 个元素）。`
            : `next(it) 取出最后一个元素 ${value}，游标已跨过末尾。下一次再调用 next(it) 就会触发 StopIteration。`,
      });
    } else {
      setRaisedStop(true);
      setSnapshot({
        kind: "stop",
        code: "next(it)",
        output: "StopIteration",
        explanation:
          "游标已经走到了终点，迭代器不会自动倒带回第 0 格，因此 Python 抛出 StopIteration 通知“没有下一个元素了”。",
      });
    }
  };

  const handleSecondForIt = () => {
    const remaining = ITEMS.slice(cursor);
    setRaisedStop(false);
    if (remaining.length === 0) {
      setSnapshot({
        kind: "loop-it",
        code: "for x in it:\n    print(x)",
        output: "（无任何输出，循环体一次也没有执行）",
        explanation:
          "for 循环内部会调用 iter(it) 获取迭代器，但迭代器的 __iter__() 返回的还是它自己！因为 it 的游标已经停在终点，立即收到 StopIteration，于是整轮循环直接结束。",
      });
    } else {
      setCursor(ITEMS.length);
      setSnapshot({
        kind: "loop-it",
        code: "for x in it:\n    print(x)",
        output: remaining.join("\n"),
        explanation: `对同一个迭代器 it 执行 for 循环，只会从当前游标位置继续往后消费剩下的 ${remaining.length} 个元素（${remaining.join("、")}），用完后 it 也就耗尽了。`,
      });
    }
  };

  const handleForNums = () => {
    setRaisedStop(false);
    setSnapshot({
      kind: "loop-nums",
      code: "for x in nums:\n    print(x)",
      output: ITEMS.join("\n"),
      explanation:
        "列表 nums 是容器（可迭代对象），不是迭代器。每次对 nums 执行 for 循环，Python 都会自动调用 iter(nums) 现造一个全新的游标，所以无论遍历多少遍都能完整输出 10、20、30，而且完全不影响旧游标 it。",
    });
  };

  const handleReset = () => {
    setCursor(0);
    setRaisedStop(false);
    setSnapshot({
      kind: "init",
      code: "nums = [10, 20, 30]\nit = iter(nums)",
      output: "it 已重置，游标回到起点（index = 0）",
      explanation:
        "重新调用 iter(nums) 会创建一个全新游标绑定到 it，可以再次从 10 开始逐步消耗。",
    });
  };

  return (
    <Card aria-labelledby={headingId}>
      <CardHeader className="items-center">
        <div className="min-w-0 flex-1">
          <CardTitle id={headingId}>
            容器 vs 迭代器游标：为什么迭代器只能遍历一次
          </CardTitle>
          <CardDescription>
            点击 next(it) 推进单向游标，对比再次遍历 it 与遍历原列表 nums 的区别
          </CardDescription>
        </div>
        <Button variant="outline" size="sm" onClick={handleReset}>
          <RotateCcw className="h-3.5 w-3.5" />
          重置 it = iter(nums)
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 容器与游标状态可视化 */}
        <div className="rounded-lg border border-book-line bg-book-inset p-3.5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-book-mono font-semibold text-foreground">
                nums = [10, 20, 30]
              </span>
              <Badge variant="outline">可迭代容器（可反复遍历）</Badge>
            </div>
            <Badge
              variant={
                raisedStop ? "crimson" : isExhausted ? "amber" : "emerald"
              }
              className="font-book-mono"
            >
              {raisedStop
                ? "StopIteration（已耗尽）"
                : isExhausted
                  ? "it 游标已到达末尾"
                  : `it 下一个待取位置：索引 ${cursor}`}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {ITEMS.map((val, idx) => {
              const isConsumed = idx < cursor;
              const isCurrent = idx === cursor;

              return (
                <div
                  key={val}
                  className={cn(
                    "flex flex-col items-center rounded-lg border px-2.5 py-2.5 transition-colors",
                    isCurrent
                      ? "border-primary bg-accent"
                      : isConsumed
                        ? "border-book-line bg-secondary/50 opacity-65"
                        : "border-book-line bg-card",
                  )}
                >
                  <span className="font-book-mono text-[0.7rem] text-muted-foreground">
                    nums[{idx}]
                  </span>
                  <span className="mt-1 font-book-mono text-base font-semibold text-foreground">
                    {val}
                  </span>
                  <span
                    className={cn(
                      "mt-1.5 rounded-full px-2 py-0.5 text-[0.68rem] font-medium whitespace-nowrap",
                      isCurrent
                        ? "bg-primary text-primary-foreground"
                        : isConsumed
                          ? "bg-secondary text-muted-foreground"
                          : "bg-secondary/70 text-muted-foreground",
                    )}
                  >
                    {isCurrent
                      ? "▲ it 指向此处"
                      : isConsumed
                        ? "已取出"
                        : "待读取"}
                  </span>
                </div>
              );
            })}

            {/* 终点哨兵格 */}
            <div
              className={cn(
                "flex flex-col items-center justify-center rounded-lg border border-dashed px-2.5 py-2.5 transition-colors",
                isExhausted
                  ? raisedStop
                    ? "border-book-crimson bg-book-crimson-soft"
                    : "border-book-amber bg-book-amber-soft"
                  : "border-book-line bg-card/40",
              )}
            >
              <span className="font-book-mono text-[0.7rem] text-muted-foreground">
                末尾终点
              </span>
              <span
                className={cn(
                  "mt-1 font-book-mono text-xs font-semibold",
                  raisedStop
                    ? "text-book-crimson"
                    : isExhausted
                      ? "text-book-amber"
                      : "text-muted-foreground",
                )}
              >
                StopIteration
              </span>
              {isExhausted && (
                <span
                  className={cn(
                    "mt-1.5 rounded-full px-2 py-0.5 text-[0.68rem] font-medium whitespace-nowrap",
                    raisedStop
                      ? "bg-book-crimson text-primary-foreground"
                      : "bg-book-amber-soft text-book-amber",
                  )}
                >
                  ▲ it 停在终点
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 操作按钮区 */}
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="default" size="sm" onClick={handleNext}>
            <ArrowRight className="h-3.5 w-3.5" />
            执行 next(it)
          </Button>
          <Button variant="secondary" size="sm" onClick={handleSecondForIt}>
            <Play className="h-3.5 w-3.5" />
            执行 for x in it:
          </Button>
          <Button variant="outline" size="sm" onClick={handleForNums}>
            <RefreshCw className="h-3.5 w-3.5" />
            执行 for x in nums:
          </Button>
        </div>

        {/* 最近执行语句与结果解读 */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12" aria-live="polite">
          <div className="space-y-2 rounded-lg border border-book-line bg-book-inset p-3.5 md:col-span-5">
            <div className="text-xs font-semibold text-muted-foreground">
              刚执行的语句
            </div>
            <PythonCode code={snapshot.code} />
            <div className="flex items-center gap-1.5 pt-1 text-xs font-semibold text-muted-foreground">
              <Terminal className="h-3.5 w-3.5" />
              返回 / 屏幕输出
            </div>
            <div
              className={cn(
                "rounded-md border border-book-line bg-card px-2.5 py-2 font-book-mono text-xs whitespace-pre-wrap",
                snapshot.kind === "stop"
                  ? "font-semibold text-book-crimson"
                  : snapshot.kind === "loop-it" && snapshot.output.includes("无任何输出")
                    ? "text-book-amber"
                    : "font-medium text-book-emerald",
              )}
            >
              {snapshot.output}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-lg border border-book-line bg-background/70 p-3.5 md:col-span-7">
            <div>
              <div className="text-xs font-semibold text-primary">
                底层发生了什么
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                {snapshot.explanation}
              </p>
            </div>

            <div className="rounded-md border border-book-line bg-secondary/60 px-3 py-2 text-xs leading-relaxed text-muted-foreground">
              核心区分：列表 <span className="font-book-mono text-foreground">nums</span>{" "}
              只负责存数据（每次 <span className="font-book-mono text-foreground">iter(nums)</span>{" "}
              都发一个新游标）；迭代器{" "}
              <span className="font-book-mono text-foreground">it</span>{" "}
              本身就是游标，走完即空。
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
