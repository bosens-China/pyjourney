import { useId } from "react";

const MONO_STYLE = { fontFamily: "var(--rp-font-family-mono)" } as const;

export function TryExceptFlowDiagram() {
  const baseId = useId();
  const emeraldArrow = `${baseId}-emerald`;
  const crimsonArrow = `${baseId}-crimson`;
  const brandArrow = `${baseId}-brand`;

  return (
    <figure className="my-6 rounded-xl border border-book-border bg-book-card p-4 sm:p-5">
      <svg
        viewBox="0 0 720 272"
        className="block h-auto w-full"
        role="img"
        aria-label="try-except-else-finally 双路径执行流向"
      >
        <defs>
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
          <marker
            id={crimsonArrow}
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
              stroke="var(--book-accent-crimson)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
          <marker
            id={brandArrow}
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
              stroke="var(--rp-c-brand)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        </defs>

        {/* Left box: try */}
        <g>
          <rect
            x="16" y="72" width="142" height="106" rx="10"
            fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.35"
          />
          <text x="87" y="103" textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            try:
          </text>
          <line x1="32" y1="114" x2="142" y2="114" stroke="var(--rp-c-divider-light)" strokeWidth="1" />
          <text x="87" y="138" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
            执行可能出错的
          </text>
          <text x="87" y="157" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
            核心语句
          </text>
        </g>

        {/* Upper fork: No exception -> else */}
        <path
          d="M 158 102 H 188 Q 198 102 198 92 V 76 Q 198 66 208 66 H 242"
          fill="none" stroke="var(--book-accent-emerald)" strokeWidth="1.6" markerEnd={`url(#${emeraldArrow})`}
        />
        <text x="202" y="54" textAnchor="middle" fontSize="11.5" fontWeight="500" fill="var(--book-accent-emerald)">
          无异常
        </text>

        <g>
          <rect
            x="248" y="22" width="194" height="86" rx="10"
            fill="var(--book-accent-emerald-soft)" stroke="var(--book-accent-emerald)" strokeWidth="1.35"
          />
          <text x="345" y="48" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="var(--book-accent-emerald)" style={MONO_STYLE}>
            else:
          </text>
          <text x="345" y="72" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-1)">
            仅在 try 成功时运行
          </text>
          <text x="345" y="92" textAnchor="middle" fontSize="11.5" fill="var(--rp-c-text-2)">
            避免把后续代码混入 try
          </text>
        </g>

        {/* Lower fork: Exception -> except */}
        <path
          d="M 158 148 H 188 Q 198 148 198 158 V 172 Q 198 182 208 182 H 242"
          fill="none" stroke="var(--book-accent-crimson)" strokeWidth="1.6" markerEnd={`url(#${crimsonArrow})`}
        />
        <text x="202" y="202" textAnchor="middle" fontSize="11.5" fontWeight="500" fill="var(--book-accent-crimson)">
          抛出异常
        </text>

        <g>
          <rect
            x="248" y="138" width="194" height="86" rx="10"
            fill="var(--book-accent-crimson-soft)" stroke="var(--book-accent-crimson)" strokeWidth="1.35"
          />
          <text x="345" y="164" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--book-accent-crimson)" style={MONO_STYLE}>
            except ValueError:
          </text>
          <text x="345" y="188" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-1)">
            捕获匹配异常并恢复
          </text>
          <text x="345" y="208" textAnchor="middle" fontSize="11.5" fill="var(--rp-c-text-2)">
            跳过 else 直接往下走
          </text>
        </g>

        {/* Converge to finally */}
        <path
          d="M 442 66 H 468 Q 478 66 478 76 V 98 Q 478 108 488 108 H 506"
          fill="none" stroke="var(--rp-c-brand)" strokeWidth="1.6" markerEnd={`url(#${brandArrow})`}
        />
        <path
          d="M 442 182 H 468 Q 478 182 478 172 V 150 Q 478 140 488 140 H 506"
          fill="none" stroke="var(--rp-c-brand)" strokeWidth="1.6" markerEnd={`url(#${brandArrow})`}
        />

        <g>
          <rect
            x="512" y="64" width="192" height="122" rx="10"
            fill="var(--rp-c-brand-tint)" stroke="var(--rp-c-brand)" strokeWidth="1.5"
          />
          <text x="608" y="94" textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--rp-c-brand)" style={MONO_STYLE}>
            finally:
          </text>
          <line
            x1="530" y1="106" x2="686" y2="106"
            stroke="var(--rp-c-brand)" strokeOpacity="0.3" strokeWidth="1"
          />
          <text x="608" y="130" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="var(--rp-c-text-1)">
            无论是否报错，必定执行
          </text>
          <text x="608" y="153" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
            适合放收尾与清理动作
          </text>
          <text x="608" y="172" textAnchor="middle" fontSize="11.5" fill="var(--rp-c-text-2)">
            （如关闭连接、释放临时文件）
          </text>
        </g>

        {/* Bottom legend */}
        <text x="360" y="254" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
          成功路径：try → else → finally ｜ 异常路径：try → except → finally
        </text>
      </svg>

      <figcaption className="mt-2.5 text-center text-xs text-book-muted">
        图 8-1：else 与 except 互斥，分别负责“顺利时续接”与“出错时兜底”；两条路径最终都会汇入 finally
      </figcaption>
    </figure>
  );
}
