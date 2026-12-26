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
import { KIND_META, SCENARIOS } from "./parameterBinderData";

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
