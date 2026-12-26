import { withBase } from "@rspress/core/runtime";
import { Link } from "@rspress/core/theme";
import { ArrowRight, Compass, FileText, Layers } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui";

export function HomeReadingGuide() {
  const llmsHref = withBase("/llms.txt");
  const llmsFullHref = withBase("/llms-full.txt");

  return (
    <section aria-labelledby="home-guide-heading" className="space-y-5">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="brand">03 · 阅读节奏</Badge>
          <span className="text-xs text-muted-foreground">按自己的起点进入正文</span>
        </div>
        <h2
          id="home-guide-heading"
          className="text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]"
        >
          这本书适合怎样的阅读节奏
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
          本书不要求在线刷题，也不强迫背诵零碎 API。带着问题慢慢读，在关键节点动一动交互图解，比一口气抄完一百行代码更有收获。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card className="my-0 flex flex-col">
          <CardHeader>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-book-emerald" aria-hidden="true" />
                <Badge variant="emerald">从头顺读</Badge>
              </div>
              <CardTitle className="pt-1 text-base">如果你是零基础</CardTitle>
              <CardDescription>此前没写过代码，或第一次认真接触编程语言</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex-1 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
            <p className="m-0">
              按顺序从第一卷读起即可。前三章专门拆慢了节奏，把终端操作、红色报错、变量绑定和切片边界讲清楚，不会默认你已经懂计算机术语。
            </p>
            <p className="m-0">
              正文里遇到可拖动、可步进的图解时，停下来点几步观察状态变化；节末的自检题只用来帮你确认概念是否真正落稳。
            </p>
          </CardContent>
          <CardFooter>
            <Button variant="outline" size="sm" asChild>
              <Link href="/chapter-01/what-is-a-program">
                从 1.1 什么是程序开始
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="my-0 flex flex-col">
          <CardHeader>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-primary" aria-hidden="true" />
                <Badge variant="brand">按需跳读</Badge>
              </div>
              <CardTitle className="pt-1 text-base">如果你写过其他语言</CardTitle>
              <CardDescription>熟悉基本编程概念，想系统建立现代 Python 认知</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex-1 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
            <p className="m-0">
              可以跳过常规语法，直接切入 Python 最容易误解也最具表达力的板块：
              <Link href="/chapter-02/names-and-objects" className="text-primary hover:underline">
                名字与对象模型
              </Link>
              、
              <Link href="/chapter-11/protocols" className="text-primary hover:underline">
                原生泛型与 Protocol
              </Link>
              、
              <Link href="/chapter-12/iterables-and-iterators" className="text-primary hover:underline">
                惰性迭代
              </Link>
              以及
              <Link href="/chapter-15/taskgroup-and-timeouts" className="text-primary hover:underline">
                结构化异步编排
              </Link>
              。
            </p>
            <p className="m-0">
              工程实践部分全部收拢在附录，十几分钟就能对齐{" "}
              <Link href="/appendix/uv-and-pyproject" className="text-primary hover:underline">
                uv、ruff、ty 与 pytest
              </Link>{" "}
              这套现代工具链。
            </p>
          </CardContent>
          <CardFooter>
            <Button variant="outline" size="sm" asChild>
              <Link href="/chapter-11/unions-and-narrowing">
                直达现代类型系统
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-book-line bg-book-inset/60 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex min-w-0 items-start gap-2.5">
          <FileText className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <div className="min-w-0 space-y-0.5">
            <div className="text-sm font-medium text-foreground">支持 AI 伴读与纯文本检索</div>
            <p className="m-0 text-xs leading-relaxed text-muted-foreground">
              全书同步提供标准 Markdown 索引与完整正文，可直接交给 AI 工具查证细节或做延伸提问。
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <a
            href={llmsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            llms.txt
          </a>
          <a
            href={llmsFullHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            llms-full.txt
          </a>
        </div>
      </div>
    </section>
  );
}
