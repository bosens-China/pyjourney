import { useId } from "react";

const MONO_STYLE = { fontFamily: "var(--rp-font-family-mono)" } as const;

export function ErrorStagesDiagram() {
  const baseId = useId();
  const neutralArrow = `${baseId}-neutral`;
  const amberArrow = `${baseId}-amber`;
  const crimsonArrow = `${baseId}-crimson`;
  const emeraldArrow = `${baseId}-emerald`;

  const markers = [
    [neutralArrow, "var(--rp-c-text-2)"],
    [amberArrow, "var(--book-accent-amber)"],
    [crimsonArrow, "var(--book-accent-crimson)"],
    [emeraldArrow, "var(--book-accent-emerald)"],
  ] as const;

  return (
    <figure className="my-6 rounded-xl border border-book-border bg-book-card p-4 sm:p-5">
      <svg
        viewBox="0 0 720 245"
        className="block h-auto w-full"
        role="img"
        aria-label="错误的两大类：语法错误与运行时异常的发生阶段"
      >
        <defs>
          {markers.map(([id, stroke]) => (
            <marker
              key={id} id={id} viewBox="0 0 10 10" refX="8" refY="5"
              markerWidth="6" markerHeight="6" orient="auto-start-reverse"
            >
              <path
                d="M 1.5 1.5 L 8.5 5 L 1.5 8.5" fill="none" stroke={stroke}
                strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
              />
            </marker>
          ))}
        </defs>

        {/* Start pill */}
        <rect
          x="10" y="34" width="96" height="44" rx="22"
          fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.25"
        />
        <text x="58" y="60.5" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="var(--rp-c-text-1)">
          你的 .py 代码
        </text>
        <line
          x1="106" y1="56" x2="129" y2="56"
          stroke="var(--rp-c-text-2)" strokeWidth="1.5" markerEnd={`url(#${neutralArrow})`}
        />

        {/* Stage 1: Parse / Syntax check */}
        <rect
          x="132" y="28" width="150" height="56" rx="10"
          fill="var(--rp-c-brand-tint)" stroke="var(--rp-c-brand)" strokeWidth="1.5"
        />
        <text x="207" y="49" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--rp-c-brand)">
          阶段 1
        </text>
        <text x="207" y="69" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="var(--rp-c-text-1)">
          通读检查语法
        </text>

        {/* Stage 1 -> Stage 2 */}
        <line
          x1="282" y1="56" x2="433" y2="56"
          stroke="var(--book-accent-emerald)" strokeWidth="1.5" markerEnd={`url(#${emeraldArrow})`}
        />
        <rect
          x="324" y="44" width="68" height="24" rx="12"
          fill="var(--rp-c-bg)" stroke="var(--book-accent-emerald)" strokeOpacity="0.55" strokeWidth="1"
        />
        <text x="358" y="60" textAnchor="middle" fontSize="11.5" fontWeight="500" fill="var(--book-accent-emerald)">
          语法合法
        </text>

        {/* Stage 2: Execute line by line */}
        <rect
          x="436" y="28" width="150" height="56" rx="10"
          fill="var(--rp-c-brand-tint)" stroke="var(--rp-c-brand)" strokeWidth="1.5"
        />
        <text x="511" y="49" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--rp-c-brand)">
          阶段 2
        </text>
        <text x="511" y="69" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="var(--rp-c-text-1)">
          逐行执行代码
        </text>

        {/* Stage 2 -> Finish */}
        <line
          x1="586" y1="56" x2="615" y2="56"
          stroke="var(--book-accent-emerald)" strokeWidth="1.5" markerEnd={`url(#${emeraldArrow})`}
        />
        <rect
          x="618" y="34" width="92" height="44" rx="22"
          fill="var(--book-accent-emerald-soft)" stroke="var(--book-accent-emerald)" strokeWidth="1.5"
        />
        <text x="664" y="60.5" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--book-accent-emerald)">
          顺利结束
        </text>

        {/* Stage 1 downward failure branch */}
        <line
          x1="207" y1="84" x2="207" y2="144"
          stroke="var(--book-accent-amber)" strokeWidth="1.5" markerEnd={`url(#${amberArrow})`}
        />
        <text x="217" y="118" fontSize="11.5" fontWeight="500" fill="var(--book-accent-amber)">
          格式不合规则
        </text>
        <rect
          x="81" y="148" width="252" height="78" rx="10"
          fill="var(--book-accent-amber-soft)" stroke="var(--book-accent-amber)" strokeWidth="1.25"
        />
        <text
          x="207" y="177" textAnchor="middle" fontSize="13.5" fontWeight="600"
          fill="var(--book-accent-amber)" style={MONO_STYLE}
        >
          SyntaxError
        </text>
        <text x="207" y="204" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
          程序尚未启动，一行都不会运行
        </text>

        {/* Stage 2 downward failure branch */}
        <line
          x1="511" y1="84" x2="511" y2="144"
          stroke="var(--book-accent-crimson)" strokeWidth="1.5" markerEnd={`url(#${crimsonArrow})`}
        />
        <text x="521" y="118" fontSize="11.5" fontWeight="500" fill="var(--book-accent-crimson)">
          中途遇到非法操作
        </text>
        <rect
          x="353" y="148" width="316" height="78" rx="10"
          fill="var(--book-accent-crimson-soft)" stroke="var(--book-accent-crimson)" strokeWidth="1.25"
        />
        <text
          x="511" y="177" textAnchor="middle" fontSize="13.5" fontWeight="600"
          fill="var(--book-accent-crimson)" style={MONO_STYLE}
        >
          Runtime Exception
        </text>
        <text x="511" y="204" textAnchor="middle" fontSize="11" fill="var(--rp-c-text-2)" style={MONO_STYLE}>
          NameError / ZeroDivisionError / TypeError
        </text>
      </svg>

      <figcaption className="mt-2.5 text-center text-xs text-book-muted">
        图 1-3：语法错误在代码开跑前就会被拦下，运行时异常则发生在逐行执行过程中
      </figcaption>
    </figure>
  );
}
