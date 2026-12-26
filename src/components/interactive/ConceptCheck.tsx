import { useId, useState } from "react";
import { Check, Lightbulb, RotateCcw, X } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  PythonCode,
} from "@/components/ui";
import { cn } from "@/lib/utils";

export interface ConceptCheckOption {
  id: string;
  label: string;
  code?: string;
  explanation: string;
  correct?: boolean;
}

export interface ConceptCheckProps {
  title?: string;
  question: string;
  code?: string;
  codeLang?: "python" | "traceback";
  options: readonly ConceptCheckOption[];
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"] as const;

function isCaretLine(line: string): boolean {
  return /^\s*[\^~][\s^~]*$/.test(line);
}

function isErrorSummaryLine(line: string, index: number, total: number): boolean {
  if (
    /^[A-Za-z_][\w.]*:\s/.test(line) ||
    /^[A-Za-z_][\w.]*(?:Error|Exception|Warning)$/.test(line)
  ) {
    return true;
  }
  return index === total - 1 && !line.startsWith(" ") && !line.startsWith("Traceback");
}

function TracebackCodeBlock({ code }: { code: string }) {
  const lines = code.split("\n");

  return (
    <div className="overflow-x-auto rounded-lg border border-book-line bg-book-inset px-3.5 py-3 text-[0.84rem] leading-6">
      <div className="min-w-max font-book-mono">
        {lines.map((line, idx) => {
          if (line.length === 0) {
            return (
              <div key={idx} className="whitespace-pre">
                {"\u00A0"}
              </div>
            );
          }
          if (line.startsWith("Traceback")) {
            return (
              <div key={idx} className="whitespace-pre text-muted-foreground">
                {line}
              </div>
            );
          }
          if (line.startsWith("  File ")) {
            return (
              <div key={idx} className="whitespace-pre text-foreground">
                {line}
              </div>
            );
          }
          if (isCaretLine(line)) {
            return (
              <div key={idx} className="whitespace-pre font-semibold text-book-crimson">
                {line}
              </div>
            );
          }
          if (line.startsWith("    ")) {
            return (
              <div key={idx} className="whitespace-pre">
                <PythonCode code={line} inline />
              </div>
            );
          }
          if (isErrorSummaryLine(line, idx, lines.length)) {
            return (
              <div key={idx} className="whitespace-pre font-semibold text-book-crimson">
                {line}
              </div>
            );
          }
          return (
            <div key={idx} className="whitespace-pre text-foreground">
              {line}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ConceptCheck({
  title = "停下来想一想",
  question,
  code,
  codeLang = "python",
  options,
}: ConceptCheckProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const headingId = useId();

  const selectedOption = options.find((opt) => opt.id === selectedId) ?? null;

  return (
    <Card aria-labelledby={headingId}>
      <CardHeader className="items-center">
        <div className="flex flex-wrap items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent text-primary"
          >
            <Lightbulb className="h-4 w-4" />
          </span>
          <CardTitle id={headingId}>{title}</CardTitle>
          <Badge variant="secondary">概念自检</Badge>
        </div>

        {selectedOption !== null && (
          <Button variant="outline" size="sm" onClick={() => setSelectedId(null)}>
            <RotateCcw className="h-3.5 w-3.5" />
            重新选择
          </Button>
        )}
      </CardHeader>

      <CardContent>
        <div className="text-[0.96rem] leading-relaxed font-medium text-foreground">
          {question}
        </div>

        {code && (
          <div className="mt-3.5">
            {codeLang === "traceback" ? (
              <TracebackCodeBlock code={code} />
            ) : (
              <PythonCode code={code} />
            )}
          </div>
        )}

        <div role="radiogroup" aria-labelledby={headingId} className="mt-4 space-y-2.5">
          {options.map((option, index) => {
            const isSelected = option.id === selectedId;
            const isCorrect = Boolean(option.correct);
            const letter = OPTION_LETTERS[index] ?? String(index + 1);

            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedId(option.id)}
                className={cn(
                  "flex w-full cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
                  isSelected && isCorrect &&
                    "border-book-emerald bg-book-emerald-soft text-foreground",
                  isSelected && !isCorrect &&
                    "border-book-amber bg-book-amber-soft text-foreground",
                  !isSelected &&
                    "border-book-line bg-background/60 text-foreground hover:border-border hover:bg-secondary",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors",
                    isSelected && isCorrect &&
                      "border-book-emerald bg-book-emerald text-card",
                    isSelected && !isCorrect &&
                      "border-book-amber bg-book-amber text-card",
                    !isSelected &&
                      "border-border bg-card text-muted-foreground",
                  )}
                >
                  {isSelected ? (
                    isCorrect ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <X className="h-3.5 w-3.5" />
                    )
                  ) : (
                    letter
                  )}
                </span>
                <span className="min-w-0 flex-1 text-[0.94rem] leading-relaxed">
                  {option.label && <span className="block">{option.label}</span>}
                  {option.code && (
                    <span
                      className={cn(
                        "block overflow-x-auto rounded-md border border-book-line bg-book-inset px-2.5 py-1.5 text-[0.84rem] leading-6",
                        option.label && "mt-1.5",
                      )}
                    >
                      {option.code.includes("\n") ? (
                        <span className="block min-w-max">
                          {option.code.split("\n").map((line, lineIdx) => (
                            <span key={lineIdx} className="block whitespace-pre">
                              {line.length === 0 ? (
                                "\u00A0"
                              ) : (
                                <PythonCode code={line} inline />
                              )}
                            </span>
                          ))}
                        </span>
                      ) : (
                        <span className="inline-block min-w-max">
                          <PythonCode code={option.code} inline />
                        </span>
                      )}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <div aria-live="polite" className="mt-4">
          {selectedOption ? (
            <div
              className={cn(
                "rounded-lg border px-4 py-3 text-sm leading-relaxed transition-colors",
                selectedOption.correct
                  ? "border-book-emerald/40 bg-book-emerald-soft text-foreground"
                  : "border-book-amber/40 bg-book-amber-soft text-foreground",
              )}
            >
              <div
                className={cn(
                  "mb-1 text-xs font-semibold tracking-wide",
                  selectedOption.correct ? "text-book-emerald" : "text-book-amber",
                )}
              >
                {selectedOption.correct ? "回答正确" : "再想想看"}
              </div>
              <div className="text-muted-foreground">{selectedOption.explanation}</div>
            </div>
          ) : (
            <div className="text-xs text-muted-foreground">
              点选一个选项查看解析，答错也可以随时改选。
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
