import { useId, useState } from "react";
import { CloudRain, Sun, Terminal } from "lucide-react";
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

export function IndentStructureExplorer() {
  const [isRaining, setIsRaining] = useState(false);
  const [line5Indented, setLine5Indented] = useState(false);
  const headingId = useId();

  const line4Runs = isRaining;
  const line5Runs = line5Indented ? isRaining : true;

  const outputs: string[] = [];
  if (line4Runs) outputs.push("记得带伞");
  if (line5Runs) outputs.push("出门去咖啡馆");

  let explanation: string;
  if (isRaining && !line5Indented) {
    explanation =
      "条件成立，先执行缩进在 if 里面的“记得带伞”；接着继续往下走，执行外面的“出门去咖啡馆”。";
  } else if (!isRaining && !line5Indented) {
    explanation =
      "条件不成立，Python 跳过缩进在 if 里面的“记得带伞”；但第 5 行没有缩进，不属于 if，照常执行。";
  } else if (isRaining && line5Indented) {
    explanation =
      "第 4 行和第 5 行都缩进了 4 格，同属 if 内部；因为条件成立，两行都会依次执行。";
  } else {
    explanation =
      "第 4 行和第 5 行都缩进了 4 格，同属 if 内部；条件不成立时，整个代码块一起跳过，屏幕没有任何输出。";
  }

  return (
    <Card aria-labelledby={headingId}>
      <CardHeader>
        <div className="min-w-0 flex-1">
          <CardTitle id={headingId}>缩进如何决定哪几行归 if 管</CardTitle>
          <CardDescription>
            切换天气条件和第 5 行的缩进格数，观察左侧归属线与最终输出的变化
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 两组切换控件 */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-book-line bg-secondary/70 p-3">
            <div className="mb-2 text-xs font-medium text-muted-foreground">
              1. 切换条件 <span className="font-book-mono text-foreground">is_raining</span>
            </div>
            <div
              role="group"
              aria-label="切换天气条件"
              className="grid grid-cols-2 gap-1.5"
            >
              <Button
                variant={isRaining ? "subtle" : "ghost"}
                size="sm"
                aria-pressed={isRaining}
                onClick={() => setIsRaining(true)}
                className="w-full px-2"
              >
                <CloudRain className="h-3.5 w-3.5" />
                True（下雨）
              </Button>
              <Button
                variant={!isRaining ? "subtle" : "ghost"}
                size="sm"
                aria-pressed={!isRaining}
                onClick={() => setIsRaining(false)}
                className="w-full px-2"
              >
                <Sun className="h-3.5 w-3.5" />
                False（晴天）
              </Button>
            </div>
          </div>

          <div className="rounded-lg border border-book-line bg-secondary/70 p-3">
            <div className="mb-2 text-xs font-medium text-muted-foreground">
              2. 调整第 5 行的缩进
            </div>
            <div
              role="group"
              aria-label="调整第 5 行缩进"
              className="grid grid-cols-2 gap-1.5"
            >
              <Button
                variant={!line5Indented ? "subtle" : "ghost"}
                size="sm"
                aria-pressed={!line5Indented}
                onClick={() => setLine5Indented(false)}
                className="w-full px-2"
              >
                0 格（在 if 外面）
              </Button>
              <Button
                variant={line5Indented ? "subtle" : "ghost"}
                size="sm"
                aria-pressed={line5Indented}
                onClick={() => setLine5Indented(true)}
                className="w-full px-2"
              >
                4 格（在 if 里面）
              </Button>
            </div>
          </div>
        </div>

        {/* 代码结构可视化 */}
        <div className="overflow-x-auto rounded-lg border border-book-line bg-book-inset p-3.5 text-[0.86rem] leading-7">
          <div className="min-w-max font-book-mono">
            {/* Line 1 */}
            <div className="flex items-center">
              <span className="w-6 shrink-0 pr-2.5 text-right text-xs text-muted-foreground/75 select-none">
                1
              </span>
              <div className="flex-1 border-l-2 border-transparent py-0.5 pl-2.5">
                <PythonCode
                  code={isRaining ? "is_raining = True" : "is_raining = False"}
                  inline
                />
              </div>
            </div>

            {/* Line 2 (blank) */}
            <div className="flex items-center">
              <span className="w-6 shrink-0 pr-2.5 text-right text-xs text-muted-foreground/75 select-none">
                2
              </span>
              <div
                className="flex-1 border-l-2 border-transparent py-0.5 pl-2.5"
                aria-hidden="true"
              >
                {"\u00A0"}
              </div>
            </div>

            {/* Line 3 */}
            <div className="flex items-center">
              <span className="w-6 shrink-0 pr-2.5 text-right text-xs text-muted-foreground/75 select-none">
                3
              </span>
              <div className="flex flex-1 items-center justify-between gap-6 border-l-2 border-transparent py-0.5 pl-2.5">
                <PythonCode code="if is_raining:" inline />
                <Badge variant={isRaining ? "emerald" : "amber"}>
                  {isRaining ? "条件成立" : "条件不成立"}
                </Badge>
              </div>
            </div>

            {/* Line 4 (always inside if) */}
            <div className="flex items-stretch">
              <span className="flex w-6 shrink-0 items-center justify-end pr-2.5 text-xs text-muted-foreground/75 select-none">
                4
              </span>
              <div
                className={cn(
                  "flex flex-1 items-center justify-between gap-6 border-l-2 py-1 pr-2 pl-2.5 transition-colors",
                  isRaining
                    ? "border-primary bg-accent"
                    : "border-border bg-secondary",
                  line5Indented ? "rounded-tr-md" : "rounded-r-md",
                )}
              >
                <span
                  className={cn(
                    "whitespace-pre transition-opacity",
                    line4Runs ? "opacity-100" : "opacity-65",
                  )}
                >
                  <span
                    aria-label="4个空格缩进"
                    className="text-primary select-none"
                  >
                    ····
                  </span>
                  <PythonCode code='print("记得带伞")' inline />
                </span>
                <Badge variant={line4Runs ? "brand" : "secondary"}>
                  {line4Runs ? "属于 if · 会执行" : "属于 if · 被跳过"}
                </Badge>
              </div>
            </div>

            {/* Line 5 (toggles between inside if and outside if) */}
            <div className={cn("flex items-stretch", !line5Indented && "mt-1")}>
              <span className="flex w-6 shrink-0 items-center justify-end pr-2.5 text-xs text-muted-foreground/75 select-none">
                5
              </span>
              {line5Indented ? (
                <div
                  className={cn(
                    "flex flex-1 items-center justify-between gap-6 rounded-br-md border-l-2 py-1 pr-2 pl-2.5 transition-colors",
                    isRaining
                      ? "border-primary bg-accent"
                      : "border-border bg-secondary",
                  )}
                >
                  <span
                    className={cn(
                      "whitespace-pre transition-opacity",
                      line5Runs ? "opacity-100" : "opacity-65",
                    )}
                  >
                    <span
                      aria-label="4个空格缩进"
                      className="text-primary select-none"
                    >
                      ····
                    </span>
                    <PythonCode code='print("出门去咖啡馆")' inline />
                  </span>
                  <Badge variant={line5Runs ? "brand" : "secondary"}>
                    {line5Runs ? "属于 if · 会执行" : "属于 if · 被跳过"}
                  </Badge>
                </div>
              ) : (
                <div className="flex flex-1 items-center justify-between gap-6 border-l-2 border-transparent py-0.5 pl-2.5">
                  <PythonCode code='print("出门去咖啡馆")' inline />
                  <Badge variant="emerald">在 if 外面 · 总是执行</Badge>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 输出与解释 */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12" aria-live="polite">
          <div className="rounded-lg border border-book-line bg-book-inset p-3.5 sm:col-span-5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <Terminal className="h-3.5 w-3.5 text-muted-foreground" />
              屏幕输出
            </div>
            <div className="mt-2 min-h-11 space-y-1 font-book-mono text-xs leading-relaxed">
              {outputs.length === 0 ? (
                <div className="text-muted-foreground">（无输出）</div>
              ) : (
                outputs.map((line) => (
                  <div key={line} className="font-medium text-book-emerald">
                    {line}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-lg border border-book-line bg-background/70 p-3.5 sm:col-span-7">
            <div className="text-xs font-semibold text-primary">为什么会这样</div>
            <div className="mt-1.5 text-sm leading-relaxed text-foreground">
              {explanation}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
