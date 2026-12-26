import { Link } from "@rspress/core/theme";
import { ArrowUpRight } from "lucide-react";
import { Badge, Card, CardContent, CardHeader, CardTitle, PythonCode } from "@/components/ui";

const MODERN_PYTHON_SAMPLE = `from dataclasses import dataclass

RATES = frozendict({"CNY": 1.0, "USD": 7.2, "EUR": 7.8})

@dataclass(frozen=True)
class Price:
    amount: float
    currency: str = "CNY"

def to_cny(item: Price | None) -> str:
    match item:
        case None:
            return "暂无报价"
        case Price(amount=value, currency=code) if code in RATES:
            return f"约 ¥{value * RATES[code]:.2f}"
        case Price(currency=code):
            raise ValueError(f"不支持的币种：{code}")`;

interface CodeNote {
  lines: string;
  title: string;
  body: string;
  href: string;
  linkText: string;
}

const CODE_NOTES: CodeNote[] = [
  {
    lines: "第 3、5、15 行",
    title: "只留当下最推荐的写法",
    body: "只读配置用 Python 3.15 内置 frozendict，数据对象用 frozen dataclass，文本拼装只用 f-string，不再并列早已过时的历史方案。",
    href: "/chapter-05/dicts-and-frozendict",
    linkText: "读 5.3 节",
  },
  {
    lines: "第 7–10 行",
    title: "类型标注从起步就写成契约",
    body: "用 Price | None 直接表明输入可能为空。类型信息既交给静态检查工具把关，也让读代码的人一眼看清函数边界。",
    href: "/chapter-02/why-type-hints",
    linkText: "读 2.2 节",
  },
  {
    lines: "第 11–17 行",
    title: "像自然语言一样读懂分支",
    body: "借助 match / case 拆解对象结构与守卫条件，把正常路径和异常情况平铺展开，减少层层缩进的阅读负担。",
    href: "/chapter-04/pattern-matching",
    linkText: "读 4.4 节",
  },
];

export function HomeCodeShowcase() {
  return (
    <section aria-labelledby="home-showcase-heading" className="space-y-5">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="brand">01 · 代码一瞥</Badge>
          <span className="text-xs text-muted-foreground">Python 3.15 现代写法示例</span>
        </div>
        <h2
          id="home-showcase-heading"
          className="text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]"
        >
          一瞥：现代 Python 3.15 的样子
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
          短短十几行代码，已经包含了本书贯穿始终的书写风格：紧凑的数据建模、明确的类型契约，以及清晰直白的控制流。
        </p>
      </div>

      <Card className="my-0 overflow-hidden">
        <CardHeader className="bg-book-inset/50">
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle className="font-mono text-sm">pricing.py</CardTitle>
            <Badge variant="secondary">Python 3.15</Badge>
          </div>
          <span className="text-xs text-muted-foreground">
            无需额外依赖，全段均为标准语法
          </span>
        </CardHeader>

        <CardContent className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-7">
            <PythonCode
              code={MODERN_PYTHON_SAMPLE}
              showLineNumbers
              className="text-[0.8rem] sm:text-[0.84rem]"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-3 lg:col-span-5">
            {CODE_NOTES.map((note) => (
              <div
                key={note.title}
                className="rounded-lg border border-book-line bg-book-inset/50 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-foreground">{note.title}</span>
                  <span className="font-mono text-[0.72rem] text-muted-foreground">
                    {note.lines}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {note.body}
                </p>
                <div className="mt-2">
                  <Link
                    href={note.href}
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    {note.linkText}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
