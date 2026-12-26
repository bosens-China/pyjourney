import { useMemo } from "react";
import { classHighlighter, highlightTree } from "@lezer/highlight";
import { parser as pythonParser } from "@lezer/python";
import { cn } from "@/lib/utils";

interface TokenSegment {
  text: string;
  classes?: string;
}

const PYTHON_BUILTINS = new Set([
  "print",
  "len",
  "range",
  "int",
  "float",
  "str",
  "bool",
  "list",
  "dict",
  "set",
  "tuple",
  "frozendict",
  "frozenset",
  "sentinel",
  "bytes",
  "bytearray",
  "type",
  "isinstance",
  "enumerate",
  "zip",
  "sorted",
  "sum",
  "min",
  "max",
  "open",
  "input",
  "help",
  "dir",
  "id",
  "hash",
  "repr",
  "object",
  "super",
  "next",
  "iter",
  "any",
  "all",
  "reversed",
  "filter",
  "map",
  "abs",
  "round",
  "callable",
  "property",
  "classmethod",
  "staticmethod",
  "Exception",
  "ValueError",
  "TypeError",
  "KeyError",
  "IndexError",
  "RuntimeError",
]);

interface OffsetRange {
  from: number;
  to: number;
}

function collectTypeKeywordRanges(code: string, tree: ReturnType<typeof pythonParser.parse>): OffsetRange[] {
  const ranges: OffsetRange[] = [];
  const cursor = tree.cursor();
  do {
    if (cursor.name === "TypeDefinition") {
      if (cursor.firstChild()) {
        do {
          const childName: string = cursor.name;
          if (childName === "type" && code.slice(cursor.from, cursor.to) === "type") {
            ranges.push({ from: cursor.from, to: cursor.to });
          }
        } while (cursor.nextSibling());
        cursor.parent();
      }
    }
  } while (cursor.next());
  return ranges;
}

function isLazyImportKeyword(code: string, from: number, to: number): boolean {
  let i = from - 1;
  while (i >= 0 && (code[i] === " " || code[i] === "\t")) {
    i--;
  }
  const atStatementStart = i < 0 || code[i] === "\n" || code[i] === ";";
  if (!atStatementStart) {
    return false;
  }
  return /^[ \t]+(?:import|from)\b/.test(code.slice(to));
}

function pushGapSegments(
  code: string,
  gapFrom: number,
  gapTo: number,
  typeRanges: OffsetRange[],
  segments: TokenSegment[],
): void {
  let pos = gapFrom;
  for (const range of typeRanges) {
    if (range.to <= pos) continue;
    if (range.from >= gapTo) break;
    if (range.from > pos) {
      segments.push({ text: code.slice(pos, range.from) });
    }
    const segFrom = Math.max(pos, range.from);
    const segTo = Math.min(gapTo, range.to);
    if (segTo > segFrom) {
      segments.push({ text: code.slice(segFrom, segTo), classes: "tok-keyword" });
    }
    pos = segTo;
  }
  if (pos < gapTo) {
    segments.push({ text: code.slice(pos, gapTo) });
  }
}

function tokenizePython(code: string): TokenSegment[] {
  const tree = pythonParser.parse(code);
  const typeRanges = collectTypeKeywordRanges(code, tree);
  const typeStarts = new Set(typeRanges.map((r) => r.from));
  const segments: TokenSegment[] = [];
  let cursor = 0;

  highlightTree(tree, classHighlighter, (from, to, classes) => {
    if (from > cursor) {
      pushGapSegments(code, cursor, from, typeRanges, segments);
    }
    const text = code.slice(from, to);
    let resolvedClasses = classes;
    if (typeStarts.has(from) && text === "type") {
      resolvedClasses = "tok-keyword";
    } else if (
      classes === "tok-variableName" &&
      text === "lazy" &&
      isLazyImportKeyword(code, from, to)
    ) {
      resolvedClasses = "tok-keyword";
    } else if (classes === "tok-variableName" && PYTHON_BUILTINS.has(text)) {
      resolvedClasses = "tok-definition";
    }
    segments.push({ text, classes: resolvedClasses });
    cursor = to;
  });

  if (cursor < code.length) {
    pushGapSegments(code, cursor, code.length, typeRanges, segments);
  }

  return segments;
}

function splitSegmentsByLine(segments: TokenSegment[]): TokenSegment[][] {
  const lines: TokenSegment[][] = [[]];
  for (const seg of segments) {
    if (!seg.text.includes("\n")) {
      if (seg.text.length > 0) {
        lines[lines.length - 1].push(seg);
      }
      continue;
    }
    const parts = seg.text.split("\n");
    for (let i = 0; i < parts.length; i++) {
      if (i > 0) {
        lines.push([]);
      }
      const part = parts[i];
      if (part.length > 0) {
        lines[lines.length - 1].push(
          seg.classes ? { text: part, classes: seg.classes } : { text: part },
        );
      }
    }
  }
  return lines;
}

export interface PythonCodeProps {
  code: string;
  /** Render inline inside buttons/lines without block container padding */
  inline?: boolean;
  /** Render line numbers in block mode */
  showLineNumbers?: boolean;
  className?: string;
}

export function PythonCode({
  code,
  inline = false,
  showLineNumbers = false,
  className,
}: PythonCodeProps) {
  const lines = useMemo(() => {
    const normalized = code.replace(/\r\n?/g, "\n");
    const segments = tokenizePython(normalized);
    return splitSegmentsByLine(segments);
  }, [code]);

  if (inline) {
    const tokens = lines[0] ?? [];
    return (
      <span className={cn("py-code whitespace-pre", className)}>
        {tokens.map((seg, idx) =>
          seg.classes ? (
            <span key={idx} className={seg.classes}>
              {seg.text}
            </span>
          ) : (
            seg.text
          ),
        )}
      </span>
    );
  }

  return (
    <div
      className={cn(
        "overflow-x-auto rounded-lg border border-book-line bg-book-inset px-3.5 py-3 text-[0.84rem] leading-6",
        className,
      )}
    >
      <div className="py-code min-w-max">
        {lines.map((tokens, lineIdx) => (
          <div key={lineIdx} className="flex items-baseline">
            {showLineNumbers && (
              <span className="mr-3 w-5 shrink-0 text-right text-xs text-muted-foreground/70 select-none">
                {lineIdx + 1}
              </span>
            )}
            <span className="whitespace-pre">
              {tokens.length === 0
                ? "\u00A0"
                : tokens.map((seg, idx) =>
                    seg.classes ? (
                      <span key={idx} className={seg.classes}>
                        {seg.text}
                      </span>
                    ) : (
                      seg.text
                    ),
                  )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
