import { useId } from "react";

const MONO_STYLE = { fontFamily: "var(--rp-font-family-mono)" } as const;

export function PackageImportDiagram() {
  const baseId = useId();
  const emeraldArrow = `${baseId}-emerald`;
  const neutralArrow = `${baseId}-neutral`;

  return (
    <figure className="my-6 rounded-xl border border-book-border bg-book-card p-4 sm:p-5">
      <svg
        viewBox="0 0 720 310"
        className="block h-auto w-full"
        role="img"
        aria-label="Python 包目录结构、绝对与相对导入路径，以及 __name__ == '__main__' 执行分岔"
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
        </defs>

        {/* Left panel: Package tree & import resolution */}
        <g>
          <rect
            x="16" y="14" width="346" height="282" rx="10"
            fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.25"
          />
          <text x="34" y="40" fontSize="13.5" fontWeight="600" fill="var(--rp-c-text-1)">
            包目录树与导入路径解析
          </text>

          {/* Directory tree box */}
          <rect
            x="32" y="54" width="314" height="146" rx="8"
            fill="var(--rp-c-bg)" stroke="var(--rp-c-divider-light)" strokeWidth="1"
          />

          <text x="48" y="79" fontSize="12.5" fontWeight="600" fill="var(--rp-c-brand)" style={MONO_STYLE}>
            my_app/
          </text>
          <text x="120" y="79" fontSize="11.5" fill="var(--rp-c-text-2)">
            顶层包目录
          </text>

          <text x="48" y="103" fontSize="12" fill="var(--book-accent-emerald)" style={MONO_STYLE}>
            ├── __init__.py
          </text>
          <text x="180" y="103" fontSize="11.5" fill="var(--rp-c-text-2)">
            声明包与导出接口
          </text>

          <text x="48" y="127" fontSize="12" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            ├── utils.py
          </text>
          <text x="180" y="127" fontSize="11.5" fill="var(--rp-c-text-2)">
            定义 slugify()
          </text>

          <text x="48" y="151" fontSize="12" fontWeight="600" fill="var(--rp-c-brand)" style={MONO_STYLE}>
            └── sub/
          </text>
          <text x="180" y="151" fontSize="11.5" fill="var(--rp-c-text-2)">
            子包目录
          </text>

          <text x="72" y="174" fontSize="12" fill="var(--rp-c-text-2)" style={MONO_STYLE}>
            ├── __init__.py
          </text>
          <text x="72" y="192" fontSize="12" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            └── helper.py
          </text>

          {/* Absolute vs relative import box */}
          <rect
            x="32" y="210" width="314" height="72" rx="8"
            fill="var(--rp-c-brand-tint)" stroke="var(--rp-c-brand)" strokeOpacity="0.35" strokeWidth="1"
          />
          <text x="46" y="232" fontSize="11.5" fontWeight="600" fill="var(--rp-c-brand)">
            在 sub/helper.py 中导入 utils.slugify：
          </text>
          <text x="46" y="252" fontSize="11.5" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            绝对：from my_app.utils import slugify
          </text>
          <text x="46" y="271" fontSize="11.5" fill="var(--rp-c-text-2)" style={MONO_STYLE}>
            相对：from ..utils import slugify
          </text>
        </g>

        {/* Right panel: __name__ == "__main__" fork */}
        <g>
          <rect
            x="378" y="14" width="326" height="282" rx="10"
            fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.25"
          />
          <text x="396" y="40" fontSize="13.5" fontWeight="600" fill="var(--rp-c-text-1)">
            同一个模块，两种运行身份（__name__）
          </text>

          {/* Module header pill */}
          <rect
            x="394" y="54" width="278" height="36" rx="8"
            fill="var(--rp-c-bg)" stroke="var(--rp-c-divider-light)" strokeWidth="1"
          />
          <text x="533" y="76.5" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            if __name__ == "__main__":
          </text>

          {/* Branch 1: Run directly */}
          <line
            x1="533" y1="90" x2="533" y2="112"
            stroke="var(--book-accent-emerald)" strokeWidth="1.5" markerEnd={`url(#${emeraldArrow})`}
          />
          <rect
            x="394" y="116" width="278" height="78" rx="8"
            fill="var(--book-accent-emerald-soft)" stroke="var(--book-accent-emerald)" strokeWidth="1.3"
          />
          <text x="410" y="138" fontSize="12" fontWeight="600" fill="var(--book-accent-emerald)">
            ① 直接运行：uv run -m my_app.utils
          </text>
          <text x="410" y="160" fontSize="12" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            __name__ == "__main__"
          </text>
          <text x="410" y="181" fontSize="12" fill="var(--rp-c-text-2)">
            条件为真 → 执行块内的入口或演示代码
          </text>

          {/* Branch 2: Imported (routed cleanly outside Branch 1 box along x=690) */}
          <path
            d="M 672 72 L 682 72 Q 690 72 690 80 L 690 236 Q 690 244 682 244 L 676 244"
            fill="none"
            stroke="var(--rp-c-text-2)" strokeWidth="1.4" markerEnd={`url(#${neutralArrow})`}
          />
          <rect
            x="394" y="206" width="278" height="76" rx="8"
            fill="var(--rp-c-bg)" stroke="var(--rp-c-divider)" strokeWidth="1.2"
          />
          <text x="410" y="228" fontSize="12" fontWeight="600" fill="var(--rp-c-text-1)">
            ② 被导入：import my_app.utils
          </text>
          <text x="410" y="249" fontSize="12" fill="var(--rp-c-brand)" style={MONO_STYLE}>
            __name__ == "my_app.utils"
          </text>
          <text x="410" y="270" fontSize="12" fill="var(--rp-c-text-2)">
            条件为假 → 跳过入口块，只加载函数与类
          </text>
        </g>
      </svg>

      <figcaption className="mt-2.5 text-center text-xs text-book-muted">
        图 7-1：包通过目录层级与 __init__.py 组织模块，__name__ 决定模块是“主动运行”还是“被导入复用”
      </figcaption>
    </figure>
  );
}
