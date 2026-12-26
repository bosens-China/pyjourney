import { useId } from "react";

const MONO_STYLE = { fontFamily: "var(--rp-font-family-mono)" } as const;

export function MatchFlowDiagram() {
  const baseId = useId();
  const brandArrow = `${baseId}-brand`;
  const emeraldArrow = `${baseId}-emerald`;
  const amberArrow = `${baseId}-amber`;
  const neutralArrow = `${baseId}-neutral`;

  const markers = [
    [brandArrow, "var(--rp-c-brand)"],
    [emeraldArrow, "var(--book-accent-emerald)"],
    [amberArrow, "var(--book-accent-amber)"],
    [neutralArrow, "var(--rp-c-text-2)"],
  ] as const;

  return (
    <figure className="my-6 rounded-xl border border-book-border bg-book-card p-4 sm:p-5">
      <svg
        viewBox="0 0 720 310"
        className="block h-auto w-full"
        role="img"
        aria-label="match-case 结构化模式匹配：自上而下匹配、if 守卫过滤与通配符兜底"
      >
        <defs>
          {markers.map(([id, stroke]) => (
            <marker
              key={id}
              id={id}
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
                stroke={stroke}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          ))}
        </defs>

        {/* Input box */}
        <rect
          x="16" y="22" width="154" height="64" rx="10"
          fill="var(--rp-c-brand-tint)" stroke="var(--rp-c-brand)" strokeWidth="1.5"
        />
        <text x="93" y="46" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--rp-c-brand)">
          待匹配目标
        </text>
        <text x="93" y="68" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
          match status:
        </text>
        <line
          x1="170" y1="54" x2="210" y2="54"
          stroke="var(--rp-c-brand)" strokeWidth="1.6" markerEnd={`url(#${brandArrow})`}
        />

        {/* Rules summary card on bottom-left */}
        <rect
          x="16" y="114" width="176" height="174" rx="10"
          fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.25"
        />
        <text x="30" y="140" fontSize="12.5" fontWeight="600" fill="var(--rp-c-text-1)">
          四条核心规则
        </text>
        <line x1="30" y1="150" x2="178" y2="150" stroke="var(--rp-c-divider-light)" strokeWidth="1" />
        <text x="30" y="174" fontSize="12" fill="var(--rp-c-text-2)">
          1. 自上而下逐条试
        </text>
        <text x="30" y="202" fontSize="12" fill="var(--rp-c-text-2)">
          2. 命中第一条即止
        </text>
        <text x="30" y="230" fontSize="12" fill="var(--rp-c-text-2)">
          3. 仅当模式与 if 守卫
        </text>
        <text x="44" y="248" fontSize="12" fill="var(--rp-c-text-2)">
          同时通过才进入分支
        </text>
        <text x="30" y="274" fontSize="12" fontWeight="500" fill="var(--book-accent-amber)">
          4. _ 放最后兜底
        </text>

        {/* Gate 1: exact literal */}
        <g>
          <rect
            x="216" y="18" width="248" height="72" rx="10"
            fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.25"
          />
          <text x="340" y="45" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            case 200:
          </text>
          <text x="340" y="70" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
            字面量 / 结构模式匹配
          </text>

          <line
            x1="464" y1="54" x2="516" y2="54"
            stroke="var(--book-accent-emerald)" strokeWidth="1.6" markerEnd={`url(#${emeraldArrow})`}
          />
          <text x="490" y="45" textAnchor="middle" fontSize="11.5" fontWeight="500" fill="var(--book-accent-emerald)">
            命中
          </text>

          <rect
            x="522" y="24" width="182" height="60" rx="10"
            fill="var(--book-accent-emerald-soft)" stroke="var(--book-accent-emerald)" strokeWidth="1.35"
          />
          <text x="613" y="49" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--book-accent-emerald)">
            执行并返回 "成功"
          </text>
          <text x="613" y="69" textAnchor="middle" fontSize="11.5" fill="var(--rp-c-text-2)">
            不再检查后续 case
          </text>
        </g>

        {/* Gate 1 -> Gate 2 */}
        <line
          x1="340" y1="90" x2="340" y2="118"
          stroke="var(--rp-c-text-2)" strokeWidth="1.5" markerEnd={`url(#${neutralArrow})`}
        />
        <text x="350" y="109" fontSize="11.5" fill="var(--rp-c-text-2)">
          不匹配
        </text>

        {/* Gate 2: pattern + if guard */}
        <g>
          <rect
            x="216" y="122" width="248" height="78" rx="10"
            fill="var(--book-accent-amber-soft)" stroke="var(--book-accent-amber)" strokeWidth="1.35"
          />
          <text x="340" y="149" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--book-accent-amber)" style={MONO_STYLE}>
            case code if code &gt;= 400:
          </text>
          <text x="340" y="174" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-1)">
            先绑定变量，再检 if 守卫条件
          </text>

          <line
            x1="464" y1="161" x2="516" y2="161"
            stroke="var(--book-accent-amber)" strokeWidth="1.6" markerEnd={`url(#${amberArrow})`}
          />
          <text x="490" y="152" textAnchor="middle" fontSize="11.5" fontWeight="500" fill="var(--book-accent-amber)">
            守卫真
          </text>

          <rect
            x="522" y="131" width="182" height="60" rx="10"
            fill="var(--book-accent-amber-soft)" stroke="var(--book-accent-amber)" strokeWidth="1.35"
          />
          <text x="613" y="156" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--book-accent-amber)">
            进入错误分支
          </text>
          <text x="613" y="176" textAnchor="middle" fontSize="11.5" fill="var(--rp-c-text-2)">
            守卫为假则继续往下
          </text>
        </g>

        {/* Gate 2 -> Gate 3 */}
        <line
          x1="340" y1="200" x2="340" y2="226"
          stroke="var(--rp-c-text-2)" strokeWidth="1.5" markerEnd={`url(#${neutralArrow})`}
        />
        <text x="350" y="218" fontSize="11.5" fill="var(--rp-c-text-2)">
          未命中 / 守卫为假
        </text>

        {/* Gate 3: wildcard _ */}
        <g>
          <rect
            x="216" y="230" width="248" height="64" rx="10"
            fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.25"
          />
          <text x="340" y="255" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            case _:
          </text>
          <text x="340" y="278" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
            通配符（匹配任意值且不绑定名称）
          </text>

          <line
            x1="464" y1="262" x2="516" y2="262"
            stroke="var(--rp-c-text-2)" strokeWidth="1.5" markerEnd={`url(#${neutralArrow})`}
          />
          <text x="490" y="253" textAnchor="middle" fontSize="11.5" fill="var(--rp-c-text-2)">
            兜底
          </text>

          <rect
            x="522" y="232" width="182" height="60" rx="10"
            fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.25"
          />
          <text x="613" y="258" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--rp-c-text-1)">
            执行默认处理
          </text>
          <text x="613" y="278" textAnchor="middle" fontSize="11.5" fill="var(--rp-c-text-2)">
            避免漏掉未预料的状态
          </text>
        </g>
      </svg>

      <figcaption className="mt-2.5 text-center text-xs text-book-muted">
        图 4-2：match 语句自上而下依次尝试各条 case 模式，命中第一条后即退出匹配
      </figcaption>
    </figure>
  );
}
