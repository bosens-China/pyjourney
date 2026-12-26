import { useId, useState } from "react";
import { ChevronLeft, ChevronRight, Clock, Cpu, RotateCcw } from "lucide-react";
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

type TaskState = "queued" | "running" | "waiting" | "done";

interface TimelineTick {
  id: number;
  timeLabel: string;
  badgeText: string;
  activeTask: string;
  readyQueue: readonly string[];
  userState: TaskState;
  userNote: string;
  ordersState: TaskState;
  ordersNote: string;
  elapsedSeconds: number;
  explanation: string;
}

const ASYNC_CODE = `async def fetch_user() -> str:
    await asyncio.sleep(2)
    return "Alice"

async def fetch_orders() -> list[str]:
    await asyncio.sleep(3)
    return ["ORD-1"]

async with asyncio.TaskGroup() as tg:
    t1 = tg.create_task(fetch_user())
    t2 = tg.create_task(fetch_orders())`;

const TICKS: readonly TimelineTick[] = [
  {
    id: 0,
    timeLabel: "0.0 s（入队）",
    badgeText: "初始调度",
    activeTask: "事件循环空闲",
    readyQueue: ["fetch_user()", "fetch_orders()"],
    userState: "queued",
    userNote: "在就绪队列等待启动",
    ordersState: "queued",
    ordersNote: "在就绪队列等待启动",
    elapsedSeconds: 0,
    explanation:
      "TaskGroup 把两个协程都包装成 Task 放进事件循环的就绪队列，此时还没有开始耗时等待。",
  },
  {
    id: 1,
    timeLabel: "0.0 s（第 1 次切换）",
    badgeText: "fetch_user 遇 await 挂起",
    activeTask: "fetch_user() → 让出控制权",
    readyQueue: ["fetch_orders()"],
    userState: "waiting",
    userNote: "await sleep(2)，等待至 2.0 s",
    ordersState: "queued",
    ordersNote: "准备接管事件循环",
    elapsedSeconds: 0,
    explanation:
      "单线程先运行 fetch_user()，一遇到 await asyncio.sleep(2) 就立刻挂起，把主线程控制权交还给事件循环，绝不傻等。",
  },
  {
    id: 2,
    timeLabel: "0.0 s（第 2 次切换）",
    badgeText: "fetch_orders 接管并挂起",
    activeTask: "fetch_orders() → 让出控制权",
    readyQueue: [],
    userState: "waiting",
    userNote: "后台等待中（剩余 2.0 s）",
    ordersState: "waiting",
    ordersNote: "await sleep(3)，等待至 3.0 s",
    elapsedSeconds: 0,
    explanation:
      "事件循环几乎在 0.0 s 瞬间切换到就绪队列中的 fetch_orders()；它运行到 await asyncio.sleep(3) 后同样挂起。现在两个 2s、3s 的等待同时在底层重叠计时！",
  },
  {
    id: 3,
    timeLabel: "2.0 s",
    badgeText: "fetch_user 恢复并完成",
    activeTask: "fetch_user() 恢复收尾",
    readyQueue: [],
    userState: "done",
    userNote: '返回 "Alice"',
    ordersState: "waiting",
    ordersNote: "后台继续等待（还剩 1.0 s）",
    elapsedSeconds: 2,
    explanation:
      '到达 2.0 s 时，fetch_user() 的等待结束并回到就绪队列，事件循环立即唤醒它执行 return "Alice"，同时 fetch_orders() 仍在后台推进。',
  },
  {
    id: 4,
    timeLabel: "3.0 s",
    badgeText: "全部并发完成",
    activeTask: "fetch_orders() 恢复收尾",
    readyQueue: [],
    userState: "done",
    userNote: '已完成（"Alice"）',
    ordersState: "done",
    ordersNote: '返回 ["ORD-1"]',
    elapsedSeconds: 3,
    explanation:
      "到达 3.0 s 时，fetch_orders() 苏醒并返回结果，TaskGroup 退出。两个总计需要 5 秒的等待，因为并发重叠只花了 3 秒（节省 2 秒）。",
  },
];

const ELAPSED_BAR_WIDTH: Record<number, string> = {
  0: "w-0",
  2: "w-2/5",
  3: "w-3/5",
};

const STATE_STYLES: Record<
  TaskState,
  { badge: "secondary" | "brand" | "amber" | "emerald"; label: string }
> = {
  queued: { badge: "secondary", label: "就绪排队" },
  running: { badge: "brand", label: "占用主线程" },
  waiting: { badge: "amber", label: "await 挂起等待" },
  done: { badge: "emerald", label: "已完成" },
};

export function EventLoopStepper() {
  const [tickIndex, setTickIndex] = useState(0);
  const headingId = useId();

  const current = TICKS[tickIndex] ?? TICKS[0];
  const maxIndex = TICKS.length - 1;

  return (
    <Card aria-labelledby={headingId}>
      <CardHeader className="items-center">
        <div className="min-w-0 flex-1">
          <CardTitle id={headingId}>
            单线程事件循环调度：await 如何把 5 秒压成 3 秒
          </CardTitle>
          <CardDescription>
            步进观察单线程如何在两个异步任务间靠 await 切换，让 I/O 等待时间完全重叠
          </CardDescription>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setTickIndex(0)}
          disabled={tickIndex === 0}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          重置
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 时间刻度切换条 */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-book-line bg-secondary/70 px-3 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {TICKS.map((tick, idx) => (
              <Button
                key={tick.id}
                variant={idx === tickIndex ? "subtle" : "ghost"}
                size="sm"
                aria-pressed={idx === tickIndex}
                onClick={() => setTickIndex(idx)}
                className="font-book-mono"
              >
                {tick.timeLabel}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setTickIndex((prev) => Math.max(0, prev - 1))}
              disabled={tickIndex === 0}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              上一步
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={() => setTickIndex((prev) => Math.min(maxIndex, prev + 1))}
              disabled={tickIndex === maxIndex}
            >
              下一步
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* 事件循环核心状态条 + 水平时间轴 */}
        <div className="rounded-lg border border-book-line bg-book-inset p-3.5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                <Cpu className="h-3.5 w-3.5 text-primary" />
                主线程当前执行：
              </span>
              <Badge variant="brand" className="font-book-mono">
                {current.activeTask}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-muted-foreground">就绪队列：</span>
              {current.readyQueue.length === 0 ? (
                <Badge variant="secondary">空</Badge>
              ) : (
                current.readyQueue.map((item) => (
                  <Badge key={item} variant="outline" className="font-book-mono">
                    {item}
                  </Badge>
                ))
              )}
            </div>
          </div>

          {/* 时间轴（支持移动端横向滚动） */}
          <div className="overflow-x-auto pb-1">
            <div className="min-w-[440px] space-y-2.5">
              {/* 刻度标尺 */}
              <div className="grid grid-cols-12 items-center text-[0.7rem] text-muted-foreground font-book-mono">
                <div className="col-span-3">任务名称</div>
                <div className="col-span-9 grid grid-cols-3 border-b border-book-line pb-1">
                  <span>0s → 1s</span>
                  <span>1s → 2s</span>
                  <span>2s → 3s</span>
                </div>
              </div>

              {/* 任务 1: fetch_user */}
              <div className="grid grid-cols-12 items-center gap-2">
                <div className="col-span-3 space-y-1">
                  <div className="font-book-mono text-xs font-semibold text-foreground">
                    fetch_user()
                  </div>
                  <Badge variant={STATE_STYLES[current.userState].badge}>
                    {STATE_STYLES[current.userState].label}
                  </Badge>
                  <div className="text-[0.68rem] text-muted-foreground">
                    {current.userNote}
                  </div>
                </div>
                <div className="col-span-9 grid grid-cols-3 gap-1">
                  <div
                    className={cn(
                      "col-span-2 flex h-9 items-center justify-between rounded-md border px-2.5 text-xs transition-colors",
                      tickIndex >= 1 && tickIndex < 3
                        ? "border-book-amber bg-book-amber-soft font-medium text-book-amber"
                        : tickIndex >= 3
                          ? "border-book-emerald/40 bg-book-emerald-soft text-book-emerald"
                          : "border-book-line bg-card/60 text-muted-foreground",
                    )}
                  >
                    <span className="truncate font-book-mono">
                      {tickIndex === 0
                        ? "待运行 (2s)"
                        : tickIndex < 3
                          ? "await sleep(2) 挂起等待"
                          : '0s–2s 完成 → "Alice"'}
                    </span>
                  </div>
                  <div className="col-span-1 flex h-9 items-center justify-center rounded-md border border-dashed border-book-line/70 text-[0.7rem] text-muted-foreground">
                    {tickIndex >= 3 ? "已结束" : "—"}
                  </div>
                </div>
              </div>

              {/* 任务 2: fetch_orders */}
              <div className="grid grid-cols-12 items-center gap-2">
                <div className="col-span-3 space-y-1">
                  <div className="font-book-mono text-xs font-semibold text-foreground">
                    fetch_orders()
                  </div>
                  <Badge variant={STATE_STYLES[current.ordersState].badge}>
                    {STATE_STYLES[current.ordersState].label}
                  </Badge>
                  <div className="text-[0.68rem] text-muted-foreground">
                    {current.ordersNote}
                  </div>
                </div>
                <div className="col-span-9 grid grid-cols-3 gap-1">
                  <div
                    className={cn(
                      "col-span-3 flex h-9 items-center justify-between rounded-md border px-2.5 text-xs transition-colors",
                      tickIndex >= 2 && tickIndex < 4
                        ? "border-book-amber bg-book-amber-soft font-medium text-book-amber"
                        : tickIndex >= 4
                          ? "border-book-emerald/40 bg-book-emerald-soft text-book-emerald"
                          : "border-book-line bg-card/60 text-muted-foreground",
                    )}
                  >
                    <span className="truncate font-book-mono">
                      {tickIndex < 2
                        ? "在就绪队列等待切换 (3s)"
                        : tickIndex < 4
                          ? "await sleep(3) 与 fetch_user 重叠等待中…"
                          : '0s–3s 完成 → ["ORD-1"]'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 代码对照 + 耗时对比 + 说明 */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12" aria-live="polite">
          <div className="md:col-span-6">
            <PythonCode code={ASYNC_CODE} showLineNumbers />
          </div>

          <div className="flex flex-col gap-3 md:col-span-6">
            <div className="rounded-lg border border-book-line bg-background/70 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-primary">
                  这一刻的调度说明
                </span>
                <Badge variant="outline" className="font-book-mono">
                  {current.badgeText}
                </Badge>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                {current.explanation}
              </p>
            </div>

            <div className="rounded-lg border border-book-line bg-secondary/60 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                总耗时对比（单线程并发 vs 顺序阻塞）
              </div>
              <div className="mt-2.5 space-y-2.5 text-xs">
                <div>
                  <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-muted-foreground">
                    <span>顺序阻塞依次执行（2s + 3s）</span>
                    <span className="shrink-0 font-book-mono font-semibold whitespace-nowrap text-foreground">
                      5.0 s
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-border">
                    <div className="h-2 w-full rounded-full bg-muted-foreground/50" />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <span className="font-medium text-book-emerald">
                      asyncio 单线程并发（等待重叠）
                    </span>
                    <span className="shrink-0 font-book-mono font-semibold whitespace-nowrap text-book-emerald">
                      当前 {current.elapsedSeconds}.0 s / 总计 3.0 s
                    </span>
                  </div>
                  <div className="relative h-2 w-full overflow-hidden rounded-full bg-border">
                    <div className="absolute inset-y-0 left-0 w-3/5 rounded-full bg-book-emerald-soft" />
                    <div
                      className={cn(
                        "relative h-2 rounded-full bg-book-emerald transition-all",
                        ELAPSED_BAR_WIDTH[current.elapsedSeconds] ?? "w-0",
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
