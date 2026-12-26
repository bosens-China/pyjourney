import { useId } from "react";

const MONO_STYLE = { fontFamily: "var(--rp-font-family-mono)" } as const;

export function DecoratorOrderDiagram() {
  const baseId = useId();
  const amberArrow = `${baseId}-amber`;
  const brandArrow = `${baseId}-brand`;
  const emeraldArrow = `${baseId}-emerald`;

  return (
    <figure className="my-6 rounded-xl border border-book-border bg-book-card p-4 sm:p-5">
      <svg
        viewBox="0 0 720 318"
        className="block h-auto w-full"
        role="img"
        aria-label="多层装饰器包装顺序（自下而上）与调用执行顺序（由外向内再返回）"
      >
        <defs>
          <marker
            id={amberArrow}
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
              stroke="var(--book-accent-amber)"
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

        {/* Left panel: Definition / wrapping phase (bottom-up) */}
        <g>
          <rect
            x="16" y="14" width="332" height="290" rx="10"
            fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.25"
          />
          <text x="34" y="40" fontSize="13.5" fontWeight="600" fill="var(--rp-c-text-1)">
            ① 定义时：自下而上套壳（包装）
          </text>

          {/* Source code card */}
          <rect
            x="32" y="56" width="124" height="114" rx="8"
            fill="var(--rp-c-bg)" stroke="var(--rp-c-divider-light)" strokeWidth="1"
          />
          <text x="46" y="82" fontSize="12.5" fontWeight="600" fill="var(--rp-c-brand)" style={MONO_STYLE}>
            @outer
          </text>
          <text x="46" y="114" fontSize="12.5" fontWeight="600" fill="var(--book-accent-amber)" style={MONO_STYLE}>
            @inner
          </text>
          <text x="46" y="146" fontSize="12.5" fontWeight="600" fill="var(--book-accent-emerald)" style={MONO_STYLE}>
            def greet():
          </text>

          {/* Step 2 (top) */}
          <rect
            x="184" y="56" width="148" height="46" rx="8"
            fill="var(--rp-c-brand-tint)" stroke="var(--rp-c-brand)" strokeWidth="1.35"
          />
          <text x="258" y="75" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--rp-c-brand)">
            第二步：再包外层
          </text>
          <text x="258" y="93" textAnchor="middle" fontSize="11.5" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            outer(inner_fn)
          </text>

          {/* Bottom-up arrow between step 1 and step 2 */}
          <line
            x1="258" y1="124" x2="258" y2="106"
            stroke="var(--rp-c-brand)" strokeWidth="1.6" markerEnd={`url(#${brandArrow})`}
          />

          {/* Step 1 (bottom) */}
          <rect
            x="184" y="128" width="148" height="46" rx="8"
            fill="var(--book-accent-amber-soft)" stroke="var(--book-accent-amber)" strokeWidth="1.35"
          />
          <text x="258" y="147" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--book-accent-amber)">
            第一步：先包内层
          </text>
          <text x="258" y="165" textAnchor="middle" fontSize="11.5" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            inner(greet)
          </text>

          {/* Connect @inner + def greet -> Step 1 */}
          <line
            x1="156" y1="146" x2="180" y2="146"
            stroke="var(--book-accent-amber)" strokeWidth="1.5" markerEnd={`url(#${amberArrow})`}
          />
          {/* Connect @outer -> Step 2 */}
          <line
            x1="156" y1="78" x2="180" y2="78"
            stroke="var(--rp-c-brand)" strokeWidth="1.5" markerEnd={`url(#${brandArrow})`}
          />

          {/* Equivalence formula */}
          <rect
            x="32" y="196" width="300" height="74" rx="8"
            fill="var(--rp-c-bg)" stroke="var(--rp-c-divider)" strokeWidth="1.2"
          />
          <text x="182" y="219" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
            语法糖等价于下面这句重新绑定：
          </text>
          <text x="182" y="247" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--rp-c-brand)" style={MONO_STYLE}>
            greet = outer(inner(greet))
          </text>
        </g>

        {/* Right panel: Call phase (outside-in then back out) */}
        <g>
          <rect
            x="372" y="14" width="332" height="290" rx="10"
            fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.25"
          />
          <text x="390" y="40" fontSize="13.5" fontWeight="600" fill="var(--rp-c-text-1)">
            ② 调用 greet()：由外向内，再原路返回
          </text>

          {/* Outer layer */}
          <rect
            x="390" y="54" width="296" height="234" rx="10"
            fill="var(--rp-c-brand-tint)" stroke="var(--rp-c-brand)" strokeWidth="1.4"
          />
          <text x="406" y="75" fontSize="12" fontWeight="600" fill="var(--rp-c-brand)">
            1. 进入 outer 前置逻辑
          </text>
          <text x="670" y="75" textAnchor="end" fontSize="11.5" fill="var(--rp-c-brand)" style={MONO_STYLE}>
            @outer
          </text>

          {/* Inner layer */}
          <rect
            x="408" y="88" width="260" height="150" rx="9"
            fill="var(--book-accent-amber-soft)" stroke="var(--book-accent-amber)" strokeWidth="1.35"
          />
          <text x="424" y="109" fontSize="12" fontWeight="600" fill="var(--book-accent-amber)">
            2. 进入 inner 前置逻辑
          </text>
          <text x="652" y="109" textAnchor="end" fontSize="11.5" fill="var(--book-accent-amber)" style={MONO_STYLE}>
            @inner
          </text>

          {/* Core function */}
          <rect
            x="428" y="124" width="220" height="72" rx="8"
            fill="var(--book-accent-emerald-soft)" stroke="var(--book-accent-emerald)" strokeWidth="1.4"
          />
          <text x="538" y="153" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--book-accent-emerald)">
            3. 执行原 greet()
          </text>
          <text x="538" y="177" textAnchor="middle" fontSize="11.5" fill="var(--rp-c-text-2)">
            先穿入核心，再把返回值往外传
          </text>

          <text x="538" y="224" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--book-accent-amber)">
            4. 回到 inner 后置收尾
          </text>
          <text x="538" y="266" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--rp-c-brand)">
            5. 回到 outer 后置收尾并返回
          </text>
        </g>
      </svg>

      <figcaption className="mt-2.5 text-center text-xs text-book-muted">
        图 13-1：装饰器在定义阶段自下而上层层包裹函数，真正调用时则像剥洋葱一样从外层进入、从内层返回
      </figcaption>
    </figure>
  );
}
