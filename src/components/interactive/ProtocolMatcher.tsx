import { useId, useState } from "react";
import { CheckCircle2, FileCheck2, ShieldAlert, XCircle } from "lucide-react";
import {
  Badge,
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

interface CheckItem {
  label: string;
  detail: string;
  passed: boolean;
}

interface CandidateClass {
  id: string;
  className: string;
  tabHint: string;
  code: string;
  callCode: string;
  isMatch: boolean;
  verdictTitle: string;
  verdictBadge: string;
  tyOutput: string;
  explanation: string;
  checks: readonly CheckItem[];
}

const PROTOCOL_CODE = `from typing import Protocol

class Writable(Protocol):
    def write(self, data: str) -> int: ...

def save_report(target: Writable, text: str) -> int:
    return target.write(text)`;

const CANDIDATES: readonly CandidateClass[] = [
  {
    id: "file-logger",
    className: "FileLogger",
    tabHint: "签名完全匹配",
    code: `class FileLogger:  # 没有继承 Writable
    def write(self, data: str) -> int:
        return len(data)`,
    callCode: 'save_report(FileLogger(), "ok")',
    isMatch: true,
    verdictTitle: "结构子类型匹配通过",
    verdictBadge: "ty check 通过",
    tyOutput: "All checks passed!",
    explanation:
      "FileLogger 虽然没有写 class FileLogger(Writable):，但它定义了同名方法 write，且参数类型 (str) 与返回值类型 (int) 与协议完全一致，因此自动满足 Writable 协议。",
    checks: [
      {
        label: "存在方法 write",
        detail: "类体中定义了可调用的 write 方法",
        passed: true,
      },
      {
        label: "参数类型兼容 (data: str)",
        detail: "接收 str，与协议要求的 data: str 一致",
        passed: true,
      },
      {
        label: "返回类型兼容 (-> int)",
        detail: "返回 int，符合协议约定 -> int",
        passed: true,
      },
    ],
  },
  {
    id: "byte-writer",
    className: "ByteWriter",
    tabHint: "参数或返回类型不符",
    code: `class ByteWriter:  # 没有继承 Writable
    def write(self, data: bytes) -> None:
        pass`,
    callCode: 'save_report(ByteWriter(), "ok")',
    isMatch: false,
    verdictTitle: "方法签名类型不兼容",
    verdictBadge: "ty check 报错",
    tyOutput:
      "error[invalid-argument-type]: Argument to function `save_report` is incorrect: Expected `Writable`, found `ByteWriter` (incompatible method `write`)",
    explanation:
      "ByteWriter 虽然有 write 方法，但要求传入 bytes 而非 str，返回值也是 None 而非 int。结构子类型不只看方法名，还会严格核对参数和返回值契约。",
    checks: [
      {
        label: "存在方法 write",
        detail: "类体中定义了 write 方法",
        passed: true,
      },
      {
        label: "参数类型兼容 (data: str)",
        detail: "期望接收 str，实际签名为 data: bytes，无法接受字符串",
        passed: false,
      },
      {
        label: "返回类型兼容 (-> int)",
        detail: "期望返回 int，实际返回 None",
        passed: false,
      },
    ],
  },
  {
    id: "read-only-cache",
    className: "ReadOnlyCache",
    tabHint: "缺少必需方法",
    code: `class ReadOnlyCache:  # 没有继承 Writable
    def read(self) -> str:
        return "cached"`,
    callCode: 'save_report(ReadOnlyCache(), "ok")',
    isMatch: false,
    verdictTitle: "缺少协议要求的 write 方法",
    verdictBadge: "ty check 报错",
    tyOutput:
      "error[invalid-argument-type]: Argument to function `save_report` is incorrect: Expected `Writable`, found `ReadOnlyCache` (missing attribute `write`)",
    explanation:
      "ReadOnlyCache 只实现了 read()，没有提供 Writable 协议规定的 write() 方法。静态类型检查器会在运行前就拦截这次传入，避免运行时才报 AttributeError。",
    checks: [
      {
        label: "存在方法 write",
        detail: "只找到 read，未定义 write 方法",
        passed: false,
      },
      {
        label: "参数类型兼容 (data: str)",
        detail: "缺少 write 方法，无法核对参数签名",
        passed: false,
      },
      {
        label: "返回类型兼容 (-> int)",
        detail: "缺少 write 方法，无法核对返回类型",
        passed: false,
      },
    ],
  },
];

export function ProtocolMatcher() {
  const [selectedId, setSelectedId] = useState(CANDIDATES[0].id);
  const headingId = useId();

  const current =
    CANDIDATES.find((item) => item.id === selectedId) ?? CANDIDATES[0];

  return (
    <Card aria-labelledby={headingId}>
      <CardHeader className="items-center">
        <div className="min-w-0 flex-1">
          <CardTitle id={headingId}>
            不继承也能通过检查：Protocol 结构子类型匹配器
          </CardTitle>
          <CardDescription>
            切换 3 个未继承 Writable 的候选类，观察静态检查器 ty 如何按“结构签名”核对是否达标
          </CardDescription>
        </div>
        <Badge variant="brand">
          <FileCheck2 className="h-3.5 w-3.5" />
          无需显式继承
        </Badge>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 候选类切换 */}
        <Tabs value={current.id} onValueChange={setSelectedId}>
          <TabsList aria-label="选择候选类" className="w-full justify-start sm:w-auto">
            {CANDIDATES.map((item) => (
              <TabsTrigger key={item.id} value={item.id}>
                <span className="font-book-mono">{item.className}</span>
                <span className="text-[0.72rem] opacity-80">· {item.tabHint}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* 左侧协议与候选类代码 + 右侧检查清单 */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="space-y-3 md:col-span-7">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-muted-foreground">
                  协议定义与接收方函数
                </span>
                <Badge variant="secondary" className="font-book-mono">
                  Writable(Protocol)
                </Badge>
              </div>
              <PythonCode code={PROTOCOL_CODE} showLineNumbers />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-muted-foreground">
                  当前候选类（未写继承括号）
                </span>
                <Badge variant="outline" className="font-book-mono">
                  {current.className}
                </Badge>
              </div>
              <PythonCode code={current.code} showLineNumbers />
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-medium text-muted-foreground">
                尝试传入 save_report
              </div>
              <PythonCode code={current.callCode} />
            </div>
          </div>

          <div className="flex flex-col gap-3 md:col-span-5" aria-live="polite">
            {/* 逐项对比清单 */}
            <div className="rounded-lg border border-book-line bg-background/70 p-3.5">
              <div className="text-xs font-semibold tracking-wide text-muted-foreground">
                结构签名逐项核对
              </div>
              <ul className="mt-2.5 space-y-2">
                {current.checks.map((item) => (
                  <li
                    key={item.label}
                    className={cn(
                      "flex items-start gap-2 rounded-md border px-2.5 py-2 text-xs transition-colors",
                      item.passed
                        ? "border-book-emerald/30 bg-book-emerald-soft"
                        : "border-book-crimson/30 bg-book-crimson-soft",
                    )}
                  >
                    {item.passed ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-book-emerald" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-book-crimson" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-foreground">
                        {item.label}
                      </div>
                      <div className="mt-0.5 leading-relaxed text-muted-foreground">
                        {item.detail}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* ty 检查结论 */}
            <div
              className={cn(
                "rounded-lg border p-3.5",
                current.isMatch
                  ? "border-book-emerald/35 bg-book-emerald-soft"
                  : "border-book-crimson/35 bg-book-crimson-soft",
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 text-xs font-semibold",
                    current.isMatch ? "text-book-emerald" : "text-book-crimson",
                  )}
                >
                  {current.isMatch ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  ) : (
                    <ShieldAlert className="h-4 w-4 shrink-0" />
                  )}
                  {current.verdictTitle}
                </span>
                <Badge variant={current.isMatch ? "emerald" : "crimson"}>
                  {current.verdictBadge}
                </Badge>
              </div>

              <div className="mt-2 overflow-x-auto rounded-md border border-book-line bg-card/85 px-2.5 py-2 font-book-mono text-[0.74rem] leading-relaxed text-foreground">
                <div className="text-muted-foreground">$ uvx ty check</div>
                <div
                  className={cn(
                    "mt-0.5 break-words",
                    current.isMatch
                      ? "font-medium text-book-emerald"
                      : "text-book-crimson",
                  )}
                >
                  {current.tyOutput}
                </div>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-foreground">
                {current.explanation}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
