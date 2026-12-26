import type { BadgeProps } from "@/components/ui";

export interface RoadmapSection {
  label: string;
  href: string;
}

export interface RoadmapChapter {
  number: string;
  title: string;
  href: string;
  sections: RoadmapSection[];
}

export interface RoadmapVolume {
  id: string;
  tag: string;
  title: string;
  arc: string;
  arcVariant: NonNullable<BadgeProps["variant"]>;
  summary: string;
  chapters: RoadmapChapter[];
}

function chapter(
  number: string,
  title: string,
  dir: string,
  items: [string, string][],
): RoadmapChapter {
  const sections = items.map(([label, slug]) => ({ label, href: `/${dir}/${slug}` }));
  return { number, title, href: sections[0].href, sections };
}

export const ROADMAP_VOLUMES: RoadmapVolume[] = [
  {
    id: "vol-1",
    tag: "第一卷",
    title: "初见编程",
    arc: "零基础起步",
    arcVariant: "emerald",
    summary: "拆细程序运行、报错追踪、名字绑定与基础文本，稳步走过编程第一公里。",
    chapters: [
      chapter("第 1 章", "第一行代码与程序是如何运行的", "chapter-01", [
        ["1.1 什么是程序", "what-is-a-program"],
        ["1.2 准备 Python 3.15", "setup-python"],
        ["1.3 看懂程序的样子", "program-shape"],
        ["1.4 别怕红色报错", "reading-errors"],
      ]),
      chapter("第 2 章", "名字、对象与类型契约", "chapter-02", [
        ["2.1 给数据起名字", "names-and-objects"],
        ["2.2 为什么需要类型标注", "why-type-hints"],
        ["2.3 相等、身份与可变性", "equality-identity-mutability"],
        ["2.4 空值 None 与真值判断", "none-and-truthiness"],
      ]),
      chapter("第 3 章", "基础数据：数字与文本", "chapter-03", [
        ["3.1 整数、浮点数与布尔值", "numbers-and-booleans"],
        ["3.2 字符串与文本处理", "strings-and-text"],
        ["3.3 切片的艺术", "slicing"],
        ["3.4 格式化文本", "formatting-text"],
      ]),
    ],
  },
  {
    id: "vol-2",
    tag: "第二卷",
    title: "组织数据与控制节奏",
    arc: "逻辑表达",
    arcVariant: "brand",
    summary: "用分支、循环、模式匹配与内建容器表达真实逻辑，自然融入 frozendict 与推导式。",
    chapters: [
      chapter("第 4 章", "条件分支与循环", "chapter-04", [
        ["4.1 做出选择", "making-choices"],
        ["4.2 重复做事", "for-loops"],
        ["4.3 while 循环与流程跳转", "while-and-control"],
        ["4.4 模式匹配", "pattern-matching"],
      ]),
      chapter("第 5 章", "容器与数据结构", "chapter-05", [
        ["5.1 列表 list", "lists"],
        ["5.2 元组 tuple 与解包魔法", "tuples-and-unpacking"],
        ["5.3 字典 dict 与 frozendict", "dicts-and-frozendict"],
        ["5.4 集合 set", "sets"],
        ["5.5 推导式与生成器表达式", "comprehensions"],
        ["5.6 常见遍历技巧", "iteration-idioms"],
      ]),
    ],
  },
  {
    id: "vol-3",
    tag: "第三卷",
    title: "封装、模块化与边界防御",
    arc: "工程边界",
    arcVariant: "amber",
    summary: "从单文件迈向清晰边界：函数签名、包组织、lazy import、异常处理与 Path 读写。",
    chapters: [
      chapter("第 6 章", "函数与作用域", "chapter-06", [
        ["6.1 定义函数与类型签名", "defining-functions"],
        ["6.2 参数的边界", "parameter-boundaries"],
        ["6.3 默认值陷阱与 sentinel", "defaults-and-sentinel"],
        ["6.4 作用域、命名空间与闭包", "scope-and-closures"],
        ["6.5 函数作为一等对象", "first-class-functions"],
      ]),
      chapter("第 7 章", "模块、包与项目结构", "chapter-07", [
        ["7.1 拆分代码", "splitting-modules"],
        ["7.2 组织成包", "organizing-packages"],
        ["7.3 显式惰性导入 lazy import", "lazy-imports"],
      ]),
      chapter("第 8 章", "错误、异常与防御性思维", "chapter-08", [
        ["8.1 理解异常", "understanding-exceptions"],
        ["8.2 捕获与清理", "try-except-finally"],
        ["8.3 主动抛出与异常链", "raising-and-chaining"],
        ["8.4 EAFP 风格与异常组", "eafp-and-exception-groups"],
      ]),
      chapter("第 9 章", "文件读写与常见数据格式", "chapter-09", [
        ["9.1 现代路径处理", "modern-paths"],
        ["9.2 文本与二进制文件读写", "reading-writing-files"],
        ["9.3 结构化数据读写", "structured-data"],
      ]),
    ],
  },
  {
    id: "vol-4",
    tag: "第四卷",
    title: "抽象、类型与协议之美",
    arc: "中级核心",
    arcVariant: "brand",
    summary: "直击中级 Python 核心：dataclass、原生泛型与 Protocol、惰性迭代与装饰器协议。",
    chapters: [
      chapter("第 10 章", "面向对象的现代写法", "chapter-10", [
        ["10.1 类、实例与方法", "classes-and-instances"],
        ["10.2 用 dataclass 建模数据", "dataclasses"],
        ["10.3 特殊方法与方法装饰器", "special-methods-and-decorators"],
        ["10.4 组合优于继承", "composition-over-inheritance"],
      ]),
      chapter("第 11 章", "现代类型系统进阶", "chapter-11", [
        ["11.1 联合类型与类型收窄", "unions-and-narrowing"],
        ["11.2 泛型与类型别名", "generics-and-type-aliases"],
        ["11.3 结构子类型与 Protocol", "protocols"],
        ["11.4 精准约束", "precise-constraints"],
      ]),
      chapter("第 12 章", "迭代、生成与惰性求值", "chapter-12", [
        ["12.1 可迭代对象与迭代器协议", "iterables-and-iterators"],
        ["12.2 生成器函数与 yield", "generators-and-yield"],
        ["12.3 惰性管道与 itertools", "lazy-pipelines-and-itertools"],
      ]),
      chapter("第 13 章", "包装机制：装饰器与上下文管理器", "chapter-13", [
        ["13.1 装饰器的本质", "decorators"],
        ["13.2 带参数装饰器与常见场景", "parameterized-decorators"],
        ["13.3 上下文管理器与 with 协议", "context-managers"],
        ["13.4 用 contextlib 编写", "contextlib"],
      ]),
    ],
  },
  {
    id: "vol-5",
    tag: "第五卷",
    title: "标准库精华与并发模型",
    arc: "视野拓展",
    arcVariant: "amber",
    summary: "梳理高频标准库工具，理清线程、自由线程演进与 asyncio.TaskGroup 结构化并发。",
    chapters: [
      chapter("第 14 章", "标准库精华导览", "chapter-14", [
        ["14.1 日期、时间与时区安全", "datetime-and-zoneinfo"],
        ["14.2 实用工具箱", "utility-toolbox"],
        ["14.3 正则直觉与日志系统", "regex-and-logging"],
        ["14.4 与运行环境交互", "runtime-environment"],
      ]),
      chapter("第 15 章", "并发与异步", "chapter-15", [
        ["15.1 并发 vs 并行", "concurrency-vs-parallelism"],
        ["15.2 线程、进程与自由线程", "threads-processes-free-threading"],
        ["15.3 异步编程核心", "async-and-event-loop"],
        ["15.4 异步任务编排", "taskgroup-and-timeouts"],
      ]),
    ],
  },
  {
    id: "appendix",
    tag: "附录",
    title: "现代 Python 工程工具箱",
    arc: "工程工具箱",
    arcVariant: "secondary",
    summary: "以 uv、ruff、ty 与 pytest 取代零散旧工具，覆盖现代项目的环境管理、检查与测试流程。",
    chapters: [
      { number: "A.1", title: "环境与依赖管理：uv 与 pyproject.toml", href: "/appendix/uv-and-pyproject", sections: [] },
      { number: "A.2", title: "代码质量与类型检查：ruff 与 ty", href: "/appendix/ruff-and-ty", sections: [] },
      { number: "A.3", title: "验证代码是否靠谱：pytest 核心思维", href: "/appendix/pytest-testing", sections: [] },
      { number: "A.4", title: "接下来去哪：官方资料与延伸路标", href: "/appendix/whats-next", sections: [] },
    ],
  },
];
