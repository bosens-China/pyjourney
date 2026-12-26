export type ParamKind =
  | "pos-only"
  | "standard"
  | "kw-only"
  | "var-pos"
  | "var-kw";

export interface ParamSlot {
  name: string;
  kind: ParamKind;
  defaultValue?: string;
}

export interface BoundResult {
  paramName: string;
  valueCode: string;
  source: "arg" | "default" | "collected";
}

export interface CallPattern {
  id: string;
  label: string;
  callCode: string;
  isValid: boolean;
  errorType?: string;
  errorMessage?: string;
  offendingParam?: string;
  bindings: readonly BoundResult[];
  explanation: string;
}

export interface SignatureScenario {
  id: string;
  tabLabel: string;
  signatureCode: string;
  params: readonly ParamSlot[];
  calls: readonly CallPattern[];
}

export const KIND_META: Record<
  ParamKind,
  { label: string; badgeVariant: "brand" | "secondary" | "emerald" | "amber" }
> = {
  "pos-only": { label: "仅限位置 (/)", badgeVariant: "brand" },
  standard: { label: "位置或关键字", badgeVariant: "secondary" },
  "kw-only": { label: "仅限关键字 (*)", badgeVariant: "emerald" },
  "var-pos": { label: "*args 元组", badgeVariant: "amber" },
  "var-kw": { label: "**kwargs 字典", badgeVariant: "amber" },
};

export const SCENARIOS: readonly SignatureScenario[] = [
  {
    id: "slash-star",
    tabLabel: "/ 与 * 划定参数边界",
    signatureCode:
      "def book_ticket(user_id: int, /, seat: str, count: int = 1, *, vip: bool = False) -> None:",
    params: [
      { name: "user_id", kind: "pos-only" },
      { name: "seat", kind: "standard" },
      { name: "count", kind: "standard", defaultValue: "1" },
      { name: "vip", kind: "kw-only", defaultValue: "False" },
    ],
    calls: [
      {
        id: "valid-full",
        label: "混合传参（全指定）",
        callCode: 'book_ticket(101, "12A", 2, vip=True)',
        isValid: true,
        bindings: [
          { paramName: "user_id", valueCode: "101", source: "arg" },
          { paramName: "seat", valueCode: '"12A"', source: "arg" },
          { paramName: "count", valueCode: "2", source: "arg" },
          { paramName: "vip", valueCode: "True", source: "arg" },
        ],
        explanation:
          '101 按位置绑定给 / 左侧的 user_id；"12A" 和 2 依次绑定标准参数；vip 位于 * 右侧，必须写成 vip=True。',
      },
      {
        id: "valid-kw",
        label: "标准参数改用关键字",
        callCode: 'book_ticket(101, seat="12A")',
        isValid: true,
        bindings: [
          { paramName: "user_id", valueCode: "101", source: "arg" },
          { paramName: "seat", valueCode: '"12A"', source: "arg" },
          { paramName: "count", valueCode: "1", source: "default" },
          { paramName: "vip", valueCode: "False", source: "default" },
        ],
        explanation:
          "seat 在 / 和 * 之间，既能位置传参也能关键字传参；省略的 count 与 vip 自动使用默认值。",
      },
      {
        id: "err-pos-only",
        label: "误把仅限位置写成关键字",
        callCode: 'book_ticket(user_id=101, seat="12A")',
        isValid: false,
        errorType: "TypeError",
        errorMessage:
          "TypeError: book_ticket() got some positional-only arguments passed as keyword arguments: 'user_id'",
        offendingParam: "user_id",
        bindings: [],
        explanation:
          "user_id 站在 / 左侧，禁止使用 user_id=101 这种关键字形式传入。这样以后作者修改内部形参名时，调用方代码也不会受影响。",
      },
      {
        id: "err-kw-only",
        label: "误把仅限关键字按位置传入",
        callCode: 'book_ticket(101, "12A", 2, True)',
        isValid: false,
        errorType: "TypeError",
        errorMessage:
          "TypeError: book_ticket() takes from 2 to 3 positional arguments but 4 were given",
        offendingParam: "vip",
        bindings: [],
        explanation:
          "第 4 个位置实参 True 越过了 * 边界。* 右侧的 vip 拒绝按位置接收，调用时必须明确写出 vip=True，避免 True 的含义在阅读时变成谜语。",
      },
    ],
  },
  {
    id: "variadic",
    tabLabel: "*args 与 **kwargs 收集",
    signatureCode:
      'def emit_log(level: str, /, *messages: str, tag: str = "app", **meta: object) -> None:',
    params: [
      { name: "level", kind: "pos-only" },
      { name: "*messages", kind: "var-pos" },
      { name: "tag", kind: "kw-only", defaultValue: '"app"' },
      { name: "**meta", kind: "var-kw" },
    ],
    calls: [
      {
        id: "var-full",
        label: "收集多条消息与元数据",
        callCode:
          'emit_log("INFO", "启动成功", "端口 8000", tag="api", port=8000, tls=True)',
        isValid: true,
        bindings: [
          { paramName: "level", valueCode: '"INFO"', source: "arg" },
          {
            paramName: "*messages",
            valueCode: '("启动成功", "端口 8000")',
            source: "collected",
          },
          { paramName: "tag", valueCode: '"api"', source: "arg" },
          {
            paramName: "**meta",
            valueCode: '{"port": 8000, "tls": True}',
            source: "collected",
          },
        ],
        explanation:
          "第 1 个位置参数绑给 level；多余的位置参数被 *messages 收进 tuple；tag 紧跟在 *messages 之后自动成为仅限关键字参数；其余未知关键字参数全部落入 **meta 字典。",
      },
      {
        id: "var-swallow",
        label: "第三个位置实参也会进 *messages",
        callCode: 'emit_log("WARN", "内存偏高", "auth")',
        isValid: true,
        bindings: [
          { paramName: "level", valueCode: '"WARN"', source: "arg" },
          {
            paramName: "*messages",
            valueCode: '("内存偏高", "auth")',
            source: "collected",
          },
          { paramName: "tag", valueCode: '"app"', source: "default" },
          { paramName: "**meta", valueCode: "{}", source: "collected" },
        ],
        explanation:
          '*messages 会吸纳所有剩余的位置参数，所以 "auth" 不会赋给 tag，而是成为 messages 元组的第二个元素；想改 tag 必须写 tag="auth"。',
      },
      {
        id: "var-err-level",
        label: "用关键字传 level（报错）",
        callCode: 'emit_log(level="ERROR")',
        isValid: false,
        errorType: "TypeError",
        errorMessage:
          "TypeError: emit_log() missing 1 required positional argument: 'level'",
        offendingParam: "level",
        bindings: [
          {
            paramName: "**meta",
            valueCode: '{"level": "ERROR"}',
            source: "collected",
          },
        ],
        explanation:
          "因为 level 在 / 左侧属于仅限位置参数，且签名末尾带有 **meta，所以关键字实参 level=\"ERROR\" 会被 **meta 当作普通键值对 {'level': 'ERROR'} 吸收，而不会赋给 level；这导致必需的仅限位置参数 level 缺少实参，最终抛出 missing 1 required positional argument: 'level'。（若签名没有 **meta，按关键字传入仅限位置参数才会直接报 got some positional-only arguments passed as keyword arguments。）",
      },
    ],
  },
];
