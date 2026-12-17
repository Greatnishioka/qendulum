import { useEffect, useState, type ReactNode } from "react";

import MessageBox from "@/components/parts/messageBox";
import TextInputBox from "@/components/parts/textInputBox";
import ValuableBookCard from "@/components/ui/vb/valuableBookCard";
import { duration, easing } from "@/design/motion";
import {
    durationTokens,
    easingTokens,
    primitiveColors,
    radiusTokens,
    semanticColors,
    shadowTokens,
    spacingTokens,
    zIndexTokens,
    type TokenSection,
} from "@/design/tokens";
import type { ArxivEntry } from "@/types/arxivArticlestype";
import type { InputTextBoxProps, InputTextButtonProps } from "@/types/parts";

/**
 * デザインシステムのカタログ。
 *
 * トークンの実値はここに書かず、app.css に定義されたものを実行時に解決して出す。
 * つまりこのページの表示が正なら app.css も正、という関係にしてある。
 * 展示するコンポーネントは本番と同じものを import している (再実装しない)。
 */

// 実値を引くために、目録上の全トークンを平らにしておく
const ALL_TOKENS: readonly string[] = [
    ...primitiveColors.flatMap((section) => section.tokens),
    ...semanticColors.flatMap((section) => section.tokens),
    ...radiusTokens,
    ...shadowTokens,
    ...spacingTokens,
    ...easingTokens,
    ...durationTokens,
    ...zIndexTokens,
];

function useResolvedTokens(): Record<string, string> {
    const [resolved, setResolved] = useState<Record<string, string>>({});

    useEffect(() => {
        const rootStyle = getComputedStyle(document.documentElement);

        setResolved(
            Object.fromEntries(
                ALL_TOKENS.map((token) => [token, rootStyle.getPropertyValue(token).trim()]),
            ),
        );
    }, []);

    return resolved;
}

// ============ カタログ自身のパーツ ============

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
    return (
        <section className="border-b border-border py-12">
            <h2 className="text-2xl font-bold text-content">{title}</h2>
            {note ? <p className="mt-2 max-w-2xl text-sm text-content-subtle">{note}</p> : null}
            <div className="mt-8">{children}</div>
        </section>
    );
}

function SubSection({
    title,
    note,
    children,
}: {
    title: string;
    note: string;
    children: ReactNode;
}) {
    return (
        <div className="mb-10 last:mb-0">
            <h3 className="text-sm font-bold tracking-wide text-content-brand uppercase">
                {title}
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-content-secondary">{note}</p>
            <div className="mt-4">{children}</div>
        </div>
    );
}

function Swatch({ token, value }: { token: string; value: string }) {
    return (
        <div className="flex items-center gap-3 rounded-card border border-border-subtle bg-surface-raised p-3">
            <span
                className="h-11 w-11 shrink-0 rounded-md border border-border"
                style={{ background: `var(${token})` }}
            />
            <div className="min-w-0">
                <code className="block truncate text-xs font-semibold text-content">{token}</code>
                <code className="block truncate text-xs text-content-muted">{value || "—"}</code>
            </div>
        </div>
    );
}

function ColorSections({
    sections,
    resolved,
}: {
    sections: readonly TokenSection[];
    resolved: Record<string, string>;
}) {
    return (
        <>
            {sections.map((section) => (
                <SubSection key={section.title} title={section.title} note={section.note}>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {section.tokens.map((token) => (
                            <Swatch key={token} token={token} value={resolved[token] ?? ""} />
                        ))}
                    </div>
                </SubSection>
            ))}
        </>
    );
}

function TokenTable({
    tokens,
    resolved,
}: {
    tokens: readonly string[];
    resolved: Record<string, string>;
}) {
    return (
        <dl className="divide-y divide-border-subtle rounded-card border border-border-subtle bg-surface-raised">
            {tokens.map((token) => (
                <div key={token} className="flex items-baseline justify-between gap-4 px-4 py-3">
                    <dt>
                        <code className="text-xs font-semibold text-content">{token}</code>
                    </dt>
                    <dd>
                        <code className="text-xs text-content-muted">{resolved[token] || "—"}</code>
                    </dd>
                </div>
            ))}
        </dl>
    );
}

// ============ 展示用のダミーデータ ============

const sampleEntry: ArxivEntry = {
    id: "http://arxiv.org/abs/0000.00000v1",
    title: "デザインシステム上のカード表示を確認するためのサンプル論文",
    summary:
        "これは ValuableBookCard の見た目を確認するためのダミーデータです。要約文の行数、" +
        "truncate の効き方、本文色と補助色のコントラストがこの文で確認できます。" +
        "実際の arXiv のレスポンスはもっと長い英文が入るため、折り返しの挙動もあわせて見ておくとよい。",
    published: "2026-01-01T00:00:00Z",
    updated: "2026-01-01T00:00:00Z",
    authors: [{ name: "Sample Author" }, { name: "Another Author" }],
    links: [{ href: "#", title: "pdf", rel: "related", type: "application/pdf" }],
    categories: [{ term: "cs.HC" }],
};

export default function DesignSystem() {
    const resolved = useResolvedTokens();

    // MessageBox は 5 秒で消えるので、確認用に貼り直せるようにしておく
    const [messageKey, setMessageKey] = useState<number>(0);
    const [demoQuery, setDemoQuery] = useState<string>("");
    const [demoEmail, setDemoEmail] = useState<string>("");

    const searchInputs: InputTextBoxProps[] = [
        {
            value: demoQuery,
            placeholder: "searching ....",
            type: "text",
            required: true,
            onChange: setDemoQuery,
        },
    ];

    const searchButtons: InputTextButtonProps[] = [
        {
            label: "Search",
            sabLabel: "検索",
            onClick: () => undefined,
            isSubmit: false,
            hoverMessage: "Enter",
            icon: "search",
        },
        {
            label: "Fuzzy search",
            sabLabel: "あいまい検索",
            onClick: () => undefined,
            isSubmit: false,
            hoverMessage: "Ctrl + Enter",
            icon: "",
        },
        {
            label: null,
            sabLabel: null,
            onClick: () => setDemoQuery(""),
            isSubmit: false,
            hoverMessage: "Ctrl + Backspace",
            icon: "clear",
        },
    ];

    const disabledButtons: InputTextButtonProps[] = searchButtons.map((button) => ({
        ...button,
        disabled: true,
    }));

    const loginInputs: InputTextBoxProps[] = [
        {
            value: demoEmail,
            placeholder: "user@example.com",
            type: "email",
            required: true,
            onChange: setDemoEmail,
        },
    ];

    const loginButtons: InputTextButtonProps[] = [
        {
            label: "新規登録",
            sabLabel: null,
            onClick: () => undefined,
            isSubmit: false,
            hoverMessage: "Register",
            color: "var(--color-action-register)",
            icon: "",
        },
    ];

    return (
        <div className="min-h-screen bg-surface-page">
            <header className="border-b border-border border-stripes">
                <div className="mx-auto max-w-5xl px-8 py-10">
                    <div className="rounded-panel border border-border bg-surface-raised px-8 py-10">
                        <p className="text-xs font-bold tracking-widest text-content-brand uppercase">
                            qendulum
                        </p>
                        <h1 className="mt-2 text-4xl font-bold text-content">Design System</h1>
                        <p className="mt-4 max-w-2xl text-sm leading-6 text-content-subtle">
                            トークンの実体は
                            <code className="mx-1 text-content">resources/css/app.css</code>、
                            目録は
                            <code className="mx-1 text-content">resources/js/design/tokens.ts</code>
                            にある。
                            このページは実行時にトークンを解決して表示しているので、値がずれた場合は
                            app.css 側が原因。
                        </p>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-8 pb-24">
                <Section
                    title="Semantic colors"
                    note="コンポーネントから参照してよいのはこの層。用途名なので、実体の色が変わってもコンポーネントは書き換えずに済む。"
                >
                    <ColorSections sections={semanticColors} resolved={resolved} />
                </Section>

                <Section
                    title="Primitive colors"
                    note="色の実体。用途を持たないので、コンポーネントから直接参照しないこと。Semantic 層の裏付けとして載せている。"
                >
                    <ColorSections sections={primitiveColors} resolved={resolved} />
                </Section>

                <Section title="Typography" note="日本語は OS 既定にフォールバックする。">
                    <div className="space-y-4 rounded-card border border-border-subtle bg-surface-raised p-6">
                        <p className="text-2xl font-bold text-content">
                            2xl / bold — 見出し Heading
                        </p>
                        <p className="text-lg font-bold text-content-brand">
                            lg / bold / brand — カード見出し Card title
                        </p>
                        <p className="text-sm leading-6 text-content">
                            sm / leading-6 — 本文。ValuableBookCard の要約に使っている大きさ。
                        </p>
                        <p className="text-sm text-content-subtle">
                            sm / subtle — 補助文。著者名など。
                        </p>
                        <p className="text-xs font-semibold text-content-muted">
                            xs / muted — メタ情報。件数やラベル。
                        </p>
                    </div>
                </Section>

                <Section title="Radius / Shadow / Spacing">
                    <div className="mb-8 flex flex-wrap items-end gap-6">
                        <div className="text-center">
                            <div className="h-24 w-32 rounded-card border border-border bg-surface-raised" />
                            <code className="mt-2 block text-xs text-content-muted">
                                rounded-card
                            </code>
                        </div>
                        <div className="text-center">
                            <div className="h-24 w-32 rounded-panel border border-border bg-surface-raised" />
                            <code className="mt-2 block text-xs text-content-muted">
                                rounded-panel
                            </code>
                        </div>
                        <div className="text-center">
                            <div className="h-24 w-32 rounded-panel border border-border bg-surface-raised shadow-qendulum" />
                            <code className="mt-2 block text-xs text-content-muted">
                                shadow-qendulum
                            </code>
                        </div>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                        <TokenTable tokens={radiusTokens} resolved={resolved} />
                        <TokenTable tokens={shadowTokens} resolved={resolved} />
                        <TokenTable tokens={spacingTokens} resolved={resolved} />
                    </div>
                </Section>

                <Section
                    title="Motion"
                    note="CSS の --ease-* と TS の easing は同じ曲線。motion/react を使う箇所は @/design/motion から引くこと。"
                >
                    <div className="mb-8 grid gap-4 md:grid-cols-2">
                        <TokenTable tokens={easingTokens} resolved={resolved} />
                        <TokenTable tokens={durationTokens} resolved={resolved} />
                    </div>
                    <SubSection
                        title="TS 側の対応表"
                        note="motion/react の transition.ease に渡す値。CSS 変数と一対一で対応する。"
                    >
                        <dl className="divide-y divide-border-subtle rounded-card border border-border-subtle bg-surface-raised">
                            {(
                                [
                                    ["easing.outExpo", "--ease-out-expo", easing.outExpo],
                                    ["easing.outQuint", "--ease-out-quint", easing.outQuint],
                                    ["easing.inQuad", "--ease-in-quad", easing.inQuad],
                                    ["easing.inOut", "--ease-in-out", easing.inOut],
                                ] as const
                            ).map(([tsName, cssName, value]) => (
                                <div
                                    key={tsName}
                                    className="flex items-baseline justify-between gap-4 px-4 py-3"
                                >
                                    <dt>
                                        <code className="text-xs font-semibold text-content">
                                            {tsName}
                                        </code>
                                    </dt>
                                    <dd className="text-right">
                                        <code className="block text-xs text-content-muted">
                                            {cssName}
                                        </code>
                                        <code className="block text-xs text-content-muted">
                                            [{value.join(", ")}]
                                        </code>
                                    </dd>
                                </div>
                            ))}
                        </dl>
                        <p className="mt-3 text-xs text-content-muted">
                            duration (秒): fast {duration.fast} / normal {duration.normal} / slow{" "}
                            {duration.slow} / instant {duration.instant}
                        </p>
                    </SubSection>
                </Section>

                <Section
                    title="z-index"
                    note="数値の直書きをやめるための層。z-(--z-tooltip) の形で参照する。"
                >
                    <TokenTable tokens={zIndexTokens} resolved={resolved} />
                </Section>

                <Section
                    title="Patterns"
                    note="複数コンポーネントで共有している装飾。app.css にクラスとして定義してある。"
                >
                    <SubSection
                        title="border-stripes"
                        note="45 度のストライプ罫。--stripe-line と --stripe-ground で線色と地色が決まる。"
                    >
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {/* クラス名は静的に書く。組み立てるとビルド時に検出されない */}
                            {(
                                [
                                    "border-stripes",
                                    "border-stripes-error",
                                    "border-stripes-success",
                                    "border-stripes-info",
                                ] as const
                            ).map((stripeClass) => (
                                <div key={stripeClass} className="text-center">
                                    <div
                                        className={`h-20 rounded-card border border-border ${stripeClass}`}
                                    />
                                    <code className="mt-2 block text-xs text-content-muted">
                                        {stripeClass}
                                    </code>
                                </div>
                            ))}
                        </div>
                    </SubSection>

                    <SubSection
                        title="sidebar-item"
                        note="ul.group の中の li に付ける。ホバー中の項目だけ放射グラデーションが出る。"
                    >
                        <ul className="group max-w-xs overflow-hidden rounded-card border border-border">
                            {["トップ", "フォーラム", "お気に入り"].map((label) => (
                                <li
                                    key={label}
                                    className="sidebar-item border-b border-border last:border-b-0"
                                >
                                    <a href="#patterns">
                                        <div className="relative py-4">
                                            <div className="flex pl-6 text-content">{label}</div>
                                            <span className="absolute -right-1 -bottom-1 block aspect-square h-2 border border-border" />
                                        </div>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </SubSection>
                </Section>

                <Section
                    title="Components"
                    note="本番と同じコンポーネントを import している。ここでの見え方がそのまま実装の見え方。"
                >
                    <SubSection
                        title="MessageBox"
                        note="5 秒で自動的に消える。消えたら「貼り直す」で再表示できる。"
                    >
                        <button
                            type="button"
                            onClick={() => setMessageKey((key) => key + 1)}
                            className="mb-6 rounded-full bg-surface-brand px-5 py-2 text-sm font-semibold text-content-inverse transition-colors hover:bg-surface-brand-hover"
                        >
                            貼り直す
                        </button>
                        <div className="flex flex-wrap items-start gap-8">
                            <MessageBox
                                key={`error-${messageKey}`}
                                messageType="error"
                                message="メールアドレスまたはパスワードが違います"
                            />
                            <MessageBox
                                key={`success-${messageKey}`}
                                messageType="success"
                                message="お気に入りに追加しました"
                            />
                            <MessageBox
                                key={`info-${messageKey}`}
                                messageType="info"
                                message="検索結果は 24 時間キャッシュされます"
                            />
                        </div>
                    </SubSection>

                    <SubSection
                        title="TextInputBox"
                        note="入力欄とボタン列の複合体。ボタンの色は左から action-primary / secondary / destructive の順で自動的に決まる。"
                    >
                        <div className="space-y-6">
                            <div>
                                <p className="mb-2 text-xs font-semibold text-content-muted">
                                    ボタン 3 本 (ヘッダーの検索)
                                </p>
                                <TextInputBox inputList={searchInputs} buttonList={searchButtons} />
                            </div>
                            <div>
                                <p className="mb-2 text-xs font-semibold text-content-muted">
                                    disabled
                                </p>
                                <TextInputBox
                                    inputList={searchInputs}
                                    buttonList={disabledButtons}
                                />
                            </div>
                            <div>
                                <p className="mb-2 text-xs font-semibold text-content-muted">
                                    color を明示した場合 (action-register)
                                </p>
                                <TextInputBox inputList={loginInputs} buttonList={loginButtons} />
                            </div>
                        </div>
                    </SubSection>

                    <SubSection
                        title="ValuableBookCard"
                        note="論文 1 件のカード。要約は 720 文字、著者は 240 文字で truncate される。お気に入りアイコンは本物なので、押すと /favorites に POST が飛ぶ。"
                    >
                        <div className="max-w-3xl">
                            <ValuableBookCard entry={sampleEntry} />
                        </div>
                    </SubSection>
                </Section>
            </main>
        </div>
    );
}
