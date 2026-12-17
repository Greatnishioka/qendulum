/**
 * デザイントークンの目録。
 *
 * 値の実体は resources/css/app.css にあり、ここは「何があるか」の一覧。
 * カタログページ (/design) が実値を getComputedStyle で解決して表示する。
 * app.css にトークンを足したらここにも足すこと。
 */

export type TokenSection = {
    title: string;
    /** そのグループを「いつ使うか」。カタログに表示される。 */
    note: string;
    tokens: readonly string[];
};

/* ============================================================
 * Primitive : 色の実体。コンポーネントからは直接使わない。
 * ========================================================== */

export const primitiveColors: readonly TokenSection[] = [
    {
        title: "Brand",
        note: "ブランドのターコイズ。500 が基準色で、前後は hover / active / 淡背景用。",
        tokens: [
            "--color-brand-50",
            "--color-brand-100",
            "--color-brand-200",
            "--color-brand-300",
            "--color-brand-400",
            "--color-brand-500",
            "--color-brand-600",
            "--color-brand-700",
            "--color-brand-800",
            "--color-brand-900",
        ],
    },
    {
        title: "Neutral",
        note: "無彩色。面・罫線・補助文字の土台。",
        tokens: [
            "--color-neutral-0",
            "--color-neutral-50",
            "--color-neutral-100",
            "--color-neutral-200",
            "--color-neutral-300",
            "--color-neutral-400",
            "--color-neutral-500",
            "--color-neutral-600",
            "--color-neutral-700",
            "--color-neutral-800",
            "--color-neutral-900",
        ],
    },
    {
        title: "Cool neutral",
        note: "青みがかった無彩色。Neutral と混ぜると色味が濁るので系統を分けている。",
        tokens: ["--color-cool-300", "--color-cool-500", "--color-cool-600", "--color-cool-800"],
    },
    {
        title: "Accent",
        note: "ブランド以外の差し色。役割は Semantic 側 (action-*) で決まる。",
        tokens: ["--color-amber-brand", "--color-orange-brand", "--color-crimson-brand"],
    },
    {
        title: "Status",
        note: "状態色。濃い方が線と文字、light が地。",
        tokens: [
            "--color-error",
            "--color-error-light",
            "--color-success",
            "--color-success-light",
            "--color-info",
            "--color-info-light",
        ],
    },
];

/* ============================================================
 * Semantic : 用途名。コンポーネントはこちらだけを参照する。
 * ========================================================== */

export const semanticColors: readonly TokenSection[] = [
    {
        title: "Surface",
        note: "背景。page がページ地、raised がその上に乗るカード。",
        tokens: [
            "--color-surface-page",
            "--color-surface-raised",
            "--color-surface-muted",
            "--color-surface-inverse",
            "--color-surface-brand",
            "--color-surface-brand-hover",
        ],
    },
    {
        title: "Content",
        note: "文字とアイコン。下に行くほど弱い。",
        tokens: [
            "--color-content",
            "--color-content-subtle",
            "--color-content-secondary",
            "--color-content-muted",
            "--color-content-placeholder",
            "--color-content-disabled",
            "--color-content-inverse",
            "--color-content-brand",
        ],
    },
    {
        title: "Border",
        note: "罫線。border が既定で、区切りには divider、入力欄の外枠には strong。",
        tokens: [
            "--color-border",
            "--color-border-subtle",
            "--color-border-divider",
            "--color-border-strong",
        ],
    },
    {
        title: "Action",
        note: "操作色。TextInputBox のボタン列は左から primary / secondary / destructive の順で使う。",
        tokens: [
            "--color-action-primary",
            "--color-action-primary-disabled",
            "--color-action-secondary",
            "--color-action-secondary-disabled",
            "--color-action-destructive",
            "--color-action-destructive-disabled",
            "--color-action-register",
        ],
    },
];

/* ============================================================
 * 寸法・質感・時間
 * ========================================================== */

export const radiusTokens = ["--radius-card", "--radius-panel"] as const;

export const shadowTokens = ["--shadow-qendulum"] as const;

export const spacingTokens = ["--spacing-header"] as const;

export const easingTokens = [
    "--ease-out-expo",
    "--ease-out-quint",
    "--ease-in-quad",
    "--ease-in-out",
] as const;

export const durationTokens = ["--duration-fast", "--duration-normal", "--duration-slow"] as const;

export const zIndexTokens = [
    "--z-sticky",
    "--z-overlay",
    "--z-modal",
    "--z-popover",
    "--z-tooltip",
] as const;
