import { useEffect, useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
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
import { cn } from "@/lib/utils";

export interface StepDeckSlide {
  id?: string;
  title: string;
  description?: string;
  badge?: string;
  content: ReactNode;
}

export interface StepDeckProps {
  title?: string;
  subtitle?: string;
  slides: readonly StepDeckSlide[];
  autoplayMs?: number;
}

export function StepDeck({
  title,
  subtitle,
  slides,
  autoplayMs = 2400,
}: StepDeckProps) {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const headingId = useId();

  const total = slides.length;
  const currentIndex = total === 0 ? 0 : Math.min(index, total - 1);
  const currentSlide = slides[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex >= total - 1;

  useEffect(() => {
    if (!isPlaying || total <= 1) return;
    if (currentIndex >= total - 1) {
      setIsPlaying(false);
      return;
    }

    const timer = window.setTimeout(() => {
      const nextIndex = currentIndex + 1;
      setIndex(nextIndex);
      if (nextIndex >= total - 1) {
        setIsPlaying(false);
      }
    }, autoplayMs);

    return () => window.clearTimeout(timer);
  }, [isPlaying, currentIndex, total, autoplayMs]);

  if (!currentSlide) return null;

  const goTo = (nextIndex: number) => {
    setIsPlaying(false);
    setIndex(Math.max(0, Math.min(total - 1, nextIndex)));
  };

  const handleTogglePlay = () => {
    if (total <= 1) return;
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (isLast) {
      setIndex(0);
    }
    setIsPlaying(true);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement ||
      event.target instanceof HTMLSelectElement
    ) {
      return;
    }
    if (event.key === "ArrowLeft" && !isFirst) {
      event.preventDefault();
      goTo(currentIndex - 1);
    } else if (event.key === "ArrowRight" && !isLast) {
      event.preventDefault();
      goTo(currentIndex + 1);
    }
  };

  return (
    <Card
      tabIndex={0}
      aria-labelledby={title ? headingId : undefined}
      aria-label={title ? undefined : currentSlide.title}
      onKeyDown={handleKeyDown}
      className="outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
    >
      <CardHeader className="items-center">
        <div className="min-w-0 flex-1">
          {title && <CardTitle id={headingId}>{title}</CardTitle>}
          {subtitle && <CardDescription>{subtitle}</CardDescription>}
        </div>
        <Badge variant="secondary" className="font-book-mono tabular-nums">
          {currentIndex + 1} / {total}
        </Badge>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto rounded-lg border border-book-line bg-book-inset p-3.5 sm:p-5">
          {currentSlide.content}
        </div>

        <div aria-live="polite" className="mt-3.5 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            {currentSlide.badge && <Badge variant="brand">{currentSlide.badge}</Badge>}
            <div className="text-sm font-semibold text-foreground">
              {currentSlide.title}
            </div>
          </div>
          {currentSlide.description && (
            <div className="text-sm leading-relaxed text-muted-foreground">
              {currentSlide.description}
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter>
        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => goTo(currentIndex - 1)}
            disabled={isFirst}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            上一张
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={() => goTo(currentIndex + 1)}
            disabled={isLast}
          >
            下一张
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        <div
          role="group"
          aria-label="幻灯片进度"
          className="flex flex-wrap items-center justify-center gap-1"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={slide.id ?? idx}
                type="button"
                aria-label={`第 ${idx + 1} 张：${slide.title}`}
                aria-current={isActive ? "step" : undefined}
                onClick={() => goTo(idx)}
                className="inline-flex h-6 cursor-pointer items-center justify-center rounded-full px-1 outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "block h-2 rounded-full transition-all",
                    isActive
                      ? "w-5 bg-primary"
                      : "w-2 bg-border hover:bg-muted-foreground/60",
                  )}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1">
          {total > 1 && (
            <Button variant="ghost" size="sm" onClick={handleTogglePlay}>
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  暂停
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  自动播放
                </>
              )}
            </Button>
          )}
          {!isFirst && (
            <Button
              variant="ghost"
              size="icon"
              aria-label="重置到第一张"
              title="重置到第一张"
              onClick={() => goTo(0)}
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
