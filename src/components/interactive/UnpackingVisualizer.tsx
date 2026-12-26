import { useId, useState } from "react";
import { ArrowDown, Layers, Sparkles } from "lucide-react";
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

type UnpackModeId = "basic" | "tail" | "middle" | "swap";
type Tone = "brand" | "amber" | "emerald";

interface SourceItem {
  label: string;
  valueCode: string;
  targetName: string;
  tone: Tone;
}

interface TargetSlot {
  name: string;
  isStarred: boolean;
  valueCode: string;
  tone: Tone;
  hint: string;
}

interface UnpackScenario {
  code: string;
  sourceTitle: string;
  sourceItems: readonly SourceItem[];
  targets: readonly TargetSlot[];
  explanation: string;
}

const MODE_BUTTONS: readonly { id: UnpackModeId; label: string; tag: string }[] = [
  { id: "basic", label: "a, b, c = ...", tag: "精确对应" },
  { id: "tail", label: "head, *rest = ...", tag: "收集尾部" },
  { id: "middle", label: "first, *mid, last = ...", tag: "收集中间" },
  { id: "swap", label: "a, b = b, a", tag: "交换 / 多值返回" },
];

const TONE_BOX_CLASSES: Record<Tone, string> = {
  brand: "border-primary/45 bg-accent/80",
  amber: "border-book-amber/50 bg-book-amber-soft",
  emerald: "border-book-emerald/45 bg-book-emerald-soft",
};

function buildScenario(mode: UnpackModeId, compactSource: boolean): UnpackScenario {
  if (mode === "basic") {
    return {
      code: 'point = (10, 20, 30)\na, b, c = point',
      sourceTitle: "右侧元组（3 个元素）",
      sourceItems: [
        { label: "0", valueCode: "10", targetName: "a", tone: "brand" },
        { label: "1", valueCode: "20", targetName: "b", tone: "emerald" },
        { label: "2", valueCode: "30", targetName: "c", tone: "brand" },
      ],
      targets: [
        { name: "a", isStarred: false, valueCode: "10", tone: "brand", hint: "接收第 0 项" },
        { name: "b", isStarred: false, valueCode: "20", tone: "emerald", hint: "接收第 1 项" },
        { name: "c", isStarred: false, valueCode: "30", tone: "brand", hint: "接收第 2 项" },
      ],
      explanation:
        "普通解包要求左右数量严格相等：右侧元组有 3 个元素，按从左到右的顺序一对一赋给 a、b、c；数量不等会触发 ValueError。",
    };
  }

  if (mode === "tail") {
    if (compactSource) {
      return {
        code: 'scores = (95,)\nhead, *rest = scores',
        sourceTitle: "右侧元组（仅 1 个元素）",
        sourceItems: [
          { label: "0", valueCode: "95", targetName: "head", tone: "brand" },
        ],
        targets: [
          { name: "head", isStarred: false, valueCode: "95", tone: "brand", hint: "先拿走第 1 项" },
          {
            name: "*rest",
            isStarred: true,
            valueCode: "[]",
            tone: "amber",
            hint: "没有剩余项，收集为空 list",
          },
        ],
        explanation:
          "当序列只有 1 个元素时，head 拿走 95，*rest 不会报错也不是 None，而是稳稳拿到一个空列表 []。",
      };
    }
    return {
      code: 'scores = (95, 88, 76, 91)\nhead, *rest = scores',
      sourceTitle: "右侧元组（4 个元素）",
      sourceItems: [
        { label: "0", valueCode: "95", targetName: "head", tone: "brand" },
        { label: "1", valueCode: "88", targetName: "*rest", tone: "amber" },
        { label: "2", valueCode: "76", targetName: "*rest", tone: "amber" },
        { label: "3", valueCode: "91", targetName: "*rest", tone: "amber" },
      ],
      targets: [
        { name: "head", isStarred: false, valueCode: "95", tone: "brand", hint: "拿走开头第 1 项" },
        {
          name: "*rest",
          isStarred: true,
          valueCode: "[88, 76, 91]",
          tone: "amber",
          hint: "打包为新 list",
        },
      ],
      explanation:
        "带 * 的目标会尽可能多地吸收剩余元素。注意：即使右侧是 tuple，*rest 收集到的结果也永远是 list。",
    };
  }

  if (mode === "middle") {
    if (compactSource) {
      return {
        code: 'nums = [10, 20]\nfirst, *mid, last = nums',
        sourceTitle: "右侧列表（仅 2 个元素）",
        sourceItems: [
          { label: "0", valueCode: "10", targetName: "first", tone: "brand" },
          { label: "1", valueCode: "20", targetName: "last", tone: "emerald" },
        ],
        targets: [
          { name: "first", isStarred: false, valueCode: "10", tone: "brand", hint: "拿走首元素" },
          {
            name: "*mid",
            isStarred: true,
            valueCode: "[]",
            tone: "amber",
            hint: "中间没有剩余，得到空 list",
          },
          { name: "last", isStarred: false, valueCode: "20", tone: "emerald", hint: "拿走尾元素" },
        ],
        explanation:
          "固定位置（first 和 last）享有优先权，各取走 1 个元素后，*mid 只分到空列表 []。一条赋值语句里最多只能出现一个带 * 的变量。",
      };
    }
    return {
      code: 'nums = [10, 20, 30, 40, 50]\nfirst, *mid, last = nums',
      sourceTitle: "右侧列表（5 个元素）",
      sourceItems: [
        { label: "0", valueCode: "10", targetName: "first", tone: "brand" },
        { label: "1", valueCode: "20", targetName: "*mid", tone: "amber" },
        { label: "2", valueCode: "30", targetName: "*mid", tone: "amber" },
        { label: "3", valueCode: "40", targetName: "*mid", tone: "amber" },
        { label: "4", valueCode: "50", targetName: "last", tone: "emerald" },
      ],
      targets: [
        { name: "first", isStarred: false, valueCode: "10", tone: "brand", hint: "固定取第 1 项" },
        {
          name: "*mid",
          isStarred: true,
          valueCode: "[20, 30, 40]",
          tone: "amber",
          hint: "贪婪收集其余元素为 list",
        },
        { name: "last", isStarred: false, valueCode: "50", tone: "emerald", hint: "固定取最后 1 项" },
      ],
      explanation:
        "first 先拿走开头，last 保留末尾，中间所有元素统统被 *mid 装进一个列表 [20, 30, 40]。",
    };
  }

  return {
    code: 'a, b = "红茶", "绿茶"\na, b = b, a',
    sourceTitle: "先求值右侧并打包为临时元组 (b, a)",
    sourceItems: [
      { label: "原 b", valueCode: '"绿茶"', targetName: "a", tone: "brand" },
      { label: "原 a", valueCode: '"红茶"', targetName: "b", tone: "emerald" },
    ],
    targets: [
      { name: "a", isStarred: false, valueCode: '"绿茶"', tone: "brand", hint: "绑定原 b 的值" },
      { name: "b", isStarred: false, valueCode: '"红茶"', tone: "emerald", hint: "绑定原 a 的值" },
    ],
    explanation:
      'Python 会先把等号右侧打包成一个临时元组 ("绿茶", "红茶")，再同时解包赋给左侧的 a 和 b，所以不需要额外的 temp 临时变量；函数返回多个值时也是同样的元组打包与解包。',
  };
}

export function UnpackingVisualizer() {
  const [mode, setMode] = useState<UnpackModeId>("middle");
  const [compactSource, setCompactSource] = useState(false);
  const headingId = useId();

  const hasStarred = mode === "tail" || mode === "middle";
  const scenario = buildScenario(mode, hasStarred && compactSource);

  const handleModeChange = (nextMode: UnpackModeId) => {
    setMode(nextMode);
    setCompactSource(false);
  };

  return (
    <Card aria-labelledby={headingId}>
      <CardHeader className="items-center">
        <div className="min-w-0 flex-1">
          <CardTitle id={headingId}>解包配对与 * 星号收集观察台</CardTitle>
          <CardDescription>
            切换解包模式，查看右侧元素怎样依次流向左侧变量，以及 * 如何把剩余项收进 list
          </CardDescription>
        </div>
        {hasStarred && (
          <div className="flex items-center gap-1.5">
            <Button
              variant={!compactSource ? "subtle" : "outline"}
              size="sm"
              aria-pressed={!compactSource}
              onClick={() => setCompactSource(false)}
            >
              标准多元素
            </Button>
            <Button
              variant={compactSource ? "subtle" : "outline"}
              size="sm"
              aria-pressed={compactSource}
              onClick={() => setCompactSource(true)}
            >
              临界最少元素
            </Button>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 模式按钮 */}
        <div
          role="group"
          aria-label="选择解包模式"
          className="flex flex-wrap gap-2 rounded-lg border border-book-line bg-secondary/70 p-2.5"
        >
          {MODE_BUTTONS.map((btn) => {
            const active = mode === btn.id;
            return (
              <Button
                key={btn.id}
                variant={active ? "subtle" : "outline"}
                size="sm"
                aria-pressed={active}
                onClick={() => handleModeChange(btn.id)}
                className="h-auto flex-wrap py-1.5"
              >
                <span className="font-book-mono">{btn.label}</span>
                <Badge variant={active ? "brand" : "secondary"} className="text-[0.66rem]">
                  {btn.tag}
                </Badge>
              </Button>
            );
          })}
        </div>

        {/* 代码演示 */}
        <PythonCode code={scenario.code} showLineNumbers />

        {/* 左右配对可视化 */}
        <div className="space-y-3 rounded-lg border border-book-line bg-book-inset p-3.5" aria-live="polite">
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Layers className="h-3.5 w-3.5 text-primary" />
              <span>{scenario.sourceTitle}</span>
            </div>

            <div className="overflow-x-auto pb-1">
              <div className="flex min-w-max gap-2">
                {scenario.sourceItems.map((item, idx) => (
                  <div
                    key={`${item.label}-${idx}`}
                    className={cn(
                      "flex min-w-20 flex-col items-center rounded-lg border px-2.5 py-2",
                      TONE_BOX_CLASSES[item.tone],
                    )}
                  >
                    <span className="font-book-mono text-[0.68rem] text-muted-foreground">
                      [{item.label}]
                    </span>
                    <div className="my-1 text-sm font-semibold">
                      <PythonCode code={item.valueCode} inline />
                    </div>
                    <span className="inline-flex items-center gap-0.5 font-book-mono text-[0.7rem] text-foreground">
                      <ArrowDown className="h-3 w-3 opacity-75" />
                      {item.targetName}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-book-line pt-3">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-book-amber" />
              <span>左侧变量最终拿到的值</span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {scenario.targets.map((target) => (
                <div
                  key={target.name}
                  className={cn(
                    "flex flex-col justify-between rounded-lg border p-3",
                    TONE_BOX_CLASSES[target.tone],
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-book-mono text-sm font-bold text-foreground">
                      {target.name.replace("*", "")}
                    </span>
                    {target.isStarred ? (
                      <Badge variant="amber">星号收集 → list</Badge>
                    ) : (
                      <Badge variant="outline">单值绑定</Badge>
                    )}
                  </div>

                  <div className="mt-2 overflow-x-auto rounded-md border border-book-line bg-card px-2.5 py-1.5 text-[0.84rem]">
                    <div className="min-w-max">
                      <PythonCode code={target.valueCode} inline />
                    </div>
                  </div>

                  <div className="mt-1.5 text-[0.72rem] text-muted-foreground">
                    {target.hint}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 解释 */}
        <div className="rounded-lg border border-book-line bg-background/70 px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">机制说明：</span>
          {scenario.explanation}
        </div>
      </CardContent>
    </Card>
  );
}
