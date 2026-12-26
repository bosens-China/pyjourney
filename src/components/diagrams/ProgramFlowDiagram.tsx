import { useId } from "react";

const MONO_STYLE = { fontFamily: "var(--rp-font-family-mono)" } as const;

export function ProgramFlowDiagram() {
  const arrowId = useId();

  return (
    <figure className="my-6 rounded-xl border border-book-border bg-book-card p-4 sm:p-5">
      <svg
        viewBox="0 0 720 190"
        className="block h-auto w-full"
        role="img"
        aria-label="程序的基本脉络：输入、处理、输出"
      >
        <defs>
          <marker
            id={arrowId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path
              d="M 1.5 1.5 L 8.5 5 L 1.5 8.5"
              fill="none"
              stroke="var(--rp-c-text-2)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        </defs>

        {/* Box 1: Input */}
        <g>
          <rect
            x="14" y="20" width="190" height="150" rx="10"
            fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.25"
          />
          <text x="109" y="47" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="var(--rp-c-text-1)">
            ① 输入 Input
          </text>
          <line x1="28" y1="60" x2="190" y2="60" stroke="var(--rp-c-divider-light)" strokeWidth="1" />
          <rect
            x="26" y="72" width="166" height="62" rx="7"
            fill="var(--rp-c-bg)" stroke="var(--rp-c-divider-light)" strokeWidth="1"
          />
          <text x="109" y="97" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            cups = 3
          </text>
          <text x="109" y="119" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            unit_price = 28
          </text>
          <text x="109" y="155" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
            原始数据
          </text>
        </g>

        <line
          x1="212" y1="95" x2="238" y2="95"
          stroke="var(--rp-c-text-2)" strokeWidth="1.6" markerEnd={`url(#${arrowId})`}
        />

        {/* Box 2: Process */}
        <g>
          <rect
            x="246" y="20" width="228" height="150" rx="10"
            fill="var(--rp-c-brand-tint)" stroke="var(--rp-c-brand)" strokeWidth="1.5"
          />
          <text x="360" y="47" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="var(--rp-c-brand)">
            ② 处理 Process
          </text>
          <line
            x1="260" y1="60" x2="460" y2="60"
            stroke="var(--rp-c-brand)" strokeOpacity="0.25" strokeWidth="1"
          />
          <rect
            x="258" y="72" width="204" height="62" rx="7"
            fill="var(--rp-c-bg)" stroke="var(--rp-c-brand)" strokeOpacity="0.35" strokeWidth="1"
          />
          <text x="360" y="108" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            total = cups * unit_price
          </text>
          <text x="360" y="155" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
            按规则计算
          </text>
        </g>

        <line
          x1="482" y1="95" x2="508" y2="95"
          stroke="var(--rp-c-text-2)" strokeWidth="1.6" markerEnd={`url(#${arrowId})`}
        />

        {/* Box 3: Output */}
        <g>
          <rect
            x="516" y="20" width="190" height="150" rx="10"
            fill="var(--book-accent-emerald-soft)" stroke="var(--book-accent-emerald)" strokeWidth="1.5"
          />
          <text x="611" y="47" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="var(--book-accent-emerald)">
            ③ 输出 Output
          </text>
          <line
            x1="530" y1="60" x2="692" y2="60"
            stroke="var(--book-accent-emerald)" strokeOpacity="0.25" strokeWidth="1"
          />
          <rect
            x="528" y="72" width="166" height="62" rx="7"
            fill="var(--rp-c-bg)" stroke="var(--book-accent-emerald)" strokeOpacity="0.35" strokeWidth="1"
          />
          <text x="611" y="108" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="var(--book-accent-emerald)">
            一共需要支付 84 元
          </text>
          <text x="611" y="155" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
            呈现结果
          </text>
        </g>
      </svg>

      <figcaption className="mt-2.5 text-center text-xs text-book-muted">
        图 1-1：无论程序规模大小，本质上都沿着“输入 → 处理 → 输出”三条脉络运转
      </figcaption>
    </figure>
  );
}
