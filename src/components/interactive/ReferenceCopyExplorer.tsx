import { useId, useState } from "react";
import { Link2, Plus, RotateCcw, Unlink } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  PythonCode,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui";
import { cn } from "@/lib/utils";

type CopyMode = "alias" | "shallow" | "deep";
type LastAction = "init" | "outer" | "inner";

interface ModeConfig {
  id: CopyMode;
  label: string;
  setupCode: string;
  outerIdA: string;
  outerIdB: string;
  innerIdA: string;
  innerIdB: string;
  outerShared: boolean;
  innerShared: boolean;
  summary: string;
}

const MODE_CONFIGS: Record<CopyMode, ModeConfig> = {
  alias: {
    id: "alias",
    label: "直接别名 (b = a)",
    setupCode: "a = [1, [2, 3]]\nb = a",
    outerIdA: "#0x100",
    outerIdB: "#0x100",
    innerIdA: "#0x200",
    innerIdB: "#0x200",
    outerShared: true,
    innerShared: true,
    summary: "b 只是 a 的另一个名字，两者外层列表和内层子列表完全共享同一份内存对象。",
  },
  shallow: {
    id: "shallow",
    label: "浅拷贝 (a.copy())",
    setupCode: "a = [1, [2, 3]]\nb = a.copy()",
    outerIdA: "#0x100",
    outerIdB: "#0x140",
    innerIdA: "#0x200",
    innerIdB: "#0x200",
    outerShared: false,
    innerShared: true,
    summary:
      "b 新建了外层列表，但里面的元素只复制了引用——内层子列表 [2, 3] 依然被 a 和 b 共同指向。",
  },
  deep: {
    id: "deep",
    label: "深拷贝 (copy.deepcopy)",
    setupCode: "import copy\n\na = [1, [2, 3]]\nb = copy.deepcopy(a)",
    outerIdA: "#0x100",
    outerIdB: "#0x180",
    innerIdA: "#0x200",
    innerIdB: "#0x280",
    outerShared: false,
    innerShared: false,
    summary: "外层列表和内层子列表都递归复制出了全新对象，a 和 b 从里到外彻底独立。",
  },
};

const MODE_ORDER: readonly CopyMode[] = ["alias", "shallow", "deep"];

function formatList(outer: number, inner: readonly number[]): string {
  return `[${outer}, [${inner.join(", ")}]]`;
}

export function ReferenceCopyExplorer() {
  const [mode, setMode] = useState<CopyMode>("shallow");
  const [outerMutated, setOuterMutated] = useState(false);
  const [appendedItems, setAppendedItems] = useState<number[]>([]);
  const [lastAction, setLastAction] = useState<LastAction>("init");
  const headingId = useId();

  const config = MODE_CONFIGS[mode];

  const aOuter = outerMutated ? 99 : 1;
  const aInner = [2, 3, ...appendedItems];

  const bOuter = config.outerShared ? aOuter : 1;
  const bInner = config.innerShared ? aInner : [2, 3];

  const bOuterChanged = outerMutated && config.outerShared;
  const bInnerChanged = appendedItems.length > 0 && config.innerShared;
  const bAffected = bOuterChanged || bInnerChanged;

  const executedLines: string[] = [config.setupCode];
  if (outerMutated) executedLines.push("a[0] = 99");
  for (const item of appendedItems) {
    executedLines.push(`a[1].append(${item})`);
  }
  const fullCode = executedLines.join("\n");

  const handleModeChange = (nextMode: string) => {
    if (nextMode === "alias" || nextMode === "shallow" || nextMode === "deep") {
      setMode(nextMode);
      setOuterMutated(false);
      setAppendedItems([]);
      setLastAction("init");
    }
  };

  const handleMutateOuter = () => {
    setOuterMutated(true);
    setLastAction("outer");
  };

  const handleAppendInner = () => {
    if (appendedItems.length >= 3) return;
    const nextVal = 4 + appendedItems.length;
    setAppendedItems((prev) => [...prev, nextVal]);
    setLastAction("inner");
  };

  const handleReset = () => {
    setOuterMutated(false);
    setAppendedItems([]);
    setLastAction("init");
  };

  let actionFeedback: string;
  if (lastAction === "init") {
    actionFeedback = config.summary;
  } else if (lastAction === "outer") {
    actionFeedback = config.outerShared
      ? "执行 a[0] = 99 后，因为 a is b 为 True，b[0] 也跟着变成了 99。"
      : "执行 a[0] = 99 只改写了 a 的外层槽位，b 是独立的外层列表，所以 b[0] 仍然是 1。";
  } else {
    actionFeedback = config.innerShared
      ? "执行 a[1].append(...) 修改的是共享的嵌套列表 #0x200，所以 b[1] 也同步多出了新元素。"
      : "执行 a[1].append(...) 只修改了 a 的内层列表 #0x200，b 的内层列表 #0x280 完全不受影响。";
  }

  return (
    <Card aria-labelledby={headingId}>
      <CardHeader className="items-center">
        <div className="min-w-0 flex-1">
          <CardTitle id={headingId}>直接别名、浅拷贝与深拷贝对比</CardTitle>
          <CardDescription>
            切换拷贝方式，分别修改外层元素与嵌套子列表，观察对象 id 与 b 是否跟着变化
          </CardDescription>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleReset}
          disabled={!outerMutated && appendedItems.length === 0}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          重置数据
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        <Tabs value={mode} onValueChange={handleModeChange}>
          <TabsList aria-label="拷贝方式" className="w-full justify-start sm:w-auto">
            {MODE_ORDER.map((key) => (
              <TabsTrigger key={key} value={key}>
                {MODE_CONFIGS[key].label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* 操作按钮区 */}
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-book-line bg-secondary/70 p-3">
          <Button
            variant={outerMutated ? "subtle" : "outline"}
            size="sm"
            onClick={handleMutateOuter}
            disabled={outerMutated}
            className="font-book-mono"
          >
            修改外层：a[0] = 99
          </Button>
          <Button
            variant={appendedItems.length > 0 ? "subtle" : "outline"}
            size="sm"
            onClick={handleAppendInner}
            disabled={appendedItems.length >= 3}
            className="font-book-mono"
          >
            <Plus className="h-3.5 w-3.5" />
            修改内层：a[1].append({4 + appendedItems.length})
          </Button>
          <div className="flex flex-wrap items-center gap-1.5 sm:ml-auto">
            <Badge variant="outline" className="font-book-mono">
              a is b → {config.outerShared ? "True" : "False"}
            </Badge>
            <Badge variant="outline" className="font-book-mono">
              a[1] is b[1] → {config.innerShared ? "True" : "False"}
            </Badge>
          </div>
        </div>

        {/* 代码记录 */}
        <PythonCode code={fullCode} showLineNumbers />

        {/* a 与 b 对象视图 */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" aria-live="polite">
          {/* 变量 a */}
          <div className="rounded-lg border border-book-line bg-background/70 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-book-mono text-sm font-bold text-foreground">
                  a
                </span>
                <Badge variant="brand" className="font-book-mono">
                  外层 id {config.outerIdA}
                </Badge>
              </div>
              <Badge variant="secondary">主动修改方</Badge>
            </div>

            <div className="mt-2.5 overflow-x-auto rounded-md border border-book-line bg-book-inset px-3 py-2 text-[0.84rem]">
              <div className="min-w-max">
                <PythonCode code={formatList(aOuter, aInner)} inline />
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
              <div
                className={cn(
                  "rounded-md border px-2.5 py-1.5 font-book-mono",
                  outerMutated
                    ? "border-primary bg-accent text-foreground"
                    : "border-book-line bg-card text-muted-foreground",
                )}
              >
                <div className="text-[0.68rem] opacity-80">a[0]</div>
                <div className="font-semibold text-foreground">{aOuter}</div>
              </div>
              <div
                className={cn(
                  "rounded-md border px-2.5 py-1.5 font-book-mono",
                  appendedItems.length > 0
                    ? "border-primary bg-accent text-foreground"
                    : "border-book-line bg-card text-muted-foreground",
                )}
              >
                <div className="flex items-center justify-between gap-1 text-[0.68rem] opacity-80">
                  <span>a[1]</span>
                  <span>{config.innerIdA}</span>
                </div>
                <div className="font-semibold text-foreground">
                  [{aInner.join(", ")}]
                </div>
              </div>
            </div>
          </div>

          {/* 变量 b */}
          <div
            className={cn(
              "rounded-lg border p-3.5 transition-colors",
              bAffected
                ? "border-book-amber bg-book-amber-soft/50"
                : "border-book-line bg-background/70",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-book-mono text-sm font-bold text-foreground">
                  b
                </span>
                <Badge
                  variant={config.outerShared ? "amber" : "emerald"}
                  className="font-book-mono"
                >
                  外层 id {config.outerIdB}
                </Badge>
              </div>
              <Badge variant={bAffected ? "amber" : "emerald"}>
                {bAffected ? "b 跟着变了" : "b 未受影响"}
              </Badge>
            </div>

            <div className="mt-2.5 overflow-x-auto rounded-md border border-book-line bg-book-inset px-3 py-2 text-[0.84rem]">
              <div className="min-w-max">
                <PythonCode code={formatList(bOuter, bInner)} inline />
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
              <div
                className={cn(
                  "rounded-md border px-2.5 py-1.5 font-book-mono",
                  bOuterChanged
                    ? "border-book-amber bg-book-amber-soft text-foreground"
                    : "border-book-line bg-card text-muted-foreground",
                )}
              >
                <div className="text-[0.68rem] opacity-80">b[0]</div>
                <div className="font-semibold text-foreground">{bOuter}</div>
              </div>
              <div
                className={cn(
                  "rounded-md border px-2.5 py-1.5 font-book-mono",
                  bInnerChanged
                    ? "border-book-amber bg-book-amber-soft text-foreground"
                    : "border-book-line bg-card text-muted-foreground",
                )}
              >
                <div className="flex items-center justify-between gap-1 text-[0.68rem] opacity-80">
                  <span>b[1]</span>
                  <span>{config.innerIdB}</span>
                </div>
                <div className="font-semibold text-foreground">
                  [{bInner.join(", ")}]
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 结论条 */}
        <div
          aria-live="polite"
          className={cn(
            "flex items-start gap-2 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed",
            config.innerShared
              ? "border-book-amber/40 bg-book-amber-soft text-foreground"
              : "border-book-emerald/40 bg-book-emerald-soft text-foreground",
          )}
        >
          {config.innerShared ? (
            <Link2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-book-amber" />
          ) : (
            <Unlink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-book-emerald" />
          )}
          <div>
            <span className="font-semibold">观察结果：</span>
            <span className="text-muted-foreground">{actionFeedback}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
