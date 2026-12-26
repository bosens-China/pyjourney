import { useId } from "react";

const MONO_STYLE = { fontFamily: "var(--rp-font-family-mono)" } as const;

interface ModeCardSpec {
  readonly x: number;
  readonly title: string;
  readonly tag: string;
  readonly tagX: number;
  readonly tagWidth: number;
  readonly accent: string;
  readonly accentSoft: string;
  readonly codeLeft: string;
  readonly codeLeftX: number;
  readonly arrowX: number;
  readonly codeRight: string;
  readonly codeRightX: number;
  readonly codeFontSize: number;
  readonly points: readonly string[];
}

const MODE_CARDS: readonly ModeCardSpec[] = [
  {
    x: 20,
    title: "交互模式（REPL）",
    tag: "像草稿纸",
    tagX: 262,
    tagWidth: 68,
    accent: "var(--book-accent-amber)",
    accentSoft: "var(--book-accent-amber-soft)",
    codeLeft: ">>> 2 + 3",
    codeLeftX: 54,
    arrowX: 144,
    codeRight: "5",
    codeRightX: 168,
    codeFontSize: 12.5,
    points: ["敲一行，立刻看结果", "关闭终端后不保留", "适合随手试表达式"],
  },
  {
    x: 372,
    title: "脚本模式（.py 文件）",
    tag: "可反复运行",
    tagX: 606,
    tagWidth: 76,
    accent: "var(--book-accent-emerald)",
    accentSoft: "var(--book-accent-emerald-soft)",
    codeLeft: "hello.py",
    codeLeftX: 405,
    arrowX: 465,
    codeRight: "uv run --python 3.15 hello.py",
    codeRightX: 481,
    codeFontSize: 10.5,
    points: ["按顺序完整执行整个文件", "保存在硬盘可随时复用", "适合正式程序与日常工具"],
  },
];

export function RunModesDiagram() {
  const arrowId = useId();

  return (
    <figure className="my-6 rounded-xl border border-book-border bg-book-card p-4 sm:p-5">
      <svg
        viewBox="0 0 720 250"
        className="block h-auto w-full"
        role="img"
        aria-label="运行 Python 的两种方式：交互模式与脚本模式对比"
      >
        <defs>
          <marker
            id={arrowId} viewBox="0 0 10 10" refX="8" refY="5"
            markerWidth="6" markerHeight="6" orient="auto-start-reverse"
          >
            <path
              d="M 1.5 1.5 L 8.5 5 L 1.5 8.5" fill="none" stroke="var(--rp-c-text-2)"
              strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
            />
          </marker>
        </defs>

        {/* Unified runtime badge */}
        <rect
          x="240" y="14" width="240" height="34" rx="17"
          fill="var(--rp-c-brand-tint)" stroke="var(--rp-c-brand)" strokeWidth="1.25"
        />
        <text x="360" y="35.5" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--rp-c-brand)">
          uv + Python 3.15 解释器
        </text>

        {/* Branch connectors */}
        <path
          d="M 360 48 V 56 Q 360 62 354 62 H 190 Q 184 62 184 68 V 73"
          fill="none" stroke="var(--rp-c-text-2)" strokeWidth="1.4" markerEnd={`url(#${arrowId})`}
        />
        <path
          d="M 360 48 V 56 Q 360 62 366 62 H 530 Q 536 62 536 68 V 73"
          fill="none" stroke="var(--rp-c-text-2)" strokeWidth="1.4" markerEnd={`url(#${arrowId})`}
        />

        {MODE_CARDS.map((card) => (
          <g key={card.title}>
            <rect
              x={card.x} y="78" width="328" height="158" rx="10"
              fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.25"
            />
            <text x={card.x + 18} y="105" fontSize="14" fontWeight="600" fill="var(--rp-c-text-1)">
              {card.title}
            </text>
            <rect
              x={card.tagX} y="89" width={card.tagWidth} height="22" rx="11"
              fill={card.accentSoft} stroke={card.accent} strokeOpacity="0.4" strokeWidth="1"
            />
            <text
              x={card.tagX + card.tagWidth / 2} y="104" textAnchor="middle"
              fontSize="11.5" fontWeight="500" fill={card.accent}
            >
              {card.tag}
            </text>

            {/* Mini code strip */}
            <rect
              x={card.x + 18} y="120" width="292" height="34" rx="7"
              fill="var(--rp-c-bg)" stroke="var(--rp-c-divider-light)" strokeWidth="1"
            />
            <text x={card.codeLeftX} y="141" fontSize={card.codeFontSize} fill="var(--rp-c-text-1)" style={MONO_STYLE}>
              {card.codeLeft}
            </text>
            <text x={card.arrowX} y="141" fontSize={card.codeFontSize} fill="var(--rp-c-text-2)">
              →
            </text>
            <text
              x={card.codeRightX} y="141" fontSize={card.codeFontSize} fontWeight="600"
              fill={card.accent} style={MONO_STYLE}
            >
              {card.codeRight}
            </text>

            {card.points.map((point, idx) => {
              const y = 176 + idx * 22;
              return (
                <g key={point}>
                  <circle cx={card.x + 26} cy={y - 4} r="2.5" fill={card.accent} />
                  <text x={card.x + 38} y={y} fontSize="12.5" fill="var(--rp-c-text-2)">
                    {point}
                  </text>
                </g>
              );
            })}
          </g>
        ))}
      </svg>

      <figcaption className="mt-2.5 text-center text-xs text-book-muted">
        图 1-2：交互模式（REPL）适合即时试验，脚本模式适合把步骤保存下来反复执行
      </figcaption>
    </figure>
  );
}
