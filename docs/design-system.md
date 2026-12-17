# デザインシステム

## どこに何があるか

| 対象 | 場所 |
| --- | --- |
| トークンの実体 (値) | `resources/css/app.css` |
| トークンの目録 (一覧) | `resources/js/design/tokens.ts` |
| モーション (TS 側) | `resources/js/design/motion.ts` |
| カタログ | `/design` (ローカルのみ / `resources/js/pages/DesignSystem.tsx`) |

値を知りたいときは `/design` を開く。カタログは実行時に CSS 変数を解決して表示しているので、
そこに出ている値が実際に適用されている値そのもの。

## トークンの 2 層

**Primitive** は色や寸法の実体で、用途を持たない。`--color-brand-500`、`--color-neutral-200` など。
**コンポーネントから直接参照しない。**

**Semantic** は用途名で、Primitive を指す。`--color-surface-page`、`--color-content-muted` など。
**コンポーネントが参照してよいのはこちらだけ。**

分けている理由は、色の実体を差し替えてもコンポーネントを書き換えずに済むようにするため。
たとえばカードの地を白から薄いグレーに変えたいとき、直すのは `--color-surface-raised` の 1 行で、
`bg-surface-raised` と書いてある箇所には触らない。

## 書き方

`@theme` に入れたトークンは Tailwind のユーティリティを生成する。任意値記法は使わない。

```tsx
// ✗ 実体を直接書いている
<div className="bg-[#f6f6f6] border-[#e3e3e3]" />

// ✗ 任意値記法。トークンは指しているが、ユーティリティが生成されないので補完も効かない
<div className="bg-(--color-light) border-(--color-dark)" />

// ○
<div className="bg-surface-page border border-border" />
```

インライン style や SVG 属性から参照するときは `var()` を使う。

```tsx
<path fill="var(--color-content-muted)" />
<button style={{ backgroundColor: "var(--color-action-primary)" }} />
```

`@theme` は `static` にしてあるので、ユーティリティとして使われていないトークンも
`:root` に出力される。上のような参照の仕方をしてもトークンが消えることはない。

## トークンを足すとき

1. `resources/css/app.css` に定義する。用途名なら Semantic 側、実体なら Primitive 側。
2. `resources/js/design/tokens.ts` の目録に名前を追記する。
3. `/design` を開いて出ていることを確認する。

Primitive を足さずに済むなら足さない。既存の実体を指す Semantic を追加するだけで足りることが多い。

## モーション

同じ曲線が CSS (`--ease-*`) と TS (`design/motion.ts` の `easing`) の両方にある。
**片方だけ変えないこと。** 対応表は `/design` の Motion セクションにある。

`motion/react` を使う箇所では配列を直接書かず `easing` から引く。

```tsx
import { easing } from "@/design/motion";

<motion.div transition={{ duration: 0.44, ease: easing.outExpo }} />
```

duration は演出ごとに意図があるので統一していない。`duration` トークンは代表値の提供にとどめ、
コンポーネント固有の間合いはコンポーネント側に置いてよい。

## クラス名を組み立てない

Tailwind はソースを文字列として走査するため、組み立てたクラス名は検出されない。

```tsx
// ✗ ビルド後に消える
<div className={`bg-${type}-light`} />

// ○ 完全なクラス名をマップに持つ
const theme = { error: { bg: "bg-error-light" } } as const;
<div className={theme[type].bg} />
```

`MessageBox` の `backgroundColorMap` がこの形になっている。

## 後方互換エイリアス

`--color-light` / `--color-dark` / `--color-turquoise` / `--color-dark-bg` は旧トークン名で、
Semantic 層への別名として `app.css` の末尾に残してある。新規コードでは使わない。
参照箇所がなくなったら削除してよい。

## z-index

`z-*` はスケールを持たないため CSS 変数として定義してある。数値を直接書かない。

```tsx
<div className="z-(--z-tooltip)" />
```
