import { useId } from "react";

const MONO_STYLE = { fontFamily: "var(--rp-font-family-mono)" } as const;

export function ContextExitDiagram() {
  const baseId = useId();
  const brandArrow = `${baseId}-brand`;
  const emeraldArrow = `${baseId}-emerald`;
  const crimsonArrow = `${baseId}-crimson`;

  return (
    <figure className="my-6 rounded-xl border border-book-border bg-book-card p-4 sm:p-5">
      <svg
        viewBox="0 0 720 278"
        className="block h-auto w-full"
        role="img"
        aria-label="with 上下文管理器生命周期：__enter__ 与正常/异常两条 __exit__ 退出路径"
      >
        <defs>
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
        </defs>

        {/* Step 1: __enter__ */}
        <g>
          <rect
            x="16" y="76" width="182" height="118" rx="10"
            fill="var(--rp-c-brand-tint)" stroke="var(--rp-c-brand)" strokeWidth="1.5"
          />
          <text x="107" y="102" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--rp-c-brand)">
            ① 进入 with 块
          </text>
          <text x="107" y="126" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            __enter__()
          </text>
          <line
            x1="32" y1="138" x2="182" y2="138"
            stroke="var(--rp-c-brand)" strokeOpacity="0.25" strokeWidth="1"
          />
          <text x="107" y="159" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
            准备资源并把返回值
          </text>
          <text x="107" y="178" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
            绑定给 as 后的变量
          </text>
        </g>

        <line
          x1="198" y1="135" x2="226" y2="135"
          stroke="var(--rp-c-brand)" strokeWidth="1.6" markerEnd={`url(#${brandArrow})`}
        />

        {/* Step 2: with body */}
        <g>
          <rect
            x="232" y="88" width="126" height="94" rx="10"
            fill="var(--rp-c-bg-soft)" stroke="var(--rp-c-divider)" strokeWidth="1.35"
          />
          <text x="295" y="114" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--rp-c-text-2)">
            ② 执行代码块
          </text>
          <text x="295" y="139" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            with ... as f:
          </text>
          <text x="295" y="163" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
            读写或处理业务
          </text>
        </g>

        {/* Fork 3a: Normal exit */}
        <path
          d="M 358 114 H 380 Q 390 114 390 104 V 78 Q 390 68 400 68 H 424"
          fill="none" stroke="var(--book-accent-emerald)" strokeWidth="1.6" markerEnd={`url(#${emeraldArrow})`}
        />
        <text x="394" y="55" textAnchor="middle" fontSize="11.5" fontWeight="500" fill="var(--book-accent-emerald)">
          正常完成
        </text>

        <g>
          <rect
            x="430" y="20" width="274" height="98" rx="10"
            fill="var(--book-accent-emerald-soft)" stroke="var(--book-accent-emerald)" strokeWidth="1.35"
          />
          <text x="567" y="45" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--book-accent-emerald)">
            ③ 正常退出（无异常信息）
          </text>
          <text x="567" y="70" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            __exit__(None, None, None)
          </text>
          <text x="567" y="98" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-2)">
            关闭文件、连接或释放锁，一切如常继续
          </text>
        </g>

        {/* Fork 3b: Exception exit */}
        <path
          d="M 358 156 H 380 Q 390 156 390 166 V 190 Q 390 200 400 200 H 424"
          fill="none" stroke="var(--book-accent-crimson)" strokeWidth="1.6" markerEnd={`url(#${crimsonArrow})`}
        />
        <text x="394" y="220" textAnchor="middle" fontSize="11.5" fontWeight="500" fill="var(--book-accent-crimson)">
          中途抛异常
        </text>

        <g>
          <rect
            x="430" y="142" width="274" height="114" rx="10"
            fill="var(--book-accent-crimson-soft)" stroke="var(--book-accent-crimson)" strokeWidth="1.35"
          />
          <text x="567" y="167" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--book-accent-crimson)">
            ③ 异常退出（传入错误现场）
          </text>
          <text x="567" y="191" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--rp-c-text-1)" style={MONO_STYLE}>
            __exit__(exc_type, exc_val, tb)
          </text>
          <text x="567" y="218" textAnchor="middle" fontSize="12" fill="var(--rp-c-text-1)">
            同样先执行资源清理，再决定是否处理异常
          </text>
          <text x="567" y="238" textAnchor="middle" fontSize="11.5" fill="var(--rp-c-text-2)">
            默认返回 False / None，让异常继续向外传播
          </text>
        </g>
      </svg>

      <figcaption className="mt-2.5 text-center text-xs text-book-muted">
        图 13-2：离开 with 块时，Python 保证自动调用 __exit__() 清理资源；正常结束传三个 None，抛异常则传入异常三元组
      </figcaption>
    </figure>
  );
}
