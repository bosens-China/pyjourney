import { useState } from "react";
import { Link } from "@rspress/core/theme";
import { ArrowRight, BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { ROADMAP_VOLUMES } from "./roadmapData";

const DIFFICULTY_ARC = [
  "零基础起步",
  "逻辑表达",
  "工程边界",
  "中级核心",
  "视野拓展",
  "工程工具箱",
] as const;

export function HomeRoadmap() {
  const [expandedVolumes, setExpandedVolumes] = useState<Record<string, boolean>>({});

  const toggleVolume = (id: string) => {
    setExpandedVolumes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section aria-labelledby="home-roadmap-heading" className="space-y-5">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="brand">02 · 全书目录</Badge>
          <span className="text-xs text-muted-foreground">
            序言 + 5 卷 15 章 + 4 篇工程附录
          </span>
        </div>
        <h2
          id="home-roadmap-heading"
          className="text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]"
        >
          五卷总目录与学习路线
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
          全书按难度自然递进，不设“新手版 / 老手版”两套叙事。零基础读者顺着目录读下去即可，有其他语言经验的读者可以直接点进任意章节。
        </p>

        <div
          aria-label="全书难度进阶路线"
          className="flex flex-wrap items-center gap-1.5 pt-1 text-xs text-muted-foreground"
        >
          {DIFFICULTY_ARC.map((stage, index) => (
            <span key={stage} className="inline-flex items-center gap-1.5">
              <span className="rounded-md border border-book-line bg-book-inset px-2 py-0.5 text-[0.74rem] text-foreground">
                {stage}
              </span>
              {index < DIFFICULTY_ARC.length - 1 && (
                <ArrowRight className="h-3 w-3 text-muted-foreground/70" aria-hidden="true" />
              )}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-book-line bg-book-inset/50 px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <BookOpen className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <div className="min-w-0 text-sm">
              <span className="font-medium text-foreground">序 · 写在前面：漫游 Python 世界</span>
              <span className="ml-2 hidden text-xs text-muted-foreground sm:inline">
                了解本书的取舍边界、Python 3.15 选型基准与阅读建议
              </span>
            </div>
          </div>
          <Link
            href="/preface"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            先读前言
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {ROADMAP_VOLUMES.map((volume) => {
          const hasSubSections = volume.chapters.some((ch) => ch.sections.length > 0);
          const isExpanded = Boolean(expandedVolumes[volume.id]);

          return (
            <Card key={volume.id} className="my-0 flex flex-col">
              <CardHeader className="pb-3">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      {volume.tag}
                    </span>
                    <Badge variant={volume.arcVariant}>{volume.arc}</Badge>
                  </div>
                  <CardTitle className="text-base">{volume.title}</CardTitle>
                  <CardDescription>{volume.summary}</CardDescription>
                </div>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between gap-3 pt-3.5">
                <ul className="m-0 list-none space-y-1.5 p-0">
                  {volume.chapters.map((chapter) => (
                    <li key={chapter.href} className="space-y-1">
                      <Link
                        href={chapter.href}
                        className="group flex items-baseline justify-between gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted"
                      >
                        <span className="min-w-0 text-foreground group-hover:text-primary">
                          <span className="mr-2 font-mono text-xs text-muted-foreground">
                            {chapter.number}
                          </span>
                          <span className="font-medium">{chapter.title}</span>
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </Link>

                      {isExpanded && chapter.sections.length > 0 && (
                        <div className="ml-3 flex flex-wrap gap-1.5 border-l border-book-line pl-3 pb-1">
                          {chapter.sections.map((section) => (
                            <Link
                              key={section.href}
                              href={section.href}
                              className="rounded-md border border-book-line bg-book-inset px-2 py-0.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                            >
                              {section.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>

                {hasSubSections && (
                  <div className="border-t border-book-line pt-2.5">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleVolume(volume.id)}
                      aria-expanded={isExpanded}
                      className="h-7 px-2 text-xs"
                    >
                      {isExpanded ? (
                        <>
                          收起本卷小节
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          展开本卷全部小节
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
