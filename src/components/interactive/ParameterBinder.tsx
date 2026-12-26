import { useId, useState } from "react";
import { AlertTriangle, CheckCircle2, Shield } from "lucide-react";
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

type ParamKind = "pos-only" | "standard" | "kw-only" | "var-pos" | "var-kw";

interface ParamSlot {
  name: string;
  kind: ParamKind;
  defaultValue?: string;
}

interface BoundResult {
  paramName: string;
  valueCode: string;
  source: "arg" | "default" | "collected";
}

interface CallPattern {
  id: string;
  label: string;
  callCode: string;
  isValid: boolean;
  errorType?: string;
  errorMessage?: string;
  offendingParam?: string;
  bindings: readonly BoundResult[];
  explanation: string;
}

interface SignatureScenario {
  id: string;
  tabLabel: string;
  signatureCode: string;
  params: readonly ParamSlot[];
  calls: readonly CallPattern[];
}

const KIND_META: Record<
  ParamKind,
  { label: string; badgeVariant: "brand" | "secondary" | "emerald" | "amber" }
> = {
  "pos-only": { label: "仅限位置 (/)", badgeVariant: "brand" },
  standard: { label: "位置或关键字", badgeVariant: "secondary" },
  "kw-only": { label: "仅限关键字 (*)", badgeVariant: "emerald" },
  "var-pos": { label: "*args 元组", badgeVariant: "amber" },
  "var-kw": { label: "**kwargs 字典", badgeVariant: "amber" },
};

const SCENARIOS: readonly SignatureScenario[] = [
  {
    id: "slash-star",
    tabLabel: "/ 与 * 划定参数边界",
    signatureCode:
      "def book_ticket(user_id: int, /, seat: str, count: int = 1, *, vip: bool = False) -> None:",
    params: [
      { name: "user_id", kind: "pos-only" },
      { name: "seat", kind: "standard" },
      { name: "count", kind: "standard", defaultValue: "1" },
      { name: "vip", kind: "kw-only", defaultValue: "False" },
    ],
    calls: [
      {
        id: "valid-full",
        label: "混合传参（全指定）",
        callCode: 'book_ticket(101, "12A", 2, vip=True)',
        isValid: true,
        bindings: [
          { paramName: "user_id", valueCode: "101", source: "arg" },
          { paramName: "seat", valueCode: '"12A"', source: "arg" },
          { paramName: "count", valueCode: "2", source: "arg" },
          { paramName: "vip", valueCode: "True", source: "arg" },
        ],
        explanation:
          '101 按位置绑定给 / 左侧的 user_id；"12A" 和 2 依次绑定标准参数；vip 位于 * 右侧，必须写成 vip=True。',
      },
      {
        id: "valid-kw",
        label: "标准参数改用关键字",
        callCode: 'book_ticket(101, seat="12A")',
        isValid: true,
        bindings: [
          { paramName: "user_id", valueCode: "101", source: "arg" },
          { paramName: "seat", valueCode: '"12A"', source: "arg" },
          { paramName: "count", valueCode: "1", source: "default" },
          { paramName: "vip", valueCode: "False", source: "default" },
        ],
        explanation:
          'seat 在 / 和 * 之间，既能位置传参也能关键字传参；省略的 count 与 vip 自动使用默认值。',
      },
      {
        id: "err-pos-only",
        label: "误把仅限位置写成关键字",
        callCode: 'book_ticket(user_id=101, seat="12A")',
        isValid: false,
        errorType: "TypeError",
        errorMessage:
          "TypeError: book_ticket() got some positional-only arguments passed as keyword arguments: 'user_id'",
        offendingParam: "user_id",
        bindings: [],
        explanation:
          "user_id 站在 / 左侧，禁止使用 user_id=101 这种关键字形式传入。这样以后作者修改内部形参名时，调用方代码也不会受影响。",
      },
      {
        id: "err-kw-only",
        label: "误把仅限关键字按位置传入",
        callCode: 'book_ticket(101, "12A", 2, True)',
        isValid: false,
        errorType: "TypeError",
        errorMessage:
          "TypeError: book_ticket() takes from 2 to 3 positional arguments but 4 were given",
        offendingParam: "vip",
        bindings: [],
        explanation:
          "第 4 个位置实参 True 越过了 * 边界。* 右侧的 vip 拒绝按位置接收，调用时必须明确写出 vip=True，避免 True 的含义在阅读时变成谜语。",
      },
    ],
  },
  {
    id: "variadic",
    tabLabel: "*args 与 **kwargs 收集",
    signatureCode:
      'def emit_log(level: str, /, *messages: str, tag: str = "app", **meta: object) -> None:',
    params: [
      { name: "level", kind: "pos-only" },
      { name: "*messages", kind: "var-pos" },
      { name: "tag", kind: "kw-only", defaultValue: '"app"' },
      { name: "**meta", kind: "var-kw" },
    ],
    calls: [
      {
        id: "var-full",
        label: "收集多条消息与元数据",
        callCode: 'emit_log("INFO", "启动成功", "端口 8000", tag="api", port=8000, tls=True)',
        isValid: true,
        bindings: [
          { paramName: "level", valueCode: '"INFO"', source: "arg" },
          {
            paramName: "*messages",
            valueCode: '("启动成功", "端口 8000")',
            source: "collected",
          },
          { paramName: "tag", valueCode: '"api"', source: "arg" },
          {
            paramName: "**meta",
            valueCode: '{"port": 8000, "tls": True}',
            source: "collected",
          },
        ],
        explanation:
          '第 1 个位置参数绑给 level；多余的位置参数被 *messages 收进 tuple；tag 紧跟在 *messages 之后自动成为仅限关键字参数；其余未知关键字参数全部落入 **meta 字典。',
      },
      {
        id: "var-swallow",
        label: "第三个位置实参也会进 *messages",
        callCode: 'emit_log("WARN", "内存偏高", "auth")',
        isValid: true,
        bindings: [
          { paramName: "level", valueCode: '"WARN"', source: "arg" },
          { paramName: "*messages", valueCode: '("内存偏高", "auth")', source: "collected" },
          { paramName: "tag", valueCode: '"app"', source: "default" },
          { paramName: "**meta", valueCode: "{}", source: "collected" },
        ],
        explanation:
          '*messages 会吸纳所有剩余的位置参数，所以 "auth" 不会赋给 tag，而是成为 messages 元组的第二个元素；想改 tag 必须写 tag="auth"。',
      },
      {
        id: "var-err-level",
        label: "用关键字传 level（报错）",
        callCode: 'emit_log(level="ERROR")',
        isValid: false,
        errorType: "TypeError",
        errorMessage:
          "TypeError: emit_log() missing 1 required positional argument: 'level'",
        offendingParam: "level",
        bindings: [
          {
            paramName: "**meta",
            valueCode: '{"level": "ERROR"}',
            source: "collected",
          },
        ],
        explanation:
          "因为 level 在 / 左侧属于仅限位置参数，且签名末尾带有 **meta，所以关键字实参 level=\"ERROR\" 会被 **meta 当作普通键值对 {'level': 'ERROR'} 吸收，而不会赋给 level；这导致必需的仅限位置参数 level 缺少实参，最终抛出 missing 1 required positional argument: 'level'。（若签名没有 **meta，按关键字传入仅限位置参数才会直接报 got some positional-only arguments passed as keyword arguments。）",
      },
    ],
  },
];

export function ParameterBinder() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const [callId, setCallId] = useState(SCENARIOS[0].calls[0].id);
  const headingId = useId();

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const call = scenario.calls.find((c) => c.id === callId) ?? scenario.calls[0];

  const handleScenarioChange = (nextId: string) => {
    const nextScenario = SCENARIOS.find((s) => s.id === nextId);
    if (!nextScenario) return;
    setScenarioId(nextScenario.id);
    setCallId(nextScenario.calls[0].id);
  };

  return (
    <Card aria-labelledby={headingId}>
      <CardHeader className="items-center">
        <div className="min-w-0 flex-1">
          <CardTitle id={headingId}>函数参数绑定与 /、* 边界检验</CardTitle>
          <CardDescription>
            选择函数签名与不同调用方式，观察实参如何落入各自槽位，以及越界时为何触发 TypeError
          </CardDescription>
        </div>
        <Badge variant="secondary">
          <Shield className="h-3.5 w-3.5 text-primary" />
          参数契约
        </Badge>
      </CardHeader>

      <CardContent className="space-y-4">
        <Tabs value={scenario.id} onValueChange={handleScenarioChange}>
          <TabsList aria-label="签名场景" className="w-full justify-start sm:w-auto">
            {SCENARIOS.map((item) => (
              <TabsTrigger key={item.id} value={item.id}>
                {item.tabLabel}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* 函数签名 */}
        <div>
          <div className="mb-1.5 text-xs font-medium text-muted-foreground">
            函数签名
          </div>
          <PythonCode code={scenario.signatureCode} />
        </div>

        {/* 调用方式按钮 */}
        <div>
          <div className="mb-1.5 text-xs font-medium text-muted-foreground">
            选择一种调用方式：
          </div>
          <div
            role="group"
            aria-label="调用方式"
            className="flex flex-col gap-2"
          >
            {scenario.calls.map((item) => {
              const isSelected = item.id === call.id;
              return (
                <Button
                  key={item.id}
                  variant={isSelected ? "subtle" : "outline"}
                  size="sm"
                  aria-pressed={isSelected}
                  onClick={() => setCallId(item.id)}
                  className="h-auto w-full flex-wrap items-center justify-between gap-2 px-3 py-2 text-left whitespace-normal"
                >
                  <span className="block max-w-full min-w-0 overflow-x-auto">
                    <span className="inline-block min-w-max">
                      <PythonCode code={item.callCode} inline className="text-xs" />
                    </span>
                  </span>
                  <Badge
                    variant={item.isValid ? "emerald" : "crimson"}
                    className="shrink-0"
                  >
                    {item.label}
                  </Badge>
                </Button>
              );
            })}
          </div>
        </div>

        {/* 绑定结果可视化 */}
        <div className="space-y-3" aria-live="polite">
          {call.isValid ? (
            <div className="rounded-lg border border-book-emerald/40 bg-book-inset p-3.5">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-book-emerald">
                  <CheckCircle2 className="h-4 w-4" />
                  调用合法 · 形参绑定结果
                </span>
                <div className="max-w-full overflow-x-auto">
                  <div className="min-w-max">
                    <PythonCode code={call.callCode} inline className="text-xs" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {scenario.params.map((param) => {
                  const bound = call.bindings.find((b) => b.paramName === param.name);
                  const meta = KIND_META[param.kind];

                  return (
                    <div
                      key={param.name}
                      className="rounded-lg border border-book-line bg-card p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="font-book-mono text-sm font-bold text-foreground">
                          {param.name}
                        </span>
                        <Badge variant={meta.badgeVariant}>{meta.label}</Badge>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2 rounded-md border border-book-line bg-book-inset px-2.5 py-1.5 text-[0.83rem]">
                        <div className="min-w-0 overflow-x-auto">
                          <div className="min-w-max">
                            <PythonCode
                              code={bound?.valueCode ?? param.defaultValue ?? "?"}
                              inline
                            />
                          </div>
                        </div>
                        <span className="shrink-0 text-[0.68rem] text-muted-foreground">
                          {bound?.source === "default"
                            ? "默认值"
                            : bound?.source === "collected"
                              ? "自动收集"
                              : "实参传入"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-book-crimson/45 bg-book-crimson-soft p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-book-crimson">
                  <AlertTriangle className="h-4 w-4" />
                  调用失败 · 触发 {call.errorType}
                </span>
                {call.offendingParam && (
                  <Badge variant="crimson" className="font-book-mono">
                    冲突位置：{call.offendingParam}
                  </Badge>
                )}
              </div>

              <div className="mt-2.5 overflow-x-auto rounded-md border border-book-crimson/30 bg-card px-3 py-2 font-book-mono text-xs font-semibold text-book-crimson">
                <div className="min-w-max">{call.errorMessage}</div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {scenario.params.map((param) => {
                  const isOffending = param.name === call.offendingParam;
                  const bound = call.bindings.find((b) => b.paramName === param.name);
                  return (
                    <div
                      key={param.name}
                      className={cn(
                        "rounded-md border px-2.5 py-1.5 text-xs",
                        isOffending
                          ? "border-book-crimson bg-card text-book-crimson"
                          : "border-book-line bg-card/60 text-muted-foreground",
                      )}
                    >
                      <div className="font-book-mono font-semibold">
                        {param.name}
                      </div>
                      <div className="mt-0.5 text-[0.68rem]">
                        {KIND_META[param.kind].label}
                      </div>
                      {bound && (
                        <div className="mt-1.5 flex items-center justify-between gap-1.5 overflow-x-auto rounded border border-book-line bg-book-inset px-2 py-1 text-[0.72rem]">
                          <div className="min-w-max">
                            <PythonCode code={bound.valueCode} inline />
                          </div>
                          <span className="shrink-0 text-[0.65rem] text-muted-foreground">
                            {bound.source === "collected" ? "已吸收" : "已绑定"}
                          </span>
                        </div>
                      )}
                      {isOffending && call.bindings.length > 0 && !bound && (
                        <div className="mt-1.5 rounded border border-book-crimson/30 bg-book-crimson-soft/50 px-2 py-1 text-[0.68rem] font-medium text-book-crimson">
                          缺少位置实参
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="rounded-lg border border-book-line bg-background/70 px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">为什么会这样：</span>
            {call.explanation}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
