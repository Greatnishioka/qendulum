/**
 * モーショントークン。
 *
 * CSS 側の対応物は resources/css/app.css の「Semantic : Motion」。
 * 同じ曲線が両方に存在するので、片方だけ変えないこと。
 *
 * duration は演出ごとに意図を持つため、ここでは代表値のみ提供する。
 * コンポーネント固有の間合いは各コンポーネント側に置いてよい。
 */

/** motion/react の transition.ease に渡す三次ベジェ。CSS の --ease-* と同値。 */
export const easing = {
    /** 勢いよく出て静かに止まる。出現アニメーションの既定。 --ease-out-expo */
    outExpo: [0.16, 1, 0.3, 1],
    /** outExpo より穏やか。スライド切り替えなど移動距離が短い演出向け。 --ease-out-quint */
    outQuint: [0.22, 1, 0.36, 1],
    /** 静かに始まり加速して消える。退出アニメーション向け。 --ease-in-quad */
    inQuad: [0.4, 0, 1, 1],
    /** 出入りとも滑らか。位置や大きさの変化向け。 --ease-in-out */
    inOut: [0.4, 0, 0.2, 1],
} as const;

/** 秒単位。CSS の --duration-* と同値 (CSS 側は ms)。 */
export const duration = {
    instant: 0.12,
    fast: 0.16,
    normal: 0.22,
    slow: 0.44,
} as const;
