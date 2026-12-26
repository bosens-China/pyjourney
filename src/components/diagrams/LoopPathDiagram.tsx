import { useId } from "react";

const MONO_STYLE = { fontFamily: "var(--rp-font-family-mono)" } as const;

export function LoopPathDiagram() {
  const baseId = useId();
  const neutralArrow = `${baseId}-neutral`;
  const emeraldArrow = `${baseId}-emerald`;

  return (
    <figure className="my-6 rounded-xl border border-book-border bg-book-card p-4 sm:p-5">
      <svg
        viewBox="0 0 720 336"
        className="block h-auto w-full"
        role="img"
        aria-label="for 循环直接遍历元素与索引思维对比，以及 range 左闭右开区间"
      >
        <defs>
          <marker
            id={neutralArrow}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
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
          <marker
            id={emeraldArrow}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path
              d="M 1.5 1.5 L 8.5 5 L 1.5 8.5"
              fill="none"
              stroke="var(--book-accent-emerald)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        </defs>

        {/* Left card: Index-based detour */}
        <g>
          <rect
            x="16" y="14" width="332" height="172" rx="10"
            fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.25"
          />
          <text x="32" y="39" fontSize="13" fontWeight="600" fill="var(--rp-c-text-1)">
            常见绕路：先数下标，再取元素
          </text>
          <rect
            x="270" y="23" width="64" height="22" rx="11"
            fill="var(--book-accent-amber-soft)" stroke="var(--book-accent-amber)" strokeOpacity="0.45" strokeWidth="1"
          />
          <text x="302" y="38" textAnchor="middle" fontSize="11.5" fontWeight="500" fill="var(--book-accent-amber)">
            多绕一步
          </text>

          <rect
            x="32" y="54" width="300" height="32" rx="7"
            fill="var(--rp-c-bg)" stroke="var(--rp-c-divider-light)" strokeWidth="1"
          />
          <text x="182" y="74.5" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)" style={MONO_STYLE}>
            for i in range(len(items)):
          </text>

          <rect
            x="32" y="102" width="76" height="44" rx="7"
            fill="var(--rp-c-bg)" stroke="var(--rp-c-divider)" strokeWidth="1"
          />
          <text x="70" y="128" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            i = 0,1,2
          </text>

          <line
            x1="112" y1="124" x2="132" y2="124"
            stroke="var(--rp-c-text-2)" strokeWidth="1.4" markerEnd={`url(#${neutralArrow})`}
          />

          <rect
            x="136" y="102" width="84" height="44" rx="7"
            fill="var(--rp-c-bg)" stroke="var(--rp-c-divider)" strokeWidth="1"
          />
          <text x="178" y="128" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            items[i]
          </text>

          <line
            x1="224" y1="124" x2="244" y2="124"
            stroke="var(--rp-c-text-2)" strokeWidth="1.4" markerEnd={`url(#${neutralArrow})`}
          />

          <rect
            x="248" y="102" width="84" height="44" rx="7"
            fill="var(--book-accent-amber-soft)" stroke="var(--book-accent-amber)" strokeOpacity="0.5" strokeWidth="1"
          />
          <text x="290" y="128" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--book-accent-amber)" style={MONO_STYLE}>
            "apple"
          </text>

          <text x="182" y="170" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
            每次都要经由下标中转，容易写错边界
          </text>
        </g>

        {/* Right card: Direct element iteration */}
        <g>
          <rect
            x="372" y="14" width="332" height="172" rx="10"
            fill="var(--book-accent-emerald-soft)" stroke="var(--book-accent-emerald)" strokeWidth="1.4"
          />
          <text x="388" y="39" fontSize="13" fontWeight="600" fill="var(--rp-c-text-1)">
            Python 写法：直接逐个取出元素
          </text>
          <rect
            x="644" y="23" width="46" height="22" rx="11"
            fill="var(--rp-c-bg)" stroke="var(--book-accent-emerald)" strokeOpacity="0.55" strokeWidth="1"
          />
          <text x="667" y="38" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--book-accent-emerald)">
            推荐
          </text>

          <rect
            x="388" y="54" width="300" height="32" rx="7"
            fill="var(--rp-c-bg)" stroke="var(--book-accent-emerald)" strokeOpacity="0.4" strokeWidth="1"
          />
          <text x="538" y="74.5" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--book-accent-emerald)" style={MONO_STYLE}>
            for item in items:
          </text>

          <rect
            x="388" y="102" width="126" height="44" rx="7"
            fill="var(--rp-c-bg)" stroke="var(--book-accent-emerald)" strokeOpacity="0.4" strokeWidth="1"
          />
          <text x="451" y="128" textAnchor="middle" fontSize="11.5" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            ["apple", "tea"]
          </text>

          <line
            x1="518" y1="124" x2="558" y2="124"
            stroke="var(--book-accent-emerald)" strokeWidth="1.6" markerEnd={`url(#${emeraldArrow})`}
          />
          <text x="538" y="114" textAnchor="middle" fontSize="11.5" fontWeight="500" fill="var(--book-accent-emerald)">
            交出
          </text>

          <rect
            x="562" y="102" width="126" height="44" rx="7"
            fill="var(--rp-c-bg)" stroke="var(--book-accent-emerald)" strokeWidth="1.25"
          />
          <text x="625" y="128" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--book-accent-emerald)" style={MONO_STYLE}>
            item = "apple"
          </text>

          <text x="538" y="170" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-1)">
            无需编号即可遍历，读起来接近自然语言
          </text>
        </g>

        {/* Bottom card: range(1, 5) half-open interval */}
        <g>
          <rect
            x="16" y="202" width="688" height="120" rx="10"
            fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.25"
          />
          <text x="34" y="229" fontSize="13" fontWeight="600" fill="var(--rp-c-text-1)">
            需要计数时用 range()：左闭右开，包含起点、停在终点前
          </text>
          <rect
            x="546" y="212" width="142" height="24" rx="12"
            fill="var(--rp-c-brand-tint)" stroke="var(--rp-c-brand)" strokeOpacity="0.4" strokeWidth="1"
          />
          <text x="617" y="228.5" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--rp-c-brand)" style={MONO_STYLE}>
            range(1, 5)
          </text>

          {/* Number track */}
          <line x1="90" y1="278" x2="630" y2="278" stroke="var(--rp-c-divider)" strokeWidth="2" />
          <line x1="140" y1="278" x2="470" y2="278" stroke="var(--book-accent-emerald)" strokeWidth="3.5" />

          {[
            { n: "1", x: 140, included: true, note: "[ 包含起点" },
            { n: "2", x: 250, included: true, note: "" },
            { n: "3", x: 360, included: true, note: "" },
            { n: "4", x: 470, included: true, note: "最后一个" },
            { n: "5", x: 580, included: false, note: ") 不含终点" },
          ].map((tick) => (
            <g key={tick.n}>
              {tick.included ? (
                <circle
                  cx={tick.x} cy="278" r="15"
                  fill="var(--book-accent-emerald)" stroke="var(--rp-c-bg)" strokeWidth="2"
                />
              ) : (
                <circle
                  cx={tick.x} cy="278" r="15"
                  fill="var(--rp-c-bg)" stroke="var(--book-accent-amber)" strokeWidth="1.8" strokeDasharray="3.5 2.5"
                />
              )}
              <text
                x={tick.x} y="282.5" textAnchor="middle" fontSize="13" fontWeight="600"
                fill={tick.included ? "#ffffff" : "var(--book-accent-amber)"}
                style={MONO_STYLE}
              >
                {tick.n}
              </text>
              {tick.note && (
                <text
                  x={tick.x} y="309" textAnchor="middle" fontSize="11.5" fontWeight="500"
                  fill={tick.included ? "var(--book-accent-emerald)" : "var(--book-accent-amber)"}
                >
                  {tick.note}
                </text>
              )}
            </g>
          ))}
        </g>
      </svg>

      <figcaption className="mt-2.5 text-center text-xs text-book-muted">
        图 4-1：for 循环默认直接取出容器里的每个元素；需要数字序列时，range(start, stop) 按左闭右开生成
      </figcaption>
    </figure>
  );
}
