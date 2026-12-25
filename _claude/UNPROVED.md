<!-- 2026-11-11 作成。実変数の調和解析・群の上の調和解析・多様体上の解析・偏微分方程式（01-classical/01〜04）・常微分方程式 02・測度論の極座標の節で「証明しない」とした主張の台帳。区分 A（本文が依存）→ B（主題に直結・証明可能）→ C（専用の系列が要る）→ D（歴史・呼び名）。ユーザー合意（2026-11-06「そうしよう」）：A と B は順に証明を足す、C は系列案として相談する。 -->

# 「証明しない」主張の台帳（2026-11 時点、リポジトリは変更していない）

対象：04-analysis の 06-harmonic-analysis/03-real-variable・04-groups、09-global-analysis/01-integration-sobolev・02-elliptic-hodge、05-partial-differential-equations/01-classical、04-ordinary-differential-equations/02-stability-boundary、03-measure-theory/02-integration/08-change-of-variables（極座標の節）。

拾い方：`<script type="text/markdown">` の中を「証明しない／扱わない／省く・略す・省略／知られている／細部／詳細は／を認める」と `::: fact` で grep し、一文ずつ読んで分類した。「選択公理」の注記・導入文・すでに証明されている記述は除いた。

- **L** = markdown ブロック内の行番号（HTML ファイルの行はおよそ L+15）。
- 区分：**A1** 証明・例・問題の論理が依存／**A2** hypcheck で仮定の必要性の唯一の根拠になっている未証明の反例／**B** 主題に直結し既存の道具で数ページ／**C** 専用の系列が要る／**D** 歴史・呼び名・範囲の注記・確度を確かめるべき記述。
- ラベルは labels.json で `defined` を確かめたもの。「(未)」は未定義または未確認。

---

## 1. 全件の台帳

### 03-measure-theory/02-integration/08-change-of-variables.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| CV1 | L82 変数変換の hypcheck（単射） | 単射でない $C^1$ 写像では $\int N_\Phi(y)\,dy=\int|\det D\Phi|$（面積公式） | B | meas:change-of-variables、サードの定理(未)、2–3p | 正しい（$C^1$ の場合）。単射性が要る理由そのものは自明なので A ではない **済（2026-12-22、meas:cv-multiplicity-formula）** |
| CV2 | L214 極座標の補足 | 錐で定めた $\sigma$ はリーマン計量の表面積と一致 | B | meas:polar-decomposition、gl の riemannian measure、2p | 正しい **済（2026-12-22、gl:rm-sphere-measure への参照）** |
| CV3 | L214 同 | $S^{n-1}$ 上の回転不変な有限ボレル測度は $\sigma$ の定数倍だけ | B | meas:polar-radial、four:hm-haar-measure（等質空間版は未証明 → HM1 と同じ）、2p | 正しい **済（2026-12-22、four:hs-sphere-unique）** |

### 04-ordinary-differential-equations/02-stability-boundary/03-sturm-liouville.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| SL1 | L168 グリーン関数の補足 | 特異／非有界区間の問題では連続スペクトルが現れうる | C | ワイル–ティッチマーシュ理論 | 「現れうる」で正しい **済（2026-12-22、ode:half-line-no-eigenvalue, ode:half-line-approximate-eigen, ode:half-line-continuous-spe）** |
| SL2 | L283 固有値定理の hypcheck（$w>0$） | 符号を変える重みでは、固有値が実数とは限らず、上下両方に発散しうる | **A2** | 具体例（$-u''=\lambda wu$、$w=\pm1$ を半分ずつ）、1–2p | 正しい（非実固有値は例による）。**済（2026-11-13、ode:sl-indefinite-weight。ページは 02-stability-boundary/05-sturm-liouville に移っている）** |
| SL3 | L290 固有値の補足 | $\lambda_n\sim\bigl(n\pi/\int_a^b\sqrt{w/p}\bigr)^2$ | B | ode:sl-zero-spacing、プリューファー変換（ode:sec-sl-oscillation）、比較定理、3p | 正しい **済（2026-12-22、ode:sl-eigenvalue-asymptotics）** |
| SL4 | L319 問題の解 | $\sum\lambda_n^{-1}=\int G(x,x)\,dx$（マーサー） | B | ode:sl-expansion、ode:green-function、ディニの定理、2p | 正しい（全固有値が正の場合。この問題では成り立つ）。別解なので A ではない **済（2026-12-22、ode:sl-mercer, ode:sl-mercer-example）** |

### 04-ordinary-differential-equations/02-stability-boundary/04-eigenfunction-expansion.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| EE1 | L140 比較定理の補足 | 行列値の方程式の共役点の比較定理（ヤコビの条件） | C | 変分法の系列 | 正しい **済（2026-12-22、ode:matrix-jacobi-system, ode:matrix-jacobi-fundamental, ode:matrix-jacobi-condition, ode:）** |
| EE2 | L142 同 | ラウチの比較定理はこの定理の幾何版 | C | リーマン幾何の系列 | 正しい **済（2026-12-22、riem:rauch への参照）** |
| EE3 | L266 振動定理の補足 | ディリクレ・ラプラシアンの第 $n$ 固有関数の節領域は $n$ 個以下（クーラン） | B | fa:dirichlet-eigenfunctions、ミニマックス、一意接続（未）、3p | 正しい **済（2026-12-22、ode:courant-nodal-domain）** |

### 05-partial-differential-equations/01-classical/01-characteristics.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| CH1 | L207 輸送方程式の補足 | 係数がソボレフ空間程度ならディペルナ–リオンスの理論 | C | — | 正しい |
| CH2 | L295 準線形の補足 | コーシー–コワレフスカヤの定理 | C | 実解析関数・優級数の系列 | 正しい **済（2026-12-22、pde:ck-theorem, pde:ck-hypersurface）** |
| CH3 | L295 同 | $C^\infty$ 係数で局所解をもたない線形方程式（ルーイの例） | C | — | 正しい **一部（2026-12-22、pde:lewy-no-solution。解析的でない右辺の例のみ、ルーイの完全な定理は未証明）** |

### 05-partial-differential-equations/01-classical/02-burgers.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| BU1 | L84 衝撃波の補足 | 粘性バーガース方程式の $\varepsilon\to0$ の極限はエントロピー解 | C | コール–ホップ変換＋ラプラスの方法 | 正しい **済（2026-12-22、pde:burgers-vanishing-viscosity）** |
| BU2 | L86 同 | 圧縮性オイラー方程式も有限時間で壊れうる | C | — | 正しい |
| BU3 | L225–233 `::: fact` pde:entropy-uniqueness | 有界な初期値のバーガース方程式のエントロピー解の存在と一意性（ラックス／オレイニクの条件） | C | ラックス–オレイニクの公式（Evans 第3章）、8p 程度 | 正しい。問題 L317 は条件 .1 の定義だけを使い、定理には依存しない **一部（2026-12-22、pde:entropy-well-posed。オレイニク条件の弱解の一意性は未証明）** |
| BU4 | L237 弱解の補足 | 多次元のスカラー保存則のエントロピー解の一意性（クルジコフ） | C | — | 正しい **済（2026-12-22、pde:kruzhkov-contraction）** |
| BU5 | L270 完全非線形の補足 | 非特性条件のもとで特性帯から $C^2$ の局所解（Evans 第3章） | B | pde:quasilinear-local-existence と同じ逆関数定理、4p | 正しい **済（2026-12-22、pde:fully-nonlinear-admissible, pde:fully-nonlinear-local-existence）** |
| BU6 | L276 同 | 粘性解（クランドール–リオンス）、凸な $H(p)$ ではホップ–ラックスの公式 | C | — | 正しい **済（2026-12-22、pde:viscosity-comparison, pde:hopf-lax-viscosity）** |

### 05-partial-differential-equations/01-classical/03-harmonic-functions.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| HF1 | L195 平均値の性質の補足 | 局所的な平均値の性質をもつ連続関数は調和 | B | 球のポアソン積分（PDE 系列に未。cx:poisson-kernel は平面だけ）、pde:weak-maximum-principle、3p | 正しい **済（2026-12-22、pde:subharmonic-equivalent への参照）** |
| HF2 | L195 同 | ワイルの補題：$\int u\Delta\phi=0$ なら $u$ は a.e. で調和関数に等しい | B | 軟化子、pde:mean-value-property、2p | 正しい **済（2026-12-22、pde:dirichlet-eigen-weyl への参照）** |
| HF3 | L276 最大値原理の補足 | 境界で 0 の有界調和関数は半空間で 0（鏡像の原理とリウヴィル） | B | 鏡像の原理（未）、pde のリウヴィル、1–2p | 正しい **済（2026-12-22、pde:poisson-halfspace-dirichlet への参照）** |
| HF4 | L278 同 | ホップの最大値原理（境界での法線微分の符号） | B | pde:strong-maximum-principle、障壁関数、2p | 正しい **済（2026-12-22、pde:hopf-lemma）** |

### 05-partial-differential-equations/01-classical/04-harmonic-estimates.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| HE1 | L111 導関数の評価の補足 | 孤立特異点のまわりで有界な調和関数の特異点は除去可能 | B | 球のポアソン積分（未）＋最大値原理、2p | 正しい **済（2026-12-22、pde:gf-removable-singularity への参照）** |
| HE2 | L185 実解析性の補足 | 熱方程式の解は $t$ について実解析的とは限らない（ティホノフの例） | B | 冪級数の構成、2–3p | 正しい（GH4 と同じ例） **済（2026-12-22、pde:heat-tychonoff への参照）** |
| HE3 | L185 同 | 実解析的な係数の楕円型方程式の解は実解析的 | C | 楕円型の正則性理論 | 正しい **一部（2026-12-22、ポアソン方程式と定数係数の場合 pde:an-constant-elliptic-analytic。一般の場合は事実のまま）** |
| HE4 | L233 ハルナックの補足 | 球での明示的なハルナックの定数 $\frac{R^{n-2}(R\mp|x|)}{(R\pm|x|)^{n-1}}$ | B | 球のポアソン積分（予告の「基本解とグリーン関数」のページ）、1p | 正しい **済（2026-12-22、pde:prob-gf-sharp-harnack への参照）** |
| HE5 | L233 同 | 有界可測な係数でもハルナック（モーザー、クリロフ–サファノフ） | C | — | 正しい **一部（2026-12-22、発散形 pde:moser-harnack。非発散形のクリロフ–サファノフは未証明）** **済（2026-12-22 追記、非発散形も pde:ks-harnack, pde:ks-holder）** |
| HE6 | L274 収束の hypcheck | 調和多項式の列で、各点で収束するが極限が連続でないものがある（ルンゲ） | **A2** | ルンゲの定理（cx:runge 未定義）、3p | 正しい。代わりの簡単な例があれば A2 を外せる。**済（2026-11-13、pde:harmonic-pointwise-limit。ルンゲの代わりに整関数 E を具体的に構成）** |
| HE7 | L280 収束の補足 | 一様に有界な調和関数の族は広義一様収束する部分列をもつ（「細部は略す」） | B | pde:derivative-estimates、top:ascoli-classical、0.5p | 正しい **済（2026-12-22、pde:harmonic-montel）** |

### 06-harmonic-analysis/03-real-variable/01-interpolation.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| IP1 | L66 マルチンキェヴィチの補足 | 制限弱型でも結論は同じ（スタイン–ワイス） | B | four:marcinkiewicz の証明の変形、3p | 正しい **一部（2026-12-22、行き先の指数 q_j>1 の場合は four:mg-restricted-weak。q_j=1 は未証明）** |
| IP2 | L68 同 | ヤノの外挿定理（$L\log L\to L^1$） | B | 3p | 正しい **済（2026-12-22、four:yano-extrapolation）** |
| IP3 | L70 同 | $(L^{p_0},L^{p_1})_{\theta,q}=L^{p,q}$（実補間とローレンツ空間） | B | 減少再配列の基礎が要る、4p | 正しい（ノルムの同値まで） **済（2026-12-22、four:ri-lp-interpolation）** |
| IP4 | L88 リース–ソーリンの補足 | 帯でのフラグメン–リンデレーフ（$|F|\le\exp(Ae^{a|y|})$、$a<\pi$） | B | 証明の方針は書いてある、1p | 正しい。$a=\pi$ の例も合う。**済（2026-11-13）** |
| IP5 | L123 同 | リース–ソーリンは $1\le p_i,q_i\le\infty$ のすべてで成り立つ | B | 2p | 正しい **済（2026-12-22、four:lp-norm-duality, four:riesz-thorin-general）** |
| IP6 | L126 同 | スタインの解析的族の補間定理 | B | four:riesz-thorin の証明＋三線補題、3p | 正しい。FI8 で使われる **済（2026-12-22、スタインの補間（指数増大の境界評価の形。原形は fact））** |
| IP7 | L143 応用 | $p>2$ ではフーリエ変換は $L^p$ から関数の空間へ有界に延びない | B | ガウス関数の族の例、2p | 正しい **済（2026-12-22、four:hy-range）** |
| IP8 | L147 同 | ハウスドルフ–ヤングの最良定数（ベックナー） | C | — | 正しい（$e^{-2\pi ix\xi}$ の規格化で） |
| IP9 | L148 同 | ハーディ–リトルウッドの不等式 $\sum(1+|n|)^{p-2}|\hat f(n)|^p\le C\|f\|_p^p$ | B | four:marcinkiewicz、方針は書いてある、1p | 正しい。**済（2026-11-13）** |
| IP10 | L174 同 | ヤングの不等式の最良定数（ベックナー、ブラスカンプ–リーブ） | C | — | 正しい |

### 06-harmonic-analysis/03-real-variable/02-maximal-functions.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| MF1 | L70 $L^p$ 有界性の補足 | 台が球 $B$ に入るとき $Mf\in L^1(B)\iff f\in L\log L(B)$（スタイン） | B | four:ht-cz-decomposition、3p | 正しい **済（2026-12-22、four:mf-llogl）** |
| MF2 | L71 同 | 中心化しない極大関数の最良定数は 2、中心化した $M$ は $\frac{11+\sqrt{61}}{12}$（メラス） | C／D | 2 は B（1p）、メラスは C | 正しい |
| MF3 | L72 同 | 球による $M$ の $L^p$ 定数は次元によらない（スタイン） | C | — | 正しい（$p>1$） |
| MF4 | L74 同 | 強極大関数は $L^p$ 有界だが弱(1,1) でない、サックスの例、イェッセン–マルチンキェヴィチ–ジグムント | B／C | $L^p$ 有界性は B（1p）、サックスの例は C | 正しい。**$L^{p}$ 有界性は済（2026-11-13）。弱 (1,1) の不成立・サックス・JMZ は C のまま** |
| MF5 | L77 同 | 極大エルゴード定理からバーコフの個別エルゴード定理 | B | four:maximal-principle、3–4p | 正しい **済（2026-12-22、dyn:maximal-ergodic, dyn:birkhoff（\see） への参照）** |
| MF6 | L162 変種の補足 | ドゥーブの不等式 $\|M_df\|_p\le\frac{p}{p-1}\|f\|_p$ | B | 2p | 正しい **済（2026-12-22、four:dyadic-doob）** |
| MF7 | L163 同 | 「1/3 ずらし」：有限個のずらした 2 進格子で $Mf$ を押さえる | B | 2p | 正しい **済（2026-12-22、four:shifted-dyadic, four:one-third-lemma, four:one-third-trick）** |
| MF8 | L312 ほとんど至る所の収束の補足 | スタインの極大原理の逆（コンパクト群、$p\le2$） | C | — | 正しい |
| MF9 | L317 同 | 接線方向の極限は有界な $f$ でも失敗しうる（リトルウッド） | C | — | 正しい |

### 06-harmonic-analysis/03-real-variable/03-poisson-fejer.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| PF1 | L86–87 `::: fact` four:poisson-fourier-rd | $\widehat{P_t}(\xi)=e^{-2\pi t|\xi|}$（すべての $n$） | B | 従属公式、four:gaussian-transform、1–2p | 正しい。証明では使われていない（SI と FI の補足だけ） **済（2026-12-22、一般次元で証明）** |
| PF2 | L121 ポアソン核の補足 | 上半空間の有界調和関数は $L^\infty$ 関数のポアソン積分（ファトゥの定理の上半空間版） | B | 弱* コンパクト性、半空間の一意性（HF3）、3p | 正しい **済（2026-12-22、上半空間のファトゥの定理）** |
| PF3 | L126 同 | $\|u(\cdot,t)\|_p$ が有界な調和関数（$1<p\le\infty$）はポアソン積分 | B | PF2 と同じ、2p | 正しい **済（2026-12-22、有界調和関数＝ポアソン積分）** |
| PF4 | L126 同 | 正値の調和関数は $ct+P_t*\mu$ の形 | C | — | 正しい（$\mu$ は $\int(1+|x|)^{-n-1}d\mu<\infty$ を満たす正の測度。注記しておくとよい）。**注記済（2026-11-13）** |
| PF5 | L127 同 | $P_t*\mu$ は a.e. で $\mu$ の絶対連続部分の密度に収束 | B | 測度の微分、four:maximal-lp、2p | 正しい **済（2026-12-22、four:singular-measure-derivative, four:poisson-measure-ae）** |
| PF6 | L225 円周の補足 | $L^1$ では部分和の a.e. 収束は失敗（コルモゴロフ）、$L^p$ では成り立つ（カールソン–ハント） | C | — | 正しい |
| PF7 | L229 同 | チェザロ総和可能ならアーベル総和可能（フロベニウス）、$|n\hat f(n)|$ 有界でのタウバー型（ハーディ） | B | 1p＋2p | 正しい（人名も正しい） **済（2026-12-22、four:cesaro-abel-tauber, four:fourier-tauber）** |

### 06-harmonic-analysis/03-real-variable/04-hilbert-transform.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| HT1 | L94 CZ 分解の補足 | リースの日の出の補題による区間への分解 | B | 1p | 正しい **済（2026-12-22、four:rising-sun, four:rising-sun-cz）** |
| HT2 | L96 同 | $H^1$ の原子分解 | C | ハーディ空間の系列 | 正しい（実ハーディ空間） **一部（2026-12-22、原子的 H¹ ⊂ {Hf∈L¹} は four:h1-hilbert。逆向きは未証明）** |
| HT3 | L214 L² 理論の hypcheck | $f\in L^p$（$1\le p<\infty$）で切断が a.e. で $Hf$ に収束 | B | コトラーの不等式（SI3）、four:maximal-principle、3p | 正しい。必要性の根拠ではないので A ではない **済（2026-12-22、切断の a.e. 収束（10-maximal-singular-integrals））** |
| HT4 | L219 同の補足 | ペイリー–ウィーナー（$\hat f$ の台 $\subset[0,\infty)$ ⇔ 上半平面の $H^2$ の境界値） | B | ポアソン積分、プランシュレル、3p | 正しい **済（2026-12-22、four:paley-wiener-h2）** |
| HT5 | L301 弱(1,1) の補足 | $H:H^1\to L^1$ と $L^\infty\to\mathrm{BMO}$ | C | ハーディ空間の系列 | 正しい **済（2026-12-22、four:h1-hilbert, four:bmo-hilbert）** |
| HT6 | L382 $L^p$ の補足 | 作用素ノルムは $\tan\frac{\pi}{2p}$／$\cot\frac{\pi}{2p}$（ピコリデス） | C | — | 正しい |
| HT7 | L387 同 | 重み $A_p$ 条件 ⇔ $L^p(w)$ 有界（ハント–マッケンハウプト–ウィーデン）、$|x|^a\in A_p\iff -1<a<p-1$ | C | — | 正しい **一部（2026-12-22、ベキ重み 03-real-variable/13-power-weights。一般の A_p での十分性は未証明）** **済（2026-12-22 追記、一般の A_p は four:wt-hmw）** |
| HT8 | L388 同 | バナッハ空間値：有界 ⇔ UMD（バークホルダー、ブルガン） | C | — | 正しい |

### 06-harmonic-analysis/03-real-variable/05-conjugate-function.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| CJ1 | L61 M. リースの補足 | 連続な $L^p(\mathbb{R})$ 乗数を $\mathbb{Z}$ に制限すると $L^p(\mathbb{T})$ 乗数（ド・ルー） | B | 転移の議論（このページ）、3p | 正しい **済（2026-12-22、four:mt-de-leeuw）** |
| CJ2 | L94 同 | $H$ は平行移動・拡大と可換で鏡映と反可換な作用素として、定数倍を除いて一つ | B | 1 次元の斉次乗数、2p | 正しい **済（2026-12-22、four:mt-dilation-constant, four:mt-hilbert-unique）** |
| CJ3 | L97 同 | 円周の共役関数は弱(1,1)（コルモゴロフ）、$L\log L\Rightarrow\tilde f\in L^1$（ジグムント） | B | four:ht-weak-type の転移、2p＋2p | 正しい **済（2026-12-22、共役関数の弱 (1,1) と L log L）** |
| CJ4 | L98 同 | $\sum\frac{\sin 2\pi nx}{n\log n}$ は連続だが共役は 0 の近くで非有界、$|f|\le1$ なら $e^{\lambda|\tilde f|}$ は可積分 | B | 2p | 正しい **済（2026-12-22、four:cj-unbounded-exp）** |
| CJ5 | L99 同 | 円周でも最良定数はピコリデスの値 | C | — | 正しい |
| CJ6 | L101 同 | 離散ヒルベルト変換は $\ell^p(\mathbb{Z})$ で有界（乗数は $-i\pi(1-2x)$） | B | 転移、2p | 正しい（乗数の式も確かめた） **済（2026-12-22、four:mt-discrete-hilbert）** |
| CJ7 | L136 部分和の補足 | カールソン–ハント | C | — | 正しい |
| CJ8 | L137 同 | 球の部分和は $n\ge2$、$p\ne2$ で一様有界でない（フェファーマンの転移） | C | — | 正しい |
| CJ9 | L167 同 | 至る所で発散するフーリエ級数をもつ $L^1$ 関数（コルモゴロフ） | C | — | 正しい |

### 06-harmonic-analysis/03-real-variable/06-singular-integrals.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| SI1 | L79 CZ 作用素の補足 | デヴィッド–ジュルネの $T(1)$ 定理 | C | — | 正しい |
| SI2 | L81 同 | 端点では $H^1\to L^1$、$L^\infty\to\mathrm{BMO}$ | C | ハーディ空間の系列 | 正しい **済（2026-12-22、four:h1-cz-bounded, four:bmo-cz-bounded）** |
| SI3 | L83 同 | 切断の最大作用素 $T^*$ の評価（コトラーの不等式 $T^*f\le C(M(Tf)+Mf)$） | B | four:si-cz-bounds、four:maximal-lp、3p | 正しい（核の滑らかさの仮定つき） **済（2026-12-22、コトラーの不等式（10-maximal-singular-integrals））** |
| SI4 | L179 斉次核の hypcheck | $\Omega\in C^1$ はディニ型の条件に弱められる | B | Step 1–2 の書き直し、1p | 正しい。A ではない **済（2026-12-22、four:si-dini）** |
| SI5 | L186 斉次核の補足 | 奇の $\Omega\in L^1(\sigma)$ なら回転法で $L^p$ 有界 | B | four:ht-lp、four:si-polar、2p | 正しい **済（2026-12-22、four:si-rotation-method）** |
| SI6 | L190 同 | $\Omega\in\mathcal{H}_k$ なら $m=\gamma_k\Omega(\xi')$、$\gamma_k=(-i)^k\pi^{n/2}\Gamma(\frac k2)/\Gamma(\frac{k+n}{2})$ | B | 球面調和関数（GS7 と共通）、ファンク–ヘッケ、4p | 正しい（$k=1$, $n=1$ で $-i\pi\,\mathrm{sgn}$ と合う） **済（2026-12-22、gl:harmonic-kernel-multiplier（a.e. の等式））** |
| SI7 | L230 リース変換の hypcheck | 共役ポアソン核の極限から乗数を求める別の計算 | D | 別解の紹介 | — |
| SI8 | L237 リース変換の補足 | $f\in H^1\iff R_jf\in L^1$（フェファーマン–スタイン） | C | ハーディ空間の系列 | 正しい **一部（2026-12-22、four:si-homogeneous, four:h1-cz-bounded）** |
| SI9 | L239 同 | 平行移動・拡大と可換で回転についてベクトルとして変換する組はリース変換の定数倍だけ | B | CJ2 の $n$ 次元版、2p | 正しい **済（2026-12-22、four:mt-riesz-unique）** |
| SI10 | L264 CZ 評価の hypcheck（$1<p<\infty$） | $p=1,\infty$ では評価は偽（$x_1x_2\log\log\frac1{|x|}$ の例） | **A2** | 直接の計算、1p | 正しい（$\Delta u$ は有界、$\partial_1\partial_2u$ は非有界になることを確かめた）。**済（2026-11-13、four:si-cz-endpoint）** |
| SI11 | L270 CZ 評価の補足 | 評価は $W^{2,p}$ に延びる | B | 稠密性、0.5p | 正しい。**済（2026-11-13）** |
| SI12 | L274 同 | シャウダー評価：$\Delta u\in C^\alpha\Rightarrow\partial_i\partial_ju\in C^\alpha$（$0<\alpha<1$） | B | ニュートン・ポテンシャルのヘルダー評価、4p | 正しい（$\alpha=0,1$ では偽、も正しい） **済（2026-12-22、four:si-holder-cz, four:si-schauder）** |

### 06-harmonic-analysis/03-real-variable/07-multipliers-lp.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| ML1 | L55 乗数の補足 | $1\le p\le q\le2$ なら $\|m\|_{M_q}\le\|m\|_{M_p}$（延長の整合性は省く） | B | four:riesz-thorin、1p | 正しい **済（2026-12-22、four:mt-multiplier-inclusion）** |
| ML2 | L56 同 | $M_1$ = 有限ボレル測度のフーリエ変換、$\|\hat\mu\|_{M_1}=\|\mu\|$ | B | $C_0$ の双対（RM3）、近似単位元、3p | 正しい **一部（2026-12-22、測度の変換が L^1 乗数であることは four:mt-l1-multipliers で証明。逆向きは未証明）** |
| ML3 | L58 同 | 平行移動と可換な $L^p$ 上の有界作用素は乗数作用素（ヘルマンダー） | B | 3p | 正しい（$1\le p<\infty$） **済（2026-12-22、four:mt-l2-structure, four:mt-translation-invariant）** |
| ML4 | L187 ミフリンの hypcheck（微分の評価） | 単位球の指示関数は $p\ne2$ の乗数でない（フェファーマン） | **A2** | フェファーマンの定理なら C。代案：チャープ $e^{i\pi|\xi|^2}$ をガウス関数の拡大族で試す反例なら four:gaussian-transform で 1p | 正しい。**済（2026-11-13、チャープとガウスの初等的な反例）** |
| ML5 | L204 ミフリンの補足 | マルチンキェヴィチの乗数定理、ヘルマンダーの乗数定理（$H^s$, $s>n/2$） | B | ヘルマンダー版はこの証明の重みつき $L^2$ の形で 2p、マルチンキェヴィチ版は 4p | 正しい **一部（2026-12-22、ヘルマンダーの乗数定理は four:ml-hormander で証明。マルチンキェヴィチの乗数定理は未証明）** |
| ML6 | L207 同 | $n\ge2$ の球は乗数でない（フェファーマン） | C | ML4 と同じ | 正しい |
| ML7 | L209 同 | $|\xi|^{i\tau}$ の核は原点の外で $c_\tau|x|^{-n-i\tau}$ | B | 斉次超関数のフーリエ変換、2p | 正しい |
| ML8 | L219 同 | 整数階のベッセル・ポテンシャル空間と $W^{k,p}$ の一致（細部は略す） | B | four:ml-mihlin、2p（FI6 と同じ） | 正しい **済（2026-12-22、L^{k,p}=W^{k,p}）** |
| ML9 | L261 二乗関数の hypcheck（$\psi$ の滑らかさ） | $n=1$ では鋭い切り方でも成り立つ | B | four:ht-lp、ML5、2p | 正しい。A ではない **済（2026-12-22、four:ml-mz-extension, four:ml-square-eta, four:ml-sharp-lp）** |
| ML10 | L262 同（$1<p<\infty$） | $\int f\ne0$ の $f\in\mathcal{S}$ では $Sf\notin L^1$ | **A2** | 直接の評価（大きな尺度で $Sf\gtrsim|x|^{-n}$）、1p | 正しい。**済（2026-11-13、$Sf\notin L^{1}$）** |
| ML11 | L268 二乗関数の補足 | ヒンチンの不等式 | B | 2p | 正しい **済（2026-12-22、four:ml-khintchine）** |
| ML12 | L271 同 | $\|Sf\|_1\approx\|f\|_{H^1}$ | C | ハーディ空間の系列 | 正しい **一部（2026-12-22、片向き four:h1-square-function。逆向きは未証明）** |
| ML13 | L272 同 | 任意の区間で切った二乗関数（ルビオ・デ・フランシア、$p\ge2$）、$p<2$ では偽 | C | — | 正しい **一部（2026-12-22、four:ml-arbitrary-intervals-fail。ルビオ・デ・フランシアの定理は未証明）** |
| ML14 | L275 同 | 空隙級数の $L^p$ ノルムは $\ell^2$ ノルムと同程度（ジグムント） | B | 3p | 正しい（$0<p<\infty$） **済（2026-12-22、four:ml-lacunary）** |
| ML15 | L276 同 | スタインの $g$ 関数の $L^p$ 同値 | B | ベクトル値 CZ（four:ml-cz-vector）、3p | 正しい **済（2026-12-22、four:gf-g-lp）** |

### 06-harmonic-analysis/03-real-variable/08-fractional-integration.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| FI1 | L80 リース・ポテンシャルの補足 | $\alpha\ge n$ はモーメントの消える関数に限れば意味をもつ | D | 範囲の注記 | — |
| FI2 | L85 同 | リースの合成公式 $|x|^{\alpha-n}*|x|^{\beta-n}=\frac{\gamma(\alpha)\gamma(\beta)}{\gamma(\alpha+\beta)}|x|^{\alpha+\beta-n}$ | B | 乗数（four:fi-riesz の計算）、1–2p | 正しい（規格化を確かめた） **済（2026-12-22、four:fi-riesz-composition）** |
| FI3 | L199 ソボレフの補足 | 切り詰めて弱型を足せば $p=1$ の強型も復元できる（マジヤの切り詰め） | B | four:fi-hls、2p | 正しい **済（2026-12-22、four:fi-sobolev-truncation）** |
| FI4 | L203 同 | $\log\log(1+\frac1{|x|})\in W^{1,n}$ だが非有界。$\exp(c|u|^{n/(n-1)})$ の局所可積分性（トルディンガー、モーザー） | B | 例は 0.5p、トルディンガーは 3p（最良定数のモーザーは C） | 正しい **一部（2026-12-22、log log の例は four:fi-loglog で証明。トルディンガーは未証明）** |
| FI5 | L206 同 | 等周不等式と $p=1$ のソボレフ不等式の同値と最良定数（フェデラー–フレミング、マジヤ） | C | 余面積公式 | 正しい**済（2026-12-24、meas:isoperimetric-sobolev-equivalence, meas:isoperimetric-perimeter）** |
| FI6 | L292 ベッセル・ポテンシャルの補足 | $L^{k,p}=W^{k,p}$（$1<p<\infty$） | B | four:ml-mihlin、four:fi-bessel-space、2p | 正しい **済（2026-12-22、L^{k,p}=W^{k,p}）** |
| FI7 | L264 同 | $G_s$ の原点近くと無限遠での振る舞い | B | 従属公式、2p | 正しい **済（2026-12-22、four:fi-bessel-asymptotics）** |
| FI8 | L300 同 | $[L^{s_0,p},L^{s_1,p}]_\theta=L^{s_\theta,p}$（カルデロン） | B | IP6、ミフリン、3p | 正しい **済（2026-12-22、four:cb-bessel-interpolation）** |

### 06-harmonic-analysis/03-real-variable/09-exercises.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| EX1 | L302 解の注 | $1+\sqrt2=\cot\frac\pi8$ は実数値関数の共役関数の最良定数でもある | D | HT6 に含まれる | 確かめた範囲では正しい。出典の確認だけ |
| EX2 | L389 解の注 | 球の指示関数は乗数でない（フェファーマン） | C | ML4 と同じ | 正しい |

### 06-harmonic-analysis/04-groups/01-radon-measures.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| RM1 | L141 表現定理の補足 | コンパクト距離空間の有限ボレル測度はラドン測度 | B | 1p | 正しい。**済（2026-11-13、表現定理の補足に証明）** |
| RM2 | L143 同 | デュドネ測度。内部正則性を全ボレル集合に要求すると崩れる例（$\mathbb{R}_d\times\mathbb{R}$） | B | 2p＋2p | 正しい **済（2026-12-22、four:rc-dieudonne, four:rc-inner-regular-fails）** |
| RM3 | L145 同 | $C_0(X)^*$ ＝ 正則な複素ボレル測度（全変動ノルム） | B | four:rm-urysohn、表現定理、2p | 正しい **済（2026-12-22、four:rc-complex-measure, four:rc-variation, four:rc-riesz-complex）** |
| RM4 | L177 稠密性の補足 | ラドン測度に対するルージンの定理 | B | four:rm-urysohn、2p | 正しい **済（2026-12-22、four:rm-lusin）** |

### 06-harmonic-analysis/04-groups/02-haar-measure.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| HM1 | L191 存在と一意性の補足 | $G/H$ に不変測度 ⇔ $H$ 上で $\Delta_G=\Delta_H$。そのとき一意（ヴェイユ） | B | four:hm-haar-measure、four:hm-modular-function、4p | 正しい **済（2026-12-22、four:hs-weil）** |
| HM2 | L242 モジュラー関数の補足 | $SL_n(\mathbb{R})$ は自分自身の交換子群 | B | 基本行列、1p | 正しい（$n\ge2$） **済（2026-12-22、four:hm-sl-unimodular）** |
| HM3 | L281 例 6（リー群） | 左不変な最高次形式が左ハール測度を与え、$\Delta(x)=|\det\mathrm{Ad}(x)|^{-1}$ | B | lie:adjoint-representation、mfd:integral、2p | 正しい（$\mu(Ex)=\Delta(x)\mu(E)$ の約束で、$ax+b$ 群では $\Delta=a^{-1}$ を確かめた） **済（2026-12-22、four:rc-lie-haar, four:rc-lie-examples）** |

### 06-harmonic-analysis/04-groups/03-group-algebra.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| GA1 | L134 畳み込みの hypcheck（順序） | 単模でなければ $\|g*f\|_p\le\|f\|_1\|g\|_p$ は成り立たない | **A2** | $ax+b$ 群での具体例、1p | 正しい。**済（2026-11-13、four:ga-convolution-order）** |
| GA2 | L140 畳み込みの補足 | 単模な群でのヤングの不等式 | B | four:riesz-thorin（一般の測度空間）、2p | 正しい **済（2026-12-22、four:ga-young-unimodular）** |
| GA3 | L142 同 | 測度環 $M(G)$ はバナッハ環、$L^1(G)$ は閉イデアル | B | 3p | 正しい **済（2026-12-22、four:mc-fubini, four:mc-measure-algebra, four:mc-l1-ideal）** |
| GA4 | L239 近似単位元の補足 | コーエンの因数分解定理、$L^1=L^1*L^1$ | B | 4p | 正しい **済（2026-12-22、four:mc-bounded-approximate-identity, four:mc-cohen, four:mc-cohen-l1）** |
| GA5 | L306 ユニタリ表現の補足 | $L^1(G)$ の非退化 $*$-表現はユニタリ表現から来る | B | 近似単位元、2p | 正しい **済（2026-12-22、four:mc-contractive, four:mc-representation-correspondence）** |

### 06-harmonic-analysis/04-groups/04-compact-groups.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| CG1 | L58 有限次元表現の補足 | ワイルのユニタリ・トリック | C | リー環の系列 | 正しい |
| CG2 | L61 同 | 従順群の一様有界表現はユニタリ化できる（デイ–ディクスミエ） | C | — | 正しい **済（2026-12-22、four:amn-mean, four:amn-mean-basic, four:amn-abelian, four:amn-extension, four:amn-uniform）** |
| CG3 | L62 同 | コンパクト群のユニタリ表現は有限次元既約表現のヒルベルト直和 | B | four:cg-peter-weyl の議論、2p | 正しい **済（2026-12-22、four:ur-compact-decomposition）** |
| CG4 | L117 直交関係の補足 | 二乗可積分表現は「形式的次数」で同じ直交関係をもつ | B | 3p | **要注意**：正の数の形式的次数は単模な群の場合。単模でなければデュフロ–ムーアの作用素になる。「単模な群では」と限定すべき。**本文は「G が単模なら」に限定済み（2026-11-13）** |
| CG5 | L180 ピーター–ワイルの hypcheck（コンパクト性） | $\mathbb{R}$ では $f\mapsto f*\psi$（$\psi\ne0$）はコンパクトでない | **A2** | プランシュレル、掛け算作用素、0.5p | 正しい。**済（2026-11-13、hypcheck に $G=\mathbb{R}$ の反例）** |
| CG6 | L234 同の補足 | $SL_2(\mathbb{R})$ の有限次元ユニタリ表現は自明なものだけ | B | 2p | 正しい **済（2026-12-22、four:ur-sl-unitary-trivial）** |
| CG7 | L255 同 | コンパクト・リー群は忠実な有限次元表現をもつ | B | ピーター–ワイル、小さな部分群の非存在、2p | 正しい **済（2026-12-22、lie:faithful-representation への参照）** |
| CG8 | L260–265 `::: fact` four:cg-su2 | $SU(2)$ の既約表現は $n$ 次斉次多項式の表現 $\pi_n$ で、指標は $\sin((n+1)\theta)/\sin\theta$。$SU(2)$ のワイルの積分公式 | **A1** | 例 3（L286 付近の「認めると」）、同じページの問題 (b)、09-exercises の問題 2 が依存。four:cg-peter-weyl、シューアの直交関係、類関数の稠密性、4p | 正しい。**済（2026-11-13、four:cg-su2 を定理にして証明。05-compact-su2 に分割）** |

### 06-harmonic-analysis/04-groups/05-lca-duality.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| LC1 | L97 複素準同型の補足 | $C(X)$ の 0 でない環準同型は点での評価 | B | 1p | 正しい。**済（2026-11-13）** |
| LC2 | L99 同 | ウィーナーの補題 | B | four:bp-spectral-radius（ゲルファント理論がある）、2p | 正しい **済（2026-12-22、fa:wiener-lemma への参照）** |
| LC3 | L164 双対群の位相の補足 | $\widehat{\mathbb{R}_d}$ はボーア・コンパクト化で、$\mathbb{R}$ の指標が稠密 | B | four:pd-duality、2p | 正しい **済（2026-12-22、four:dx-bohr-dense）** |
| LC4 | L260 例 | $\mathbb{Q}_p\cong\widehat{\mathbb{Q}_p}$（$e^{2\pi i\{xy\}_p}$） | B | 3p | 正しい **済（2026-12-22、four:dx-padic-basics, four:dx-padic-self-dual）** |

### 06-harmonic-analysis/04-groups/06-bochner-plancherel.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| BP1 | L186 ボホナーの補足 | 正定値関数の GNS 表示（巡回ベクトルつき、一意） | B | 3p（構成は書いてある） | 正しい **済（2026-12-22、four:ur-gns）** |
| BP2 | L187 同 | コンパクト群の正定値関数の特徴づけ（$\hat\varphi(\pi)\ge0$、$\sum d_\pi\operatorname{tr}\hat\varphi(\pi)<\infty$） | B | four:cg-peter-weyl、3p | 正しい **済（2026-12-22、four:ur-compact-positive-definite）** |
| BP3 | L192 同 | ウィーナー–ヒンチンの定理（定常過程） | D | 呼び名の紹介 | — |
| BP4 | L194 同 | 非可換群でも $P_1$ の端点は既約表現から来る | B | BP1、3p | 正しい **済（2026-12-22、four:ur-domination, four:ur-extreme-irreducible）** |
| BP5 | L206 同 | 可換な C* 環は $C_0(X)$（ゲルファント–ナイマルク） | C | C* 環の系列 | 正しい **済（2026-12-22、four:mc-nonunital-gelfand-naimark）** |

### 06-harmonic-analysis/04-groups/07-inversion-plancherel.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| IV1 | L90 反転公式の補足 | $f\in L^1$、$\hat f\in L^1$ なら反転公式は a.e. で成り立つ | B | 近似単位元、2p | 正しい。**済（2026-11-13、four:bp-inversion-l1）** |
| IV2 | L91 同 | I 型の単模な群のプランシュレル測度 | C | — | 正しい |
| IV3 | L96 同 | 閉部分群のポアソン和公式 $\int_Hf=\int_{H^\perp}\hat f$ | B | four:pd-quotient-dual、3p | 正しい（条件つき） **済（2026-12-22、four:dx-poisson-summation, four:dx-poisson-examples）** |
| IV4 | L141 プランシュレルの補足 | 局所コンパクト可換群でのハウスドルフ–ヤング $\|\hat f\|_{p'}\le\|f\|_p$ | B | four:riesz-thorin（一般の測度空間版）、2p | 正しい（プランシュレルの規格化で） **済（2026-12-22、four:bp-hausdorff-young）** |
| IV5 | L144 同 | 強連続なユニタリ表現は $\hat G$ 上の射影値測度と対応する（SNAG） | B | four:bp-bochner、スペクトル測度、4p | 正しい **済（2026-12-22、four:dx-projection-valued-measure, four:dx-snag）** |

### 06-harmonic-analysis/04-groups/08-pontryagin-duality.html

| # | 位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| PD1 | L64 点の分離の補足 | ゲルファント–ライコフの定理 | C | クレイン–ミルマン＋GNS、5p | 正しい **済（2026-12-22、four:ur-gelfand-raikov）** |
| PD2 | L66 同 | 連続な指標が自明なものしかないハウスドルフ可換位相群がある | B | 例（$L^0[0,1]$）、2p | 正しい。**済（2026-11-13）** |
| PD3 | L170 双対定理の補足 | $G\mapsto\hat G$ の関手としての連続性（反変な自己同値） | B | 1p | 正しい。**済（2026-11-13）** |
| PD4 | L172 同 | タンナカ–クラインの双対定理 | C | — | 正しい **一部（2026-12-22、cat:tannaka-finite-group）** |
| PD5 | L235 帰結の補足 | 制限 $\hat G\to\hat H$ は全射で $\hat G/H^\perp\cong\hat H$ | B | four:pd-quotient-dual、four:pd-duality、2p | 正しい。**済（2026-11-13）** |

### 09-global-analysis/01-integration-sobolev

| # | ページ・位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| GS1 | 01-riemannian-measure L94 補足 | 部分多様体のリーマン測度は $n$ 次元ハウスドルフ測度 | C | 幾何的測度論 | 正しい **済（2026-12-22、gl:riemannian-measure（本文の補足内、meas:area-formula を参照））** |
| GS2 | 02-divergence-green L98 発散定理の hypcheck | 角のある領域やリプシッツ領域でも発散定理が成り立つ | C | 幾何的測度論 | 正しい。必要性の根拠ではないので A ではない |
| GS3 | 02 L105 補足 | ガフニーの定理（完備で $|X|,\operatorname{div}X\in L^1$ なら $\int\operatorname{div}X=0$） | B | 切り落とし関数、2p | 正しい **済（2026-12-22、gl:gaffney-theorem）** |
| GS4 | 03-sobolev-manifolds L86 補足 | 双リプシッツ同相写像は $W^{1,p}$ を保つ | B | ラデマッハーの定理（未）、3p | 正しい **済（2026-12-22、gl:bilipschitz-sobolev（補題 gl:bl-measure, gl:bl-weak-derivative））** |
| GS5 | 03 L88 同 | 滑らかな座標変換は $H^s$ を保つ（非整数の $s$） | B | ガリアルド・ノルムまたは補間、3p | 正しい **済（2026-12-22、gl:fs-diffeo-invariance（ほかに gl:fs-gagliardo, gl:fs-derivative-step, gl:fs-multip）** |
| GS6 | 03 L176 同 | 閉多様体では共変微分によるノルムが $\|\cdot\|_{k,p}$ と同値 | B | 2p | 正しい **済（2026-12-22、gl:sm-covariant-norm, gl:sm-covariant-local, gl:sm-covariant-equivalence）** |
| GS7 | 03 L178 同（細部は省く） | 境界つき領域での $W^{k,p}$ の定義と座標によらないこと。境界まで滑らかな関数の稠密性・トレース | B | fa:extension-theorem、fa:smooth-up-to-boundary の多様体版、3p | 正しい **済（2026-12-22、gl:boundary-sobolev-extension, gl:boundary-trace, gl:boundary-trace-kernel）** |
| GS8 | 03 L243 同 | 完備な非コンパクト多様体では $W^{1,p}$ で $C_c^\infty$ が稠密 | B | 2p | 正しい **済（2026-12-22、gl:complete-w1p-density）** |
| GS9 | 04-sobolev-sections L130 補足 | 微分作用素は $H^{s+k}\to H^s$ で有界（非整数の $s$） | B | GS5、2p | 正しい **済（2026-12-22、gl:differential-operator-fractional（ほかに gl:fractional-sobolev-sections, gl:fract）** |
| GS10 | 05-negative-sobolev-torus L162 補足 | $H^{-k}(T^n)$ はフーリエ係数で特徴づけられる（詳細は省く） | B | リースの表現定理、1p | 正しい **済（2026-12-22、gl:torus-negative-sobolev）** |
| GS11 | 06-embeddings L115 補足 | $\log\log$ の例は $W^{1,n}(M)$ に入るが非有界 | B | FI4 と同じ、0.5p | 正しい **済（2026-12-22、four:fi-loglog, gl:sm-localization.2 への参照）** |
| GS12 | 06 L115 同 | 非コンパクトな多様体では体積の下限がないと $W^{1,p}\subset L^{p^*}$ が崩れる | C | — | 正しい |
| GS13 | 06 L198 レリッヒの補足 | $C^{m+1}(M)\to C^m(M)$ はコンパクト（詳細は省く） | B | top:ascoli-classical、0.5p | 正しい **済（2026-12-22、gl:cm-compact-manifold）** |
| GS14 | 07-poincare-torus L59 補足 | リヒネロヴィッツの $\lambda_1$ 評価 | B | ボホナーの公式（riem:weitzenbock 未）、3p（ES8 と同じ） | 正しい **済（2026-12-22、gl:lichnerowicz）** |

### 09-global-analysis/02-elliptic-hodge

| # | ページ・位置 | 主張 | 区分 | 道具・分量 | 確度 |
|---|---|---|---|---|---|
| EH1 | 01-principal-symbol L177 補足 | $[P,Q]$ の $k+l-1$ 次の主表象はポアソン括弧 | B | 局所座標での計算、1–2p | 正しい（定数は約束による） **済（2026-12-22、gl:commutator-symbol）** |
| EH2 | 02-ellipticity L101 補足 | $d+\delta$ はアティヤ–シンガーの最も簡単な例 | D | 位置づけの注記 | — |
| EH3 | 02 L211 hypcheck（定数係数） | 変数係数でも、波束を使えば評価から楕円性が従う | B | gl:frozen-coefficients 系、2–3p | 正しい。必要性の根拠ではないので A ではない **済（2026-12-22、gl:estimate-implies-elliptic）** |
| EH4 | 02 L219 補足 | 双曲型作用素の特異性の伝播 | C | 擬微分作用素・波面集合 | 正しい |
| EH5 | 04-elliptic-estimate L107 hypcheck（閉多様体） | 境界がある場合の境界条件つきの評価 | C | 境界値問題の系列 | 範囲の注記 **一部（2026-12-22、ディリクレ条件の Δ+c は gl:dp-boundary-regularity。一般の境界条件・高階は未証明）** |
| EH6 | 04 L116 補足 | 強楕円型作用素のガルディングの不等式（一般形）。ヘルダー空間での同じ形の評価（シャウダー） | B | gl:elliptic-estimate、凍結係数、フーリエ、3p（シャウダーは SI12） | 正しい **済（2026-12-22、gl:garding-inequality（ほかに gl:strongly-elliptic, gl:gd-pairing, gl:gd-local, 系 gl）** |
| EH7 | 05-weak-regularity L115 hypcheck（$u\in L^2$） | $u\in H^{-m}$ から出発しても正則性が出る | B | 切断の負の階数のソボレフ空間を定める、2p | 正しい。範囲の注記で A ではない **済（2026-12-22、gl:elliptic-regularity-negative）** |
| EH8 | 05 L122 補足 | 境界つき領域での境界までの正則性 | C | 境界値問題の系列 | 正しい **一部（2026-12-22、ディリクレ条件の Δ+c は gl:dp-smooth-up-to-boundary。一般の境界条件・高階は未証明）** |
| EH9 | 05 L199 補足 | 指数は主表象だけで決まる | B | パラメトリクス、フレドホルム指数の安定性、4p | 正しい **済（2026-12-22、fa:fr-elliptic-lower-order への参照）** |
| EH10 | 05 L201 同 | 楕円型作用素はパラメトリクスをもつ | B | 凍結係数、4p | 正しい **済（2026-12-22、gl:elliptic-parametrix（系「平滑化作用素を剰余とするパラメトリックス」））** |
| EH11 | 06-spectral-theory L95 補足 | 楕円性を保つ変形で指数は不変。閉リーマン面のコーシー–リーマン作用素の指数（リーマン–ロッホ）。境界にはロパチンスキー–シャピロ条件 | B／C | 指数の不変性は B（EH9）、リーマン–ロッホと境界は C | 正しい **済（2026-12-22、fa:fr-elliptic-lower-order, fa:fr-elliptic-homotopy への参照）** |
| EH12 | 06 L97 同 | アティヤ–シンガーの指数定理 | C | — | 正しい |
| EH13 | 06 L192 スペクトル分解の補足 | ワイルの漸近公式 $N(\lambda)\sim(2\pi)^{-n}\omega_n\operatorname{vol}(M)\lambda^{n/2}$ | B | ミニマックス＋ディリクレ–ノイマンの挟み込み、またはトーラスとの比較、5p | 正しい **済（2026-12-22、ワイルの漸近公式（02-elliptic-hodge/15-weyl-law））** |
| EH14 | 06 L192 同 | 等長でないのに同じスペクトルをもつ 16 次元平坦トーラス（ミルナー） | C／D | 偶ユニモジュラー格子 $E_8\oplus E_8$ と $D_{16}^+$ | 正しい **済（2026-12-22、gl:milnor-isospectral-tori（ほかに gl:flat-torus-lattice, gl:flat-torus-covering, gl:flat-toru）** |
| ES1 | 07-spectral-examples L41 hypcheck | 補間で、すべての $s\ge0$ で $H^s$ ノルムが固有値の重みで表される | B | 複素補間、3p | 正しい。範囲の注記で A ではない **済（2026-12-22、gl:spectral-sobolev-real）** |
| ES2 | 07 L138 球面調和関数の補足 | $S^n$ の固有値 $l(l+n-1)$、固有空間の次元 $\binom{n+l}{n}-\binom{n+l-2}{n}$ | B | $S^2$ の補題の一般化、2p | 正しい（確かめた） **済（2026-12-22、S^n の球面調和関数（17-spherical-harmonics-higher））** |
| ES3 | 07 L185 補足 | リヒネロヴィッツ $\lambda_1\ge nK$、チーガーの不等式 $\lambda_1\ge h^2/4$ | B | ボホナーの公式 3p。チーガーは余面積が要り C 寄り | 正しい **済（2026-12-22、gl:lichnerowicz）** |
| ES4 | 07 L210 本文（命題の後） | 平坦トーラスではホッジのラプラシアンは係数ごと、$\mathcal{H}^k$ は定数係数の形式 | B（解決済み） | **09-hodge-consequences の gl:torus-harmonic-forms で証明されている**。「ここでは証明しない」を \see{gl:torus-harmonic-forms} に替えるだけ | 正しい **済（2026-12-22、gl:torus-harmonic-forms への参照）** |
| HO1 | 08-hodge-theorem L124 補足 | グリーン関数は対角線の近くでニュートン・ポテンシャルと同じ特異性をもつ | C | パラメトリクス（擬微分） | 正しい |
| HO2 | 08 L176 補足 | ホッジ–モーリー–フリードリクス分解、相対・絶対コホモロジー | C | 境界値問題の系列 | 正しい |
| HO3 | 08 L178 同 | 有限次元の分解とキルヒホッフの法則 | D | 解釈の注記 | — |
| HO4 | 08 L225 補足（細部は省く） | 向き付け不可能な場合も二重被覆の不変形式でホッジの定理が成り立つ | B | 1–2p | 正しい **済（2026-12-22、gl:hodge-nonorientable, mfd:orientation-cover-forms）** |
| HO5 | 08 L227 同 | ケーラー多様体のホッジ分解、楕円型複体のコホモロジーは有限次元 | C | — | 正しい **済（2026-12-22、gl:kahler-hodge-decomposition, gl:elliptic-complex-hodge）** |
| HC1 | 09-hodge-consequences L75 補足 | レフシェッツ双対性 | C | 境界値問題の系列 | 正しい |
| HC2 | 09 L77 同 | 星作用素の同型とキャップ積の同型の一致。セール双対性 | C | — | 正しい **一部（2026-12-22、セール双対性 gl:serre-duality-dolbeault は済。星作用素とキャップ積の同型の一致は残る）** |
| HC3 | 09 L117 補足 | 符号数作用素の指数は符号数 | C | — | 正しい **済（2026-12-22、gl:signature-operator-index（ほかに gl:manifold-signature, gl:selfdual-harmonic-signature, gl:）** |
| HC4 | 09 L119 同 | ガウス–ボネ–チャーン、アティヤ–シンガー | C | — | 正しい |
| HC5 | 09 L185 例の補足 | リッチ曲率が正なら $b_1=0$（ボホナーの方法） | B | ボホナーの公式、3p | 正しい **済（2026-12-22、gl:bochner-vanishing（ほかに gl:bochner-formula, gl:bochner-integral, gl:bo-divergen）** |
| HC6 | 09 L187 同 | 閉リーマン面の調和 1 形式 ↔ 正則 1 形式（$h\mapsto h+i\star h$） | B | 1–2p | 正しい **済（2026-12-22、cx:harmonic-split, cx:conformal-metric.1, cx:genus-holomorphic-differentials への参照）** |
| HS1 | 10-heat-semigroup L195 補足 | ワイルの公式 $\lambda_j\sim c_n\operatorname{vol}^{-2/n}j^{2/n}$ | B | EH13 と同じ | 正しい（定数も EH13 と合う） **済（2026-12-22、ワイルの漸近公式（15-weyl-law））** |
| HS2 | 10 L197 同 | ヘルマンダーの評価 $\sup|\varphi_j|\le C\lambda_j^{(n-1)/4}$ | C | 擬微分・波動群 | 正しい |
| HS3 | 10 L238 熱方程式の hypcheck | $\mathbb{R}^n$ では初期値 0 から 0 でない解（ティホノフ） | B | HE2 と同じ、2–3p | 正しい。$\mathbb{R}^n$ の話で、この定理の仮定の必要性の根拠ではない **済（2026-12-22、pde:heat-tychonoff への参照）** |
| HK1 | 11-heat-kernel L74 補足 | 非コンパクトな完備多様体の熱核は、コンパクト領域の熱核の極限として作る | C | — | 正しい |
| HK2 | 11 L76 同 | 熱核は多様体上のブラウン運動の推移密度 | C／D | 確率論の系列 | 正しい（時間の規格化も注記どおり） |
| HK3 | 11 L181 補足 | 連結なら $K_t(x,y)>0$（強最大値原理） | B | 放物型の強最大値原理、2–3p | 正しい **済（2026-12-22、gl:heat-kernel-strict-positivity）** |
| HK4 | 11 L181 同 | 確率の保存の破れ（$\int K_t<1$） | C | — | 正しい |
| HA1 | 12-heat-asymptotics L95 補足 | 熱方程式によるホッジの定理の証明（ミルグラム–ローゼンブルーム） | C／D | 人名の帰属は正しい | 正しい |
| HA2 | 12 L97 同 | 調和写像の熱流（イールズ–サンプソン）、リッチ流 | C | — | 正しい一部（2026-12-24：主張とエネルギーの減少は riem:eells-sampson、存在・収束とリッチ流は残る）。2026-12-24：リッチ流の部分は riem:page-rf-definition 以下の系列（定義・発展方程式・短時間存在（準線形放物型の理論を認めて）・最大値原理・曲面と 3 次元）。調和写像の熱流の存在・収束は残る |
| HA3 | 12 L139 補足 | セルバーグのトレース公式、ゼータ関数、解析的捩率 | C | — | 正しい（2026-12-25：余コンパクト・捩れなしの跡公式は riem:stf-selberg-trace-formula、セルバーグゼータ関数の収束と対数微分は riem:stf-zeta-convergence で証明。解析接続・零点と解析的捩率は未証明） |
| HA4 | 12 L146–155 `::: fact` gl:heat-asymptotic-expansion | ミナクシサンドラム–プレイエルの展開 $\operatorname{tr}K_t(x,x)\sim(4\pi t)^{-n/2}\sum t^i\operatorname{tr}a_i$、$a_1=\tau/6$ | C | パラメトリクス構成、10p 程度 | 正しい。定理の証明では使われず、補足と例だけが依存 |
| HA5 | 12 L159 例（剰余は省く） | $S^2$ で $Z(t)=\frac1t+\frac13+O(t)$（オイラー–マクローリン） | **A1** | 例の結論が剰余の評価に依存。オイラー–マクローリンの剰余、0.5p | 正しい（式を確かめた）。**済（2026-11-13、gl:sphere-heat-trace）** |
| HA6 | 12 L163 補足 | 熱トレースとカラマタのタウバー型定理からワイルの公式 | B | HA4 を認めたうえでカラマタ、3p | 正しい（定数は EH13 と一致） **済（2026-12-22、カラマタのタウバー型定理と熱トレース（16-heat-trace-tauberian））** |
| HA7 | 12 L169 同 | 熱核によるガウス–ボネ（$\sum(-1)^k\operatorname{tr}a_1^{(k)}=\tau$）、ゲッツラーの方法 | C | HA4 に依存 | 正しい（$\tau/6+2\tau/3+\tau/6=\tau$ を確かめた） |

---

### 01-foundations/04-set-theory/02-infinitary-combinatorics（2026-11-14 の見直しで作成）

この系列の項目は見直しの担当が拾ったもの。A 区分（本文が依存）は U07-1 の 1 件で、見直しの中で証明した。「Kunen の演習番号」などの出典は、担当が本のテキストで確かめたと報告したもの以外は未確認。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| AD1 | 01 | $2^{\aleph_0}>\aleph_1$ のとき濃度 $\aleph_1$ の極大概素族の存在は独立（Kunen VIII 2.3） | C | **済（2026-12-22、set:cohen-mad-omega-one, set:con-ma-not-ch への参照）** |
| AD2 | 01 | $\omega_1$ 上の濃度 $2^{\aleph_1}$ の概素族の存在の独立性（Kunen VIII 演習 B5、番号未確認） | C | |
| AD3 | 01 | $2^{<\kappa}=\kappa$ は特異基数でも成り立ちうる（$\beth_\omega$） | B | **済（2026-11-13）** |
| CS1 | 02 | ニェミツキ平面の $x$ 軸は非可算の離散閉部分空間 | B | 位相の系列 **済（2026-12-22、— への参照）** |
| CS2 | 02 | 正則開集合全体は完備ブール代数 | B | 06 の set:regular-open-algebra で証明 **済（2026-12-22、set:regular-open-algebra（\see） への参照）** |
| CS3 | 02 | ススリン直線は c.c.c. だが可分でなく、存在は独立 | C | 07 と強制法 **済（2026-12-22、set:con-ma-not-ch, set:con-v-eq-l, set:v-eq-l-diamond-plus, set:con-diamond-plus（set:susli への参照）** |
| CS4 | 02 | MA+¬CH で c.c.c. は積で保たれる（05）／$L\times L$ は c.c.c. でない（07）／CH のもとで積が c.c.c. でない 2 つの c.c.c. 空間（ガルヴィン） | C | 前の 2 つは本文で証明 **済（2026-12-22、set:galvin-coloring, set:galvin-coloring-ccc, set:galvin-coloring-ch, set:galvin-ccc-produ）** |
| CS5 | 02 | 半順序の有限台積も有限部分積で判定できる | B | **済（2026-12-22、set:finite-support-product, set:ccc-product-poset）** |
| CS6 | 02 | 2 つの c.c.c. 半順序の積の c.c.c. の独立性、有限台反復は c.c.c. を保つ | C | 反復強制法の系列 **済（2026-12-22、set:fs-iteration-cc, set:con-ma-not-ch, set:suslin-independence への参照）** |
| CS7 | 02 | 箱位相の ${}^{\omega}2$ は離散 | B | **済（2026-11-13）** |
| MA1 | 03 | 導入の問い 1〜4 の ZFC+¬CH からの独立性 | C | |
| MA2 | 03 | MA が問いにすべて「はい」と答えること | B／C | 04・05 で証明 **済（2026-12-22、— への参照）** |
| MA3 | 03 | ソロヴェイ–テネンバウム（MA+¬CH の無矛盾性） | C | 反復強制法の系列で証明 **済（2026-12-22、set:solovay-tennenbaum への参照）** |
| MA4 | 03 | MA ⇒ 連続体は正則（04 で証明）／連続体が $\aleph_{\omega+1}$ などの MA のモデル | B／C | **済（2026-12-22、— への参照）** |
| MA5 | 03 | ベールの補足（$\mathrm{MA}(\aleph_0)$ とベールのカテゴリー定理） | B | **済（2026-12-22、set:baire-complete-metric-ma, set:baire-compact）** |
| MA6 | 03 | $\mathrm{Fn}(\omega,2)$ はコーエンが用いた半順序 | D | |
| MA7 | 03 | PFA ⇒ $2^{\aleph_0}=\aleph_2$（Todorčević, Veličković）、PFA の無矛盾性と大きな基数 | C／D | |
| MA8 | 03 | $\mathrm{MA}(\aleph_0)$ には従属選択公理で足りる | B | **済（2026-12-22、set:dependent-choice, set:ma-omega-dc）** |
| M4-1 | 04 | ma-ad-code の強めた形のうち一方が可算の場合 | B | **済（2026-11-13）** |
| M4-2 | 04 | 両方が $\aleph_1$ のときの ZFC の反例（ルジンの隙間、Kunen II 演習 10） | C | **済（2026-12-22、set:luzin-family-def, set:luzin-family, set:luzin-coding-counterexample）** |
| M4-3 | 04 | $\aleph_1=\mathfrak{a}<2^{\aleph_0}$ の無矛盾性 | C | **済（2026-12-22、set:cohen-mad-omega-one, set:continuum-kappa への参照）** |
| M4-4 | 04 | $2^{\aleph_0}=\aleph_{\omega_1}$ の無矛盾性（Kunen VII 5.15） | C | **済（2026-12-22、set:con-continuum への参照）** |
| M4-5 | 04 | ma-dominating を ma-ad から導く（Kunen II 演習 8） | B | **済（2026-12-22、`proof {of="set:ma-dominating"}`）** |
| M4-6 | 04 | σ 中心的は c.c.c. より真に強い | B | **済（2026-12-22、I\）** |
| M4-7 | 04 | ソロヴェイによること、概素符号化の原型 | D | |
| R1 | 05 | lebesgue-facts（ルベーグ測度の性質） | C | 測度論の系列 **済（2026-12-22、set:lebesgue-facts（meas:lebesgue-basic, meas:measure-properties, meas:lebesgue-regularity,）** |
| R2 | 05 | MA(κ) で κ 個の可測集合の和は可測で、ある可算部分族の和と測度が等しい（Kunen II 演習 25） | B | **済（2026-12-22、set:ma-measurable-union）** |
| R3 | 05 | ma-baire の可算開基をもつ空間への一般化 | B | 略証のみ **済（2026-12-22、set:ma-baire-second-countable）** |
| R4 | 05 | $[0,1]^{\omega_1}$ で $\aleph_1$ 個の疎な閉集合の和は第一類でない（Kunen II 演習 12） | B | 論証は補足、射影の詳細は略 **済（2026-12-22、set:cube-meager-union）** |
| R5 | 05 | 完備距離空間のベールの定理も同じ半順序で示せる | B | **済（2026-12-22、set:baire-complete-metric-ma）** |
| R6 | 05 | CH で積が c.c.c. でない 2 つの c.c.c. 空間（Kunen VIII 演習 C8） | C | CS4 と同じ **済（2026-12-22、set:galvin-compact-spaces）** |
| Q1 | 06 | ブール完備化の一意性（Kunen II 演習 18） | B | $h\circ i_1=i_2$ は済、同型の全体は残し **済（2026-12-22、set:boolean-completion-unique）** |
| Q2 | 06 | 形式的上限による代数的な構成（Kunen II 演習 19） | B | **済（2026-12-22、set:completion-formal-sups）** |
| Q3 | 06 | 半順序によるフォーシングと完備化のブール値モデルは同じ拡大を与える | C | **済（2026-12-22、set:dense-embedding-same-extension への参照）** |
| Q4 | 06 | ストーンの表現定理 | B | 位相の系列にある **済（2026-12-22、— への参照）** |
| Q5 | 06 | 「MA の最も簡潔な言い表し方」という評価 | D | |
| Q6 | 06 | 局所コンパクト版 | B | **済（2026-11-13）** |
| U07-1 | 07 | 実数直線の順序による特徴付け（Cantor）。set:sh-reals が依存 | **A** | **済（2026-11-13、fact を定理にして証明）** |
| U07-2 | 07 | SH の独立性（Jensen） | C | **済（2026-12-22、set:suslin-independence への参照）** |
| U07-3 | 07 | 「c.c.c. 空間の積は c.c.c.」の独立性 | C | **済（2026-12-22、set:ma-ccc-product, set:suslin-square, set:suslin-independence への参照）** |
| U07-4 | 07 | デデキント完備なススリン線も空でない開集合はどれも可分でない | B | **済（2026-11-13）** |
| U07-5 | 07 | Suslin 1920、Cantor 1895 の歴史 | D | |
| U08-1 | 08 | Specker：$\kappa=\lambda^+$、$2^{<\lambda}=\lambda$ なら κ-アロンシャイン木（Kunen 演習 37） | B | 長い、別ページ候補 **済（2026-12-22、set:small-subsets-count, set:specker-aronszajn）** |
| U08-2 | 08 | $\omega_2$-アロンシャイン木の非存在の無矛盾性（Mitchell）、弱コンパクト性 | C | |
| U08-3 | 08 | Baumgartner：MA+¬CH ならアロンシャイン木は特殊 | C | **済（2026-12-22、set:aronszajn-incomparable-sets, set:specializing-poset, set:ma-special-aronszajn）** |
| U08-4 | 08 | $\lambda<\kappa$ 個への枝分かれ（Kunen 演習 38） | B | 筋道だけ、別ページ候補 **済（2026-12-22、set:aronszajn-wide-levels）** |
| U08-5 | 08 | 単射列の木の部分木であるアロンシャイン木はススリン木でない | B | 本文の補足 **済（2026-12-22、— への参照）** |
| U08-6 | 08 | 特殊なアロンシャイン木はススリン木でない | B | **済（2026-11-13）** |
| U09-1 | 09 | SH の独立性 | C | **済（2026-12-22、set:suslin-independence（その中の \see） への参照）** |
| U09-2 | 09 | アロンシャイン木からアロンシャイン線を作る（Kunen 演習 32） | B | 重い **済（2026-12-22、set:tree-lex-order, set:tree-lex-basic, set:lex-no-omega1, set:aronszajn-line）** |
| U09-3 | 09 | Baumgartner–Malitz–Reinhardt：MA(ω₁) でアロンシャイン木は特殊 | C | 文献で未確認 **済（2026-12-22、set:ma-special-aronszajn）** |
| U09-4 | 09 | KH の独立性（V=L で ◇⁺、シルバーのレヴィ崩壊） | C | **済（2026-12-22、set:v-eq-l-diamond-plus, set:con-diamond-plus, set:not-kh-from-inaccessible への参照）** |
| U09-5 | 09 | ススリン木・アロンシャイン木を ${}^{<\kappa}2$ の部分木にとれる（Kunen 演習 34） | B | **済（2026-12-22、set:kappa-tree-binary, set:suslin-binary）** |
| U09-6 | 09 | $\omega_1$ 以外の κ についての記述 | D | |
| CF1 | 10 | ルベーグ測度 1 の集合のフィルター、測度 0 のイデアルの可算完備性 | B | **済（2026-12-22、—）** |
| CF2 | 10 | 閉の定義と順序位相の閉集合の一致 | B | **済（2026-12-22、（例の中。新ラベルなし））** |
| CF3 | 10 | $P(\mu)/\mathrm{NS}$ と $P(\kappa)/\mathrm{NS}$ のブール代数の同型 | B | **済（2026-12-22、set:club-quotient-iso）** |
| CF4 | 10 | フェファーマン＝レヴィのモデル | C | |
| UF1 | 11 | 可測基数は強到達不能で、存在は ZFC で証明できない | C | **済（2026-12-22、set:measurable-inaccessible, set:inaccessible-not-provable への参照）** |
| UF2 | 11 | ソロヴェイの分割定理 | C | |
| UF3 | 11 | Kunen の未解決問題とその後 | D | その後は未確認 |
| UF4 | 11 | 正規で末端を含むフィルターは Cub を含む | B | **済（2026-11-13）** |
| UF5 | 11 | $P(\kappa)/\mathrm{NS}$ の下限と対角共通部分（Kunen II 演習 44） | B | **済（2026-12-22、set:diagonal-infimum）** |
| UF6 | 11 | 押し下げ補題と正規性の同値 | B | **済（2026-12-22、set:normal-pressing-down）** |
| UF7 | 11 | 押し下げ補題とシルバーの定理・レーヴェンハイム＝スコーレム | D | |
| DI1 | 12 | Con(ZFC+GCH+SH)（Jensen） | C | |
| DI2 | 12 | V=L ⇒ ◇ | C | |
| DI3 | 12 | Con(ZFC+MA+¬CH) | C | |
| DI4 | 12 | ススリン木を $2^{<\omega_1}$ の部分木に（Kunen II 演習 34） | B | **済（2026-12-22、set:suslin-binary）** |
| DI5 | 12 | $\diamondsuit_\kappa\Rightarrow2^{<\kappa}=\kappa$ | B | **済（2026-11-13）** |
| DP1 | 13 | ◇⁺ は V=L から従う | C | |
| DP2 | 13 | Con(到達不能基数) ⇒ Con(GCH+◇+¬KH)（レヴィ崩壊） | C | 出典未確認 |
| DP3 | 13 | Con(ZFC+¬KH) ⇒ Con(到達不能基数)（シルバー） | C | |
| DP4 | 13 | ◇ の同値な形（Kunen II 演習 51） | B | **済（2026-12-22、set:diamond-variants）** |
| DP5 | 13 | 正則な $\kappa>\omega$ で $\diamondsuit_\kappa\iff\diamondsuit^-_\kappa$（Kunen 演習 53） | B | 重い **済（2026-12-22、set:diamond-minus-kappa）** |
| DP6 | 13 | KH は ZFC+GCH から独立 | C | |
| DP7 | 13 | Kunen の章・演習番号 | D | |
| PR1 | 14 | $\exp_n(\kappa)\not\to(\kappa^+)^{n+1}_2$（$n=1$ は B、$n\ge2$ は C） | B／C | **済（2026-12-22、set:sierpinski-general（\see） への参照）** |
| PR2 | 14 | 弱コンパクト基数の存在は ZFC で証明できない | C | |
| PR3 | 14 | 特異基数でも $\kappa\to(\kappa,\omega)^2$（エルデシュ–ダシュニク–ミラー） | B | 1p、別ページ候補 **済（2026-12-22、set:erdos-dushnik-miller）** |
| PR4 | 14 | パリス–ハーリントンは無限ラムゼーから（B）、PA で証明できない（C） | B／C | **済（2026-12-22、set:paris-harrington）** |
| PR5 | 14 | $\omega$ の部分集合の無限ラムゼーは ZF で証明できる | B | **済（2026-12-22、— への参照）** |
| LZ1 | 15 | シェルピンスキーの集合は CH で存在し MA(ℵ1) で存在しない | B | **済（2026-12-22、set:sierpinski-set, set:null-set-basic, set:sierpinski-set-ch, set:sierpinski-se）** |
| LZ2 | 15 | ルジンの集合は測度 0、シェルピンスキーの集合は第一類 | B | **済（2026-11-13）** |
| LZ3 | 15 | Con(ZFC+CH)、Con(ZFC+MA+¬CH) | C | 後の系列 |


### 05-geometry-topology/02-algebraic-topology/02-homology（2026-11-14 の見直しで作成）

見直しの担当が拾ったもの。ページ番号は 2026-11-14 の分割（07 → 07・08）後の番号。A 区分は 06 の $\mathbb{C}P^{n}$ のハウスドルフ性の 1 件で、見直しの中で証明した。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| S1-1 | 01 |  | B | **済（2026-11-14）** |
| S1-2 | 01 |  | B | **済（2026-11-14）** |
| S1-3 | 01 | トーラスの三角形分割は 7 頂点以上 | B | **済（2026-12-22、at:torus-seven-vertices（01 の注記を \see に替えた））** |
| S1-4 | 01 | H1 は π1 のアーベル化 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| S1-5 | 01 | H2 と向き付け可能性 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| S1-6 | 01 | オイラーの多面体定理 | D |  |
| S1-7 | 01 | 基本予想は偽（ミルナー）/ S1-8 C スミス標準形は多項式時間 | D |  |
| S1-9 | 01 | 基本群の自明性は決定不能 | C |  |
| S1-10 | 01 | 単体的ホモロジーとオイラー標数の位相不変性（08） | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| S2-1 | 02 | π1^ab≅H1 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| S2-2 | 02 | (H) のコチェイン版 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| S2-3 | 02 | アイレンバーグ–ジルバー | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| S2-4 | 02 |  | B | **済（2026-11-14）** |
| S3-1 | 03 | S^U→S は鎖ホモトピー同値 | B | **済（2026-12-22、at:subdivision-term-count）** |
| S3-2 | 03 |  | B | **済（2026-11-14）** |
| S3-3 | 03 | ハワイの耳飾りの H1 は非可算 | C | **済（2026-12-22、at:hawaiian-h1 への参照）** |
| S3-4 | 03 | 局所ホモロジーと向き | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| S3-5 | 03 | 細分の個数と直径 | B | **済（2026-12-22、at:small-chains-homotopy-equivalence）** |
| JB1 | 04 | n=2 のシェーンフリース | C | **済（2026-12-22、mfd:sphere-schoenflies への参照）** |
| JB2 | 04 | アレクサンダーの角付き球面 | C |  |
| JB3 | 04 | アレクサンダー双対性 | C | **済（2026-12-22、at:alexander-duality-general）** |
| JB4 | 04 | 境界の不変性（14 で証明済み）/ JB5 B k>n で D^k→S^n の連続単射はない（数行）/ JB6 D | B | **済（2026-12-22、at:boundary-invariance への参照）** |
| DG1 | 05 | ポアンカレ–ホップ | C | **一部（2026-12-22、—）** |
| DG2 | 05 | 球面上のベクトル場（アダムズ）/ DG3 D | C |  |
| CW1 | 06 | 有限 Δ 複体の実現は有限 CW | B | **済（2026-12-22、at:simplicial-singular-iso（Step 2） への参照）** |
| CW2 | 06 | レンズ空間の胞体構造 | C | **済（2026-12-22、at:lens-cell-structure）** |
| CW3 | 06 | 3 次元レンズ空間の分類 | C | **一部（2026-12-22、ホモトピー分類 at:lens-homotopy-classification。同相分類の必要性は p 素数で捩れの位相不変性（事実）による）** |
| CW4 | 06 | 骨格フィルトレーションのスペクトル系列 | C | **済（2026-12-22、at:serre-homology への参照）** |
| CW5 | 06 | CP^n のハウスドルフ性 | A | **済（2026-11-14）** |
| CT1 | 07 | 判定法の条件 3 | B | **済（2026-11-14）** |
| CT2 | 07 | CW 複体の積と積位相（Dowker）/ CT3 B 1 の分割の hypcheck の例なし | C | **済（2026-12-22、at:cw-k-space, at:two-stars, at:cw-product-not-cw）** |
| CT4 | 07 | CW 複体が距離化可能 ⇔ 局所有限 | C | **済（2026-12-22、at:cw-locally-finite, at:finite-cw-metrizable, at:cw-metrizable-iff-locally-finite）** |
| CT5 | 07 | ハワイの耳飾り | B | **済（2026-11-14）** |
| CT6 | 07 |  | D |  |
| CT7 | 07 |  | D |  |
| SS1 | 09 | 無限 Δ 複体 | B | **済（2026-11-14）** |
| SS2 | 09 | 自由な鎖複体の擬同型は鎖ホモトピー同値 | C | **済（2026-12-22、ha:dc-k-proj-hom への参照）** |
| SS3 | 09 |  | D |  |
| SS4 | 09 | 凸多面体の表面は S^2 | B | **済（2026-12-22、ldt:convex-ball への参照）** |
| SS5 | 09 | 実現と Sing の随伴 | C | **済（2026-12-22、X\）** |
| SS6 | 09 | 半単体的集合で d_μ が分解によらない（一言の理由のみ） | B | 一言の理由のみ（半単体的恒等式の標準形） **済（2026-12-22、at:delta-face-composite）** |
| AP1 | 10 | L0 を細分しない相対版 | C |  |
| AP2 | 10 | CW 対の π_k(X,A)=0 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| AP3 | 10 | 横断性 | C | **済（2026-12-22、mfd:sard, mfd:transversality-homotopy-theorem）** |
| AP4 | 10 |  | D |  |
| SM1 | 11 | 閉多様体で [M,S^n]≅Z | C | **済（2026-12-22、at:ob-hopf-classification, at:poincare-duality, at:uct-cohomology への参照）** |
| SM2 | 11 | 向き付け不可能なら mod 2 | C | **済（2026-12-22、at:local-homology-coefficients, at:nonorientable-top-homology, at:nonorientable-torsion, a）** |
| SM3 | 11 | π_n(S^n)≅Z | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| SM4 | 11 | ホップ写像・π3(S2) | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| SM5 | 11 | ポントリャーギン–トム | C | **済（2026-12-24、at:cob-pontryagin-thom）** |
| SM6 | 11 |  | D | |
| SM7 | 11 | n=1 の箱の移動 | B | **済（2026-12-22、at:box-moving-one）** |
| AX1 | 12 | 一般ホモロジー理論の例 | C |  |
| AX2 | 12 | 有限加法性 | B | **済（2026-11-14）** |
| AX3 | 12 | ブラウンの表現定理 | C |  |
| AX4 | 12 | 1 点の K ホモロジー | C | **済（2026-12-22、at:kt-spheres への参照）** |
| AX5 | 12 | チェックホモロジーの完全性 | C |  |
| AX6 | 12 | 普遍係数定理の分裂が自然でない | B | **済（2026-12-22、at:uct-splitting-not-natural）** |
| AX7 | 12 | コホモロジー版の比較定理 | B | **済（2026-12-22、at:cohomology-theory（定義）, at:cohomology-comparison-theorem）** |
| AX8 | 12 | カントール集合の H0 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| AX9 | 12 |  | D |  |
| UI1 | 13 | ミルナー完全列 | C | **済（2026-12-22、at:milnor-sequence）** |
| UI2 | 13 | 通常のコホモロジーで lim^1 が消える（理由は本文）/ UI3 C 望遠鏡とホモトピー余極限 | B | **済（2026-12-22、at:milnor-sequence, at:cohomology-skeleton-iso, at:cohomology-comparison-infinite, at:coth）** |
| UI4 | 13 | 有限加法性では一意性が保証されない | C | **済（2026-12-22、at:finite-additivity-counterexample）** |
| UI5 | 13 |  | D |  |
| KU1 | 14 | AW 写像とシャッフル写像を θ,ψ に | B | **済（2026-12-22、at:shuffle-map, at:shuffle-chain-map（新しい節 at:sec-ku-shuffle））** |
| KU2 | 14 | プリズム作用素は q=1 のシャッフル写像 | B | **済（2026-12-22、at:prism-is-shuffle）** |
| KU3 | 14 | 非輪状モデルでホモトピー不変性・カップ積 | B | **済（2026-12-22、at:acyclic-homotopy-invariance）** |
| KU4 | 14 | 有限 CW なら AC なし（別ページ候補）/ KU5 C キュネットのスペクトル系列 | B | **済（2026-12-22、at:finite-free-model, at:tensor-free-quasi-iso, at:kunneth-finite-cw（新しい節 at:sec-ku-finite）** |
| KU6 | 14 | E∞ 余代数とスティーンロッド平方 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| KU7 | 14 | χ(X×Y)=χ(X)χ(Y) は有限 CW の積が有限 CW であることに依存 | B | **済（2026-12-22、at:eilenberg-zilber の後の例 4）** |
| MC1 | 15 | まつわり複体が球面・円板なら境界付き多様体 | B | **済（2026-12-22、at:vertex-link-disk-boundary）** |
| MC2 | 15 | 閉曲面の分類（fact、at:three-manifold-complex Step 3 が依存）/ MC3 C 正則 CW 複体の三角形分割 | C | 多様体の系列の mfd:classification-surfaces で証明（別系列。\see で案内） **済（2026-12-22、— への参照）** |
| MC4 | 15 | ダンス帽子は可縮 | B | **済（2026-12-22、at:homotopic-attaching-maps, at:dunce-hat-contractible）** |
| MC5 | 15 | ポアンカレのホモロジー球面 | C | **済（2026-12-22、ldt:poincare-sphere-homology, ldt:binary-icosahedral-perfect）** |
| MC6 | 15 | ΣP は多様体でない | C | **一部（2026-12-22、at:suspension-point-not-manifold）** **（2026-12-22 追記：π₁(P)≠1 は ldt:poincare-sphere-homology で証明済み。ΣP がホモロジー多様体であることは P の三角形分割（事実）に依存）** |
| MC7 | 15 | 二重懸垂定理 | C |  |
| MC8 | 15 | 三角形分割の可能性 | C |  |
| MC9 | 15 | 多様体の CW 構造 | C |  |
| MC10 | 15 | 局所有限な複体への拡張 | B | **済（2026-12-22、at:locally-finite-complex, at:locally-finite-complex-basic, at:locally-finite-complex-mani）** |
| MC11 | 15 |  | D |  |

### 01-foundations/04-set-theory/01-basics（2026-11-14 の見直しで作成）

見直しの担当が拾ったもの。A 区分は 01 の「定義された記号の消去」1 件で、見直しの中で証明した。出典の番号は未確認のものを含む。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| 01-1 | 01 | 健全性・完全性（logic で証明）/ 01-2 A 済 定義された記号の消去 | C | **済（2026-12-22、logic:soundness への参照）** |
| 01-3 | 01 | 保存拡大（Shoenfield）/ 01-4 C NBG・MK | C | **済（2026-12-22、set:nbg-conservative）** |
| 01-5 | 01 | NF（Specker、Jensen、Holmes は未確認）/ 01-6 C 背理法の形式化と Con | D |   **01-6 は済（2026-12-22、logic:consistency-basic）** |
| 01-7 | 01 | コンパクト性定理 | C | **済（2026-12-22、— への参照）** |
| 01-8 | 01 | ZFC で通常の数学 | D |  |
| 02-1 | 02 | ツェルメロの体系と V_{ω+ω} | C | **済（2026-12-22、set:zc-no-omega-plus-omega）** |
| 02-2 | 02 | ウィーナーの順序対 | B | **済（2026-11-14）** |
| 02-3 | 02 | {x,{x,y}} | B | **済（2026-11-14）** |
| 02-4 | 02 | 長さ 2 の有限列と順序対 | B | **済（2026-12-22、set:pair-two-sequence）** |
| 03-1 | 03 | 全射の右逆と AC | C | **済（2026-12-22、set:cohen-basic-properties への参照）** |
| 03-2 | 03 | ZF で R の整列可能性は証明不能 | C | **済（2026-12-22、set:cohen-basic-properties, set:con-zf-not-ac）** |
| 03-3 | 03 | AC の独立性 | C | **済（2026-12-22、set:con-zf-not-ac）** |
| 03-4 | 03 | 後のページで証明（AC の同値形、有限集合の整列）/ 03-5 B Q の整列 | B | **済（2026-12-22、set:finite-set, set:ac-equivalences（本文にすでに \see があった） への参照）** |
| OR1 | 04 | 順序数 ⇔ 推移的集合で元も推移的 | B | **済（2026-11-14）** |
| OR2 | 04 | 同型類は真のクラス | B | **済（2026-11-14）** |
| OR3 | 04 | Z ではこの定理を証明できない（V_{ω+ω}）/ OR4 C 無限公理なしで極限順序数の存在は証明不能 | C | **済（2026-12-22、set:r-lambda-model-zc, set:zc-not-ordinal-type）** |
| OR5 | 04 | ブラリ＝フォルティの歴史 | D |  |
| NN1 | 05 | ペアノ構造の一意性 | B | **済（2026-11-14）** |
| NN2 | 05 | HF は無限公理以外を満たす | C | **済（2026-12-22、set:r-omega-model への参照）** |
| NN3 | 05 | H(ω1) のモデル（^ωω を含まない理由は済） | C | **済（2026-12-22、set:h-kappa-zfc-minus-p への参照）** |
| CR1 | 06 | カントールの標準形（筋のみ、別ページ候補）/ CR2 B 冪の組合せ的な定義（別ページ候補）/ CR3 B 済 ε0 と正規関数の不動点 | B | **済（2026-12-22、set:cantor-normal-form, set:omega-power-absorption, set:cnf-upper-bound, set:cnf）** |
| CR4 | 06 | 置換公理なしの超限再帰 | C | **済（2026-12-22、set:zc-no-omega-plus-omega）** |
| CR5 | 06 | 整礎関係の上の再帰 | C | **済（2026-12-22、set:wf-recursion への参照）** |
| CR6 | 06 | NBG・MK | C | **済（2026-12-22、set:mk-class-recursion）** |
| 07-1 | 07 | 冪集合を使う SB | B | **済（2026-11-14）** |
| 07-2 | 07 | ≈ の同値類は集合でない | B | **済（2026-11-14）** |
| 07-3 | 07 | ZF で P(ω)→ω1 の全射（10 の補足）/ 07-4 C 全射版 SB は ZF で証明不能 | B | **済（2026-12-22、set:zf-surjection-power-omega）** |
| 07-5 | 07 | [0,1] と (0,1) | B | **済（2026-12-22、（例の中で全単射 h の検証））** |
| 07-6 | 07 | 自由群の埋め込み | C | **済（2026-12-22、grp:free-group-universal, grp:schreier-index-formula, grp:free-rank）** |
| 07-7 | 07 | 直観主義で SB から排中律（Pradic–Brown）/ 07-8 C H(ω1) のモデル | C |  |
| 07-9 | 07 | デデキント有限 ⇒ 有限 は可算選択から | B | **済（2026-12-22、set:countable-choice, set:cc-dedekind-finite）** |
| 07-10 | 07 | 07-9 は ZF で証明不能 | C | **済（2026-12-22、set:cohen-basic-properties）** |
| 08-1 | 08 | 全射から単射は ZF で証明不能 | C | **済（2026-12-22、set:cohen-basic-properties）** |
| 08-2 | 08 | 有限集合の冪 | B | **済（2026-12-22、set:power-finite-set）** |
| 08-3 | 08 | 対角化の図式の解説 | C | **済（2026-12-22、logic:fixed-point-combinator, comp:second-recursion-theorem, pt:diagonal-lemma, cat:lawver への参照）** |
| 08-4 | 08 |  | D |  |
| B9-1 | 09 | 結合性・分配性 | B | **済（2026-11-14）** |
| B9-2 | 09 | Γ[κ×κ]=κ | B | **済（2026-11-14）** |
| B9-3 | 09 | タルスキ | B | **済（2026-11-14）** |
| B9-4 | 09 | H(ω1) | C | **済（2026-12-22、set:con-all-countable への参照）** |
| B9-5 | 09 | CH の独立性 | C | **済（2026-12-22、set:con-zfc-gch, set:con-continuum への参照）** |
| B9-6 | 09 | ω1→P(ω) の単射がない ZF のモデル | C |  |
| B9-7 | 09 | sup S=|α|⁺ | B | **済（2026-11-14）** |
| B10-1 | 10 | 2 元集合の族 | C | **一部（2026-12-22、ZFA 版は set:russell-socks。ZF 版はジェック–ソハーの埋め込み定理（未証明）に依存）** |
| B10-2 | 10 | /D ℝ の定義可能な整列・ツェルメロ | C |  |
| B10-3 | 10 | ツォルンの補題の歴史 | D |  |
| B10-4 | 10 | DC との同値 | B | **済（2026-12-22、set:dc-maximal-or-chain）** |
| B10-5 | 10 | テューキーの補題 | B | **済（2026-12-22、set:finite-character, set:tukey）** |
| B10-6 | 10 | チコノフと AC・BPI | C | **一部（2026-12-22、top:tychonoff-hausdorff, top:tychonoff-hausdorff-implies-ul, set:bpi-implies-ul, set:halpe）** **UL ⇒ BPI も済（2026-12-22 追記、set:ul-implies-bpi）。ハルパーン＝レヴィは残る** |
| B10-7 | 10 | 基底の存在 ⇒ AC | C |  |
| B10-8 | 10 | 極大イデアル ⇒ AC | C |  |
| B10-9 | 10 | ゲーデル・コーエン | C | **済（2026-12-22、set:con-zf-not-ac）** |
| B10-10 | 10 | ソロヴェイのモデル | C |  |
| B10-11 | 10 | 分割原理 | D |  |
| B10-12 | 10 | フェファーマン＝レヴィ | C |  |
| B10-13 | 10 | 閉包補題とレーヴェンハイム–スコーレム | C | **済（2026-12-22、model:downward-lowenheim-skolem への参照）** |
| B10-14 | 10 | 後続基数は正則（12 で証明） | C | **済（2026-12-22、set:successor-regular への参照）** |
| CE1 | 11 | ZF で P(ω) の整列可能性は証明できない | C | **済（2026-12-22、set:con-zf-not-ac）** |
| CE2 | 11 | 2^ℵ0=2^ℵ1 の無矛盾性 | C | **済（2026-12-22、set:con-ma-not-ch, set:ma-two-kappa への参照）** |
| CE4 | 11 | CH の独立性 | C | **済（2026-12-22、set:con-continuum への参照）** |
| CE5 | 11 | イーストンの制約以外にない | C | **済（2026-12-22、set:easton-theorem への参照）** |
| CE6 | 11 | 集合の形の GCH は AC を導く（別ページ候補）/ CE8 B 済 強極限基数の形 | B | **済（2026-12-22、set:power-out-of-sum, set:gch-implies-ac）** |
| CF1 | 12 | フェファーマン＝レヴィ、ギティク | C |  |
| CF2 | 12 |  | D |  |
| CF3 | 12 | 到達不能基数の存在は証明不能 | C | **済（2026-12-22 追記、set:inaccessible-set-model, set:inaccessible-not-provable）** |
| CF5 | 12 | L の中で弱到達不能は強到達不能 | C | **済（2026-12-22、set:inaccessible-in-l, set:con-weak-strong-inaccessible, set:con-ma-weakly-inaccessible, s への参照）** |
| KO1 | 13 | ラッセルの靴下 | C | **一部（2026-12-22、ZFA 版は set:russell-socks。ZF 版は未証明）** |
| KO2 | 13 | イーストンの定理（強制法の系列で証明済み）/ KO3 C 2^ℵ0 の可能な値 | C | **済（2026-12-22、set:easton-theorem への参照）** |
| KO4 | 13 | シルバーの定理 | C |  |
| KO5 | 13 | 定常集合版 | C |  |
| KO6 | 13 | マギドール | C |  |
| KO7 | 13 | シェラハ | C |  |

### 01-foundations/01-general-logic/04-modal-logic-cs（2026-11-14 の見直しで作成）

見直しの担当が拾ったもの。A 区分はなかった。計算量の結果と文献の帰属は大半が C・D。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| BS1 | 01 | ゴールドブラット–トマソン | C | **一部（2026-12-22、必要性の向き logic:modal-definable-necessary を証明、十分性は主張のみ）** |
| BS2 | 01 | ファン・ベンセムの特徴付け | C | **済（2026-12-22、logic:van-benthem-characterization, logic:saturated-modal-equivalence, logic:bisimulation-）** |
| BS3 | 01 | ラドナーの定理 | C | **済（2026-12-22、logic:qbf-tree-formula, logic:qbf-tree-formula-size, logic:qbf-tree-formula-correct, logic）** |
| BS4 | 01 | Ladner 1977 | D |  |
| BS5 | 01 | 無限論理での「区別できない ⇔ 双模倣」（別ページ候補）/ BS6 B 済 有界射と余代数の準同型 | B | **済（2026-12-22、logic:infinitary-modal-formula, logic:infinitary-hennessy-milner）** |
| BS7 | 01 | まとめの表の計算量・完全性 | C | **一部（2026-12-22、PDL・LTL の計算量は証明済み）** |
| GE1 | 02 | マッキンゼーの公理は一階で定義できない | C | **済（2026-12-22、logic:mckinsey-not-first-order）** |
| GE2 | 02 | 帰属 | D |  |
| GE3 | 02 | サールクヴィストの定理 | C | **済（2026-12-22、logic:sahlqvist-correspondence, logic:sahlqvist-canonicity）** |
| GE4 | 02 | ギーチ論理の決定可能性の文献 | D |  |
| PD1 | 03 | PDL は EXPTIME 完全 | C | **済（2026-12-22、logic:pdl-exptime-complete）** |
| PD2 | 03 | 帰属 | D |  |
| PD3 | 03 | 強い完全性がない | B | **済（2026-11-14）** |
| PD4 | 03 | [α*]A は最大の解 | B | **済（2026-11-14）** |
| PC1 | 04 | PDL は EXPTIME 完全 | C | **済（2026-12-22、logic:pdl-exptime-complete）** |
| PC2 | 04 | 公理系と完全性の帰属 | D |  |
| LT1 | 05 | LTL は PSPACE 完全 | C | **済（2026-12-22、logic:ltl-pspace-complete）** |
| LT2 | 05 | LTL からビュッヒ・オートマトン | C | **済（2026-12-22、logic:ltl-gba-correct）** |
| LT3 | 05 | 素朴な手続きは二重指数時間 | B | **済（2026-11-14）** |
| LT4 | 05 | 帰属 | D |  |
| LT5 | 05 | ビュッヒ受理条件との関係 | D | **済（2026-12-22、model:buchi-automaton）** |
| CT1 | 06 | CTL は EXPTIME 完全 | C | **済（2026-12-22、logic:ctl-exptime-complete）** |
| CT2 | 06 | 有限モデルの状態数の評価（別ページ候補）/ CT3 B AFGp と同値な CTL の論理式はない（数ページ、別ページ候補）/ CT4 C CTL* は 2EXPTIME 完全 | B | **済（2026-12-22、logic:ctl-model-size）** |
| CT5 | 06 | 帰属 | D |  |
| CT6 | 06 | 直感の説明 | D |  |
| 07-1 | 07 | ラベル付け・BDD の帰属 | D |  |
| 07-2 | 07 | 公平性制約つき CTL のモデル検査は多項式時間（別ページ候補）/ 07-3 C LTL・CTL* のモデル検査は PSPACE 完全 | B | **済（2026-12-22、logic:fair-ctl, logic:fair-eg-fixpoint, logic:fair-ctl-polynomial）** |
| 07-4 | 07 | 入れ子の深さと反復 | C | **済（2026-12-22、logic:page-mu-model-checking への参照）** |
| 07-5 | 07 | 説明 | D |  |
| 08-1 | 08 | Kozen 1983 | D |  |
| 09-1 | 09 | 「無限回 p」を μ 計算で書く | B | **済（2026-11-14）** |
| 09-2 | 09 | CTL* は交代のある μ 計算に翻訳できる | C |  |
| 09-3 | 09 | μX.[a]X は PDL で書けない | C |  |
| 09-4 | 09 | Janin–Walukiewicz | C |  |
| 09-5 | 09 | van Benthem の定理 | C | **済（2026-12-22、logic:van-benthem-characterization）** |
| MCL1 | 10 | コーゼンの公理系の完全性 | C |  |
| MCL2 | 10 | 有限モデル性 | C |  |
| MCL3 | 10 | EXPTIME 完全 | C | **一部（2026-12-22、EXPTIME 困難性のみ）** |
| MCL4 | 10 | 交代の階層 | C |  |
| MCL5 | 10 | Kozen 1983 | D |  |
| MCL6 | 10 | 単純でない A でも規則が導ける（別ページ候補）/ MCL7 B LTL・CTL の帰納規則も同じ形 | B | **済（2026-12-22、logic:kozen-general-rules。同時代入と α 同値の補題を新しいページで証明）** |
| PG1 | 11 | 無限アリーナの位置決定性 | C |  |
| PG2 | 11 | ジーロンカは指数時間 | C |  |
| PG3 | 11 | 準多項式時間（多項式時間は未解決）/ PG4 C 進捗測度 | C |  |
| PG5 | 11 | 勝利領域の不動点の式 | C | **済（2026-12-22、logic:parity-winning-formula, logic:parity-winning-formula-def, logic:parity-winning-formu）** |
| MMC1 | 12 | 無限の遷移系での評価ゲーム | C |  |
| MMC2 | 12 | 素朴なくり返しの計算量 | B | **済（2026-11-14）** |
| MMC3 | 12 | Emerson–Lei | C |  |
| MMC4 | 12 | モデル検査とパリティゲームの帰着 | C | **済（2026-12-22、logic:mu-parity-equivalent, logic:priority-compression）** |
| MMC5 | 12 | 準多項式時間 | C |  |
| MMC6 | 12 | 出典 | D |  |
| HL1 | 13 | (ℕ,0,S) で定義できる部分集合は有限か補有限（別ページ候補）/ HL2 C Wand 1978 | B | **済（2026-12-22、logic:successor-qe）** |
| HL3 | 13 | 出典 | D |  |
| HA1 | 14 | 不完全性定理による別の道 | D |  |
| HD1 | 15 | 全正当性の規則は一般の構造で健全でない | B | **済（2026-11-14）** |
| HD2 | 15 | Harel の算術的完全性 | C |  |
| HD3 | 15 | 一階の動的論理の妥当性は Π¹₁ 完全 | C |  |
| HD4 | 15 | 出典 | D |  |

### 01-foundations/03-computation/02-computability（2026-11-15 の見直しで作成）

見直しの担当が拾ったもの。A 区分（本文が依存していた未証明の主張）は 6 件で、すべて見直しの中で証明した。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| L1 | 01 | LOOP 言語の由来 | D |  |
| L2 | 01 | 計算モデルの同値（04・05・07 で証明）/ L3 B 上限つきは有限記憶 | C | **済（2026-12-22、comp:L-bounded-loop への参照）** |
| L4 | 01 | while を除くと狭くなる（03 で証明）/ L5 C ミンスキー | C | **済（2026-12-22、comp:two-counter への参照）** |
| L6 | 01 | 構造化定理 | C | **済（2026-12-22、comp:rm-to-L, comp:one-while への参照）** |
| L7 | 01 | 小ステップ意味論も同じ | B | **済（2026-12-22、acs:big-small-equivalence, acs:denotation-adequacy（\see） への参照）** |
| L8 | 01 | while は最小不動点 | B | **済（2026-11-15）** |
| L9 | 01 | クリーネの不動点定理 | C | **済（2026-12-22、comp:kleene-fixed-point への参照）** |
| P1 | 02 | Z⁰ で足りる | B | **済（2026-11-15）** |
| P2 | 02 | パラメータのない再帰（初期関数のまま）は真に狭い | B | **済（2026-11-15）** |
| P3 | 02 | 別の対関数 | B | **済（2026-12-22、comp:pairing-alt）** |
| P4 | 02 | Meyer–Ritchie の階層 | C |  |
| P5 | 02 | PA で Σ 定義可能 | C | **済（2026-12-22、pt:primitive-recursive-definable への参照）** |
| P6 | 02 | 自然数対象 | C |  |
| K1 | 03 | 帰属 | D |  |
| K2 | 03 | A(4,y) の塔 | B | **済（2026-11-15）** |
| K3 | 03 | 実行時間の上限 | B | **済（2026-11-15）** |
| K4 | 03 | 対角線論法の別証明（11）/ K5 B 済 グラフは原始再帰的 | C |  |
| K6 | 03 | 高速増加関数 | C |  |
| K7 | 03 | 整礎な再帰 | C |  |
| RF1 | 04 | 関係による最小化 | B | **済（2026-11-15）** |
| RF2 | 04 | クリーネの第一再帰定理 | C | **済（2026-12-22、comp:finite-function-code, comp:recursive-operator, comp:recursive-operator-continuous, co）** |
| RF3 | 04 | ベーム–ヤコピーニ | C | **済（2026-12-22、comp:rm-to-L への参照）** |
| RM1 | 05 | 停止命令 | B | **済（2026-11-15）** |
| RM2 | 05 | 上限つきレジスタ | B | **済（2026-11-15）** |
| RM3 | 05 | ミンスキーの 2 カウンタ（別ページ候補）/ RM4 B RAM（別ページ候補）/ RM5 D 出典 | B | **済（2026-12-22、comp:rmv-multiply, comp:rmv-divide, comp:two-counter）** |
| TM1 | 06 | 有限分岐の木のケーニッヒの補題 | **A** | **済（2026-11-15）** |
| TM2 | 06 | 両側無限テープ・左端の約束 | B | **済（2026-12-22、comp:two-way-tm, comp:two-way-tape）** |
| TM3 | 06 | 合理的な符号化の選び方 | B | **済（2026-12-22、comp:encoding-change）** |
| TM4 | 06 | ゲーデル–エルブラン・ポストの機械との同値性 | C |  |
| TM5 | 06 | Sipser | D |  |
| TC1 | 07 | 出力後の消去 | B | **済（2026-11-15）** |
| TC2 | 07 | ミンスキーの 2 レジスタ機械 | C | **済（2026-12-22、comp:two-counter への参照）** |
| TC3 | 07 | 組合せ子論理 | C |  |
| TC4 | 07 | タグ系・ルール 110 など | C |  |
| TC5 | 07 | プログラミング言語 | C |  |
| TC6 | 07 | 有限オートマトンは完全でない | B | **済（2026-12-22、comp:finite-output-not-complete）** |
| TC7 | 07 | 一進と二進 | B | **済（2026-12-22、comp:binary-representation）** |
| TC8 | 07 | 符号化の計算可能性を外すと | B | **済（2026-12-22、comp:noncomputable-encoding）** |
| TC9 | 07 | ブラムの公理・BSS 機械 | D |  |
| DEC1 | 08 | 符号であるかは決定可能 | B | **済（2026-12-22、comp:tm-code-decidable）** |
| DEC2 | 08 | チョムスキー標準形への変換 | B | **済（2026-12-22、comp:cnf-computable）** |
| DEC4 | 08 | 停止問題から不完全性定理 | C |  |
| DEC6 | 08 | ラッセル・タルスキとの骨格 | D |  |
| RED1 | 09 | ALL_CFG の決定不能性（別ページ候補）/ RED3 C ヒルベルトの第 10 問題 | B | **済（2026-12-22、comp:list-language-cfg, comp:list-complement-cfg, comp:cfg-intersection-undecida）** |
| MR1 | 10 | 左端で左に動かない機械 | **A** | **済（2026-11-15）** |
| MR2 | 10 | 合成の計算可能性 | **A** | **済（2026-11-15）** |
| MR3 | 10 | 空文字列とドミノ | **A** | **済（2026-11-15）** |
| MR4 | 10 | PCP の種類数 | C |  |
| MR5 | 10 | 文脈自由文法の決定不能性（別ページ候補）/ MR6 B 済 HALT と PCP の m 完全性 | C | **済（2026-12-22、comp:cfg-intersection-undecidable への参照）** |
| MR7 | 10 | チューリング還元（後の系列）/ MR8 C 単純集合・フリードバーグ–ムチニク | B | **済（2026-12-22、comp:turing-reduction-basic.2（\see） への参照）** |
| MR9 | 10 | 決定可能な言語の m 次数 | B | **済（2026-11-15）** |
| US1 | 11 | ロジャーズの同型定理 | C | **済（2026-12-22、comp:acceptable-numbering, comp:acceptable-smn, comp:acceptable-to-standard, comp:acceptab）** |
| US2 | 11 | 指数版のライスの定理 | B | **済（2026-12-22、comp:rice-index）** |
| US3 | 11 | 部分関数 h の再帰定理 | B | **済（2026-11-15）** |
| US4 | 11 | 実現可能性トポス | D |  |
| RT1 | 12 | q の計算可能性 | **A** | **済（2026-11-15）** |
| RT2 | 12 | MIN_TM は無限 | **A** | **済（2026-11-15）** |
| RT3 | 12 | 対角化・ローヴェア | C | **済（2026-12-22、cat:lawvere-fixed-point への参照）** |
| RT4 | 12 | フォン・ノイマン | D |  |
| MS1 | 13 | 部分関数のラムダ定義可能性 | C | **済（2026-12-22、logic:partial-computable-lambda, logic:partial-lambda-computable への参照）** |
| MS2 | 13 | タグ系など | C |  |
| MS3 | 13 | 計算量の模倣 | C | **済（2026-12-22、comp:multitape-time への参照）** |

### 05-geometry-topology/01-general-topology/05-advanced-properties（2026-11-15 の見直しで作成）

見直しの担当が拾ったもの。A 区分は 07 の「$\mathbb{Q}$ の順序位相は通常の位相」1 件で、見直しの中で証明した。10 の表の :open:（チコノフ性・第一可算性が完全写像の像に伝わるか）は主張ではないので載せていない。反例の系列の top:sorgenfrey-paracompact は、この系列の top:regular-lindelof-paracompact に依存している（\see で案内）。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| SD1 | 01 | 2^ℕ はストーン空間 | B | **済（2026-11-15）** |
| SD2 | 01 | 分配束でない束の反例 | B | **済（2026-11-15）** |
| SD3 | 01 | 有限ブール代数の超フィルターに AC 不要 | B | **済（2026-11-15）** |
| SD4 | 01 | BPI は AC より真に弱い | C | **一部（2026-12-22、ZF で BPI が証明できないことは set:con-no-ultrafilter。BPI が AC より真に弱いことは未証明）** |
| SD5 | 01 | AC なしで超フィルターのないブール代数・表現定理と BPI | C | **済（2026-12-22、set:feferman-consequences）** |
| SD6 | 01 | 分配束の双対性・ゲルファント–ナイマルク | C | **一部（2026-12-22、fa:commutative-gelfand-naimark, fa:gelfand-ck）** |
| SD7 | 01 | βX を S(P(X)) として（別ページ候補）/ SD8 D 命題論理の完全性との関係 | B | **済（2026-12-22、top:beta-discrete-ultrafilters）** |
| CS1 | 02 | 可算距離空間は完全不連結 | B | **済（2026-11-15）** |
| CS2 | 02 | 2^I の閉集合の連続像 | B | **済（2026-11-15）** |
| CS3 | 02 | 2^I の可算鎖条件 | C | **済（2026-12-22、（補足内））** |
| CS4 | 02 | ハーン–マズルキェヴィチ | C | **済（2026-12-22、top:hahn-mazurkiewicz）** |
| CS6 | 02 | 準成分と連結成分 | B | **済（2026-12-22、top:quasi-component, top:quasi-components-components）** |
| PM1 | 03 | 距離空間の完全像の距離化可能性 | C | **済（2026-12-22、top:perfect-image-metrizable-general）** |
| PM2 | 03 | 完全写像とパラコンパクト性 | B | **済（2026-12-22、top:perfect-locally-finite, top:perfect-paracompact）** |
| PM3 | 03 | 固有写像と一点コンパクト化 | B | **済（2026-12-22、top:proper-one-point）** |
| QP1 | 04 | 完全写像の任意個の積（別ページ候補）/ QP2 C コンパクト生成空間 | B | **済（2026-12-22、top:perfect-ultrafilter, top:perfect-product）** |
| QP3 | 04 | 距離的錐 | B | **済（2026-11-15）** |
| QP4 | 04 | −×Z が左随伴になる条件 | C |  |
| QP5 | 04 | 小山の注意 | D |  |
| CC1 | 05 | 可算コンパクト空間の積の反例 | C | **済（2026-12-22、top:beta-n-many-accumulation, top:novak-terasaka）** |
| CC2 | 05 | 点列コンパクトの可算積 | B | **済（2026-12-22、top:pres-countable-products への参照）** |
| CC3 | 05 | 可算コンパクトな距離空間（筋道のみ）/ CC4 D Mrówka | B | **済（2026-12-22、top:prob-cc-metric）** |
| BN1 | 06 | ポスピシルの定理 | C | **済（2026-12-22、top:independent-family-kappa, top:pospisil）** |
| BN2 | 06 | パロヴィチェンコの定理と独立性 | C |  |
| BN3 | 06 | 独立な族と強制法 | D |  |
| BN4 | 06 | 超フィルターの空間との同一視 | D |  |
| R1 | 07 | ℚ の順序位相は通常の位相 | **A** | **済（2026-11-15）** |
| R2 | 07 | 距離化可能性は外せない | B | **済（2026-11-15）** |
| R3 | 07 | 選択公理は不要 | B | **済（2026-11-15）** |
| R4 | 07 | アレクサンドロフ–ウリゾーンの定理 | C | **済（2026-12-22、top:alexandrov-urysohn-nn, top:irrationals-nn への参照）** |
| M1 | 08 | 台の局所有限性を仮定しない 1 の分割 | C | **済（2026-12-22、top:weak-partition-of-unity, top:weak-partition-sup, top:weak-partition-refinement, top:we）** |
| M2 | 08 | Michael 1953 | D |  |
| S1 | 09 | マイケルの選択定理の逆 | C | **済（2026-12-22、top:ell-one-banach, top:michael-selection-converse）** |
| S2 | 09 | ほかの選択定理 | C |  |
| S3 | 09 | 平方根の多価写像 | B | **済（2026-11-15）** |
| S4 | 09 | バートル–グレイヴス | B | **済（2026-11-15）** |
| S5 | 09 | Michael 1956 | D |  |
| PT1 | 10 | 可算コンパクト空間の直積の反例 | C | **済（2026-12-22、top:novak-terasaka（fact top:fact-countably-compact-product の文と 10 の注 12 を書き換え））** |
| PT2 | 10 | 可算コンパクト×コンパクト | B | **済（2026-12-22、top:countably-compact-times-compact）** |
| PT3 | 10 | HMP | C | **済（2026-12-22、top:fact-hmp）** |
| PT4 | 10 | マイケルの閉写像 | C |  |
| PT5 | 10 | 森田–花井–ストーン | C | **一部（2026-12-22、完全写像の場合 top:perfect-image-metrizable-general。一般の閉写像の形は未証明）** |
| PT6 | 10 | 完全写像とチェック完備 | C | **済（2026-12-22、top:perfect-beta-preimage, top:perfect-cech-complete, top:perfect-complete-metric-image）** |
| PT7 | 10 | 反射的部分圏 | B | **済（2026-11-15）** |
| OC1 | 11 | グリックスバーグ | C |  |
| OC2 | 11 | クラトフスキーの 14 集合定理 | B | **済（2026-12-22、top:kuratowski-14）** |
| IM1 | 12 | 正則だがチコノフでない空間 | C |  |
| IM2 | 12 | エルデシュ空間 | C |  |
| IM3 | 12 | 弱位相・弱 * 位相の距離化可能性 | C |  |

### 01-foundations/03-computation/03-advanced-computability（2026-11-18 の見直しで作成）

見直しの担当が拾ったもの。A 区分はなかった。帰属・年号の一部は記憶によるもので未確認。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| LT1 | 01 | フィッシャー–ラビン・オッペン | D |  |
| LT2 | 01 | プレスブルガーの量化子消去 | C | **済（2026-12-22、model:presburger-qe, model:presburger-complete）** |
| LT3 | 01 | チャーチの定理 | C | **一部（2026-12-22、pt:rosser-church-remark）** |
| LT4 | 01 | タルスキ | C | **済（2026-12-22、model:rcf-complete への参照）** |
| LT5 | 01 | 自動構造の決定可能性 | B | **済（2026-12-22、comp:automatic-structure, comp:automatic-structure-decidable（新しい節 comp:sec-lt-au）** |
| LT6 | 01 | ゲーデル数と文字列の変換 | B | **済（2026-12-22、comp:godel-string-conversion（comp:arithmetic-undecidable の証明と hypcheck から参照））** |
| TR1 | 02 | Σn と有界論理式（n=1 は証明済み） | B | **済（2026-12-22、comp:hierarchy-arithmetic-formulas）** |
| AH1 | 03 | 関数引数つきの算術的関係 | B | **済（2026-12-22、comp:functional-arithmetical-basic（comp:quantifier-absorption の証明の準備からも参照））** |
| AH2 | 03 | 二階算術の ω モデルとの一致 | C | **済（2026-12-22、comp:analytical-second-order-formulas（新しい節 comp:sec-ah-second-order））** |
| AH3 | 03 | ショーンフィールドの木表示 | C | **済（2026-12-22、comp:shoenfield-tree）** |
| AH4 | 03 | Π¹₁-CA₀ と ACA₀ の ω モデル | C | **一部（2026-12-22、comp:hyp-not-pi11ca）** |
| AH5 | 03 | 新井の本の呼び名 | D |  |
| BD1 | 04 | 計算可能順序数はべきで閉じる | B | **済（2026-12-22、comp:computable-ordinal-exponentiation（新しい節 comp:sec-bd-exponentiation））** |
| BD2 | 04 | ε₀ は計算可能 | B | **済（2026-12-22、comp:epsilon0-computable）** |
| BD3 | 04 | ハリソン順序 | C | **済（2026-12-22、comp:harrison-order）** |
| BD4 | 04 | ボールド体の有界性定理 | C | **済（2026-12-22、comp:boldface-boundedness）** |
| BD5 | 04 | 最小の許容順序数 | C |  |
| BD6 | 04 | O の Π¹₁ 完全性 | C | **済（2026-12-22、comp:kleene-o-complete）** |
| PW1 | 05 | ガンディの基底定理 | C | **済（2026-12-22、comp:gandy-basis）** |
| PW2 | 05 | 超算術的な枝のない計算可能な木 | C | **済（2026-12-22、comp:kleene-tree-no-hyp）** |
| PW3 | 05 | ボールド体の対応物 | C | **一部（2026-12-22、ルジンの分離 set:lusin-separation。相対化・余解析的前整列・クラトフスキーの簡約は未証明）** |
| PW4 | 05 | 近藤–アディソンの一様化 | C |  |
| PW5 | 05 | Σ¹₂ の前整列性 | C | **済（2026-12-22、comp:gamma-norm, comp:plus-tree-comparison, comp:pi11-norm-functional, comp:sigma12-prewel）** |
| PW6 | 05 | 第 3 段より上の独立性 | C |  |
| PW7 | 05 | Δ¹₁ 選択の反例 | B | **済（2026-11-18）** |
| HY1 | 06 | O の Π¹₁ 完全性・スペクターの一意性 | C | **済（2026-12-22、comp:spector-uniqueness）** |
| HY2 | 06 | ハリソン順序の擬階層 | C | **一部（2026-12-22、comp:pseudo-hierarchy-not-hyp）** |
| HY3 | 06 | スースリンの定理 | C | **済（2026-12-22、set:suslin-theorem を参照）** |
| HY4 | 06 | スペクター–ガンディ | C | **済（2026-12-22、comp:spector-gandy）** |
| HY5 | 06 | HYP の最小 ω モデル | C | **済（2026-12-22、comp:hyp-least-omega-model）** |
| PT1 | 07 | Σ_n と有界論理式 | C | **済（2026-12-22、comp:hierarchy-arithmetic-formulas（TR1 で証明したもの） への参照）** |
| PT2 | 07 | 相対化されたポストの定理 | B | **済（2026-12-22、comp:relativized-hierarchy, comp:relativized-hierarchy-basic, comp:post-theorem-）** |
| FM1 | 08 | サックスの稠密性定理と無限損傷法 | C |  |
| FM2 | 08 | ポストの問題の史実 | D |  |
| LS1 | 09 | 高集合・low_n の階層 | D |  |
| LS2 | 09 | 低基底定理と WKL₀ の ω モデル | C | **済（2026-12-22、comp:low-wkl-ideal（新しい節 comp:sec-lb-low-ideal））** |
| LS3 | 09 | デッカーの帰属 | D |  |
| CR1 | 10 | 詰め物による単射性 | B | **済（2026-12-22、comp:smn-injective, comp:parametrized-recursion-injective, comp:creative-one-com への参照）** |
| CR2 | 10 | カントール–ベルンシュタインとの類似 | D |  |
| CR3 | 10 | ポストの史実 | D |  |
| RS1 | 11 | クライゼル–ラコンブ–ショーンフィールド | C |  |
| RS2 | 11 | スコット位相との対応 | B | **済（2026-12-22、comp:rice-shapiro-scott）** |
| RS3 | 11 | 計算可能な関数は連続 | C |  |
| IC1 | 12 | REC は Σ₃ 完全 | C |  |
| LB1 | 13 | PA の完全な無矛盾拡大と木の道 | B | **済（2026-11-18）** |
| LB2 | 13 | 相対化された低基底定理 | B | **済（2026-11-18）** |
| LB3 | 13 | ハイパー免疫自由基底定理 | C |  |
| LB4 | 13 | 錐の回避 | C |  |
| LB5 | 13 | 低い ω モデルによる WKL₀≠ACA₀ | C |  |
| DH1 | 14 | 超限のエルショフ階層 | C |  |
| DH2 | 14 | クーパーの定理 | C |  |
| DH3 | 14 | 帰属 | D |  |

### 01-foundations/03-computation/04-complexity（2026-11-18 の見直しで作成）

見直しの担当が拾ったもの。A 区分は 5 件（剰余の計算時間、含意グラフの補題、時間階層定理の単一テープ実装、二つのページのベルトランの仮説への依存）で、すべて証明するか依存をなくした。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| TC1 | 01 | 一本テープで {0^k1^k} を O(n log n) | B | **済（2026-12-22、comp:0k1k-nlogn）** |
| TC2 | 01 | ハートマニス–ヘニー | C |  |
| TC3 | 01 | 計算模型の多項式模倣 | C |  |
| TC4 | 01 | 線形加速定理（別ページ候補）/ TC5 C ヴァリアントの CYK | B | **済（2026-12-22、comp:linear-speedup）** |
| TC6 | 01 | 拡張チャーチ–チューリング | D |  |
| TC7 | 01 | 剰余の計算時間 | **A** | **済（2026-11-18）** |
| NP1 | 02 | P 対 NP | D |  |
| NP2 | 02 | NP=coNP | D |  |
| NP3 | 02 | ラドナー（15 で証明）/ NP4 C ベイカー–ギル–ソロヴェイ（証明済み）/ NP5 C フェイギン | C | **済（2026-12-22、comp:ladner, comp:bgs-equal, comp:bgs-separate への参照）** フェイギン（NP5）は 2026-12-24 に model:fagin で証明。 |
| NP6 | 02 | 2SAT の (⇒) | B | **済（2026-11-18）** |
| NP7 | 02 | CNF の指数的な長さ | B | **済（2026-11-18）** |
| NPC1 | 03 | 3COLOR は NP 完全 | B | **済（2026-12-22、comp:or-gadget, comp:3color-complete）** |
| NPC2 | 03 | HAMPATH は NP 完全（別ページ候補）/ NPC3 D カープの 21 問題 | B | **済（2026-12-22、comp:hampath-complete）** |
| NPC4 | 03 | 最小頂点被覆と二分探索 | B | **済（2026-12-22、comp:min-vc-search）** |
| SP1 | 04 | サヴィッチの構成可能性の仮定 | B | **済（2026-12-22、comp:savitch-general）** |
| SP2 | 04 | f≥log n のサヴィッチ（05 で扱う）/ SP3 B SAT の値を線形領域で | C | **済（2026-12-22、SP3 の部分は 18-more-np-complete で証明）** |
| SP4 | 04 | 2 乗の改善は未解決 | D |  |
| SP5 | 04 | 一般化ゲームの PSPACE 困難性 | C | **済（2026-12-22、comp:geography, comp:geography-complete）** |
| SP6 | 04 | 時間階層（06 で証明）/ SP7 C 交互ゲームの PSPACE 完全性 | C | **済（2026-12-22、comp:time-hierarchy への参照）** |
| LG1 | 05 | 2SAT の含意グラフの (⇒) | **A** | **済（2026-11-18）** |
| LG2 | 05 | NSPACE=coNSPACE の要点 | B | **済（2026-11-18）** |
| LG3 | 05 | クロダ・ラインゴールド・イマーマン–ヴァルディ | C | **済（2026-12-24、イマーマン–ヴァルディは model:immerman-vardi、クロダは comp:kuroda・comp:csl-complement、ラインゴールドは comp:reingold で証明。NL=FO(TC) は model:fmt-tc-nl、SL=L は comp:ustconn-sl-complete を事実として使う系）** |
| LG4 | 05 | L=NL・NL=P は未解決 | D |  |
| HI1 | 06 | 時間階層定理の単一テープ実装 | **A** | **済（2026-11-18）** |
| HI2 | 06 | PH⊆PSPACE | B | **済（2026-11-18）** |
| HI3 | 06 | ギャップ定理・非決定性の時間階層・フューラー・自然な証明と代数化の壁 | C |  |
| PQ1 | 07 | 誤り確率 1/2−1/p(n) | B | **済（2026-11-18）** |
| PQ2 | 07 | BQP の定義の一致・一般のゲート・測定の遅延・ショア・グローヴァー・BBBV・インパリアッツォ–ウィグダーソン・AKS | C | **一部（2026-12-22、acs:grover-success, acs:grover-lower-bound, acs:factoring-reduction）** |
| PQ3 | 07 | 未解決の問題 | D |  |
| CI1 | 08 | ルパノフ・パリティと AC⁰・ラズボロフ・カープ–リプトン | C | **一部（2026-12-22、ルパノフ型の上界 comp:lupanov-upper-bound。パリティと AC⁰ は未証明）** |
| CI2 | 08 | NP⊄P/poly は未解決 | D |  |
| ALT1 | 09 | 有限分岐で枝が有限な木 | B | **済（2026-11-18）** |
| ALT2 | 09 | PH=PSPACE なら崩壊 | B | **済（2026-11-18）** |
| ALT3 | 09 | PH=PSPACE は未解決 | D |  |
| IP1 | 10 | ベルトランの仮説の置き換え | **A** | **済（2026-11-18）** |
| IP2 | 10 | IP の誤りの縮小 | B | **済（2026-12-22、comp:ip-amplification）** |
| IP3 | 10 | プラットの証明書 | C | **済（2026-12-22、comp:lucas-test, comp:pratt-table, comp:pratt-sound-complete, comp:primes-in-np）** |
| IP4 | 10 | ゴールドワッサー–シプサー | C |  |
| IP5 | 10 | MIP=NEXP | C |  |
| IP6 | 10 | PCP 定理との関係 | D |  |
| IP7 | 10 | 任意の検証者に対するゼロ知識 | C |  |
| PAR1 | 11 | NC と対数領域還元 | B | **済（2026-11-18）** |
| PAR2 | 11 | 問題 PATH の一様性 | B | **済（2026-11-18）** |
| PAR3 | 11 | DLOGTIME 一様性 | C |  |
| PAR4 | 11 | P 完全な問題 | C |  |
| PAR5 | 11 | 割り算と行列式は NC | C |  |
| PAR6 | 11 | NC=P は未解決 | D |  |
| AC1 | 12 | MAX-CUT の NP 完全性 | C | **済（2026-12-22、comp:nae3sat, comp:nae3sat-complete, comp:maxcut-complete）** |
| AC2 | 12 | 重み付き局所探索 | D |  |
| AC3 | 12 | mult の候補性 | D |  |
| AC4 | 12 | 一方向関数から共通鍵暗号 | C |  |
| AC5 | 12 | RSA の鍵生成 | C | **済（2026-12-22、comp:erdos-prime-interval, comp:n-bit-primes, comp:coprime-proportion, comp:modular-invers）** |
| AC6 | 12 | 近似困難性 | C |  |
| AC7 | 12 | HILL | C |  |
| AC8 | 12 | P≠NP と一方向関数 | D |  |
| AC9 | 12 | NP⊆BPP なら一方向関数はない | B | **済（2026-11-18）** |
| AC10 | 12 | シャノン・ケーニヒ | C | **済（2026-12-22、K\）** |
| PB1 | 13 | ベルトランの仮説（本文は依存しなくなった。補足の有限体版の注記のみ。別ページ候補）/ PB2 C 非証人は 1/4 以下（ラビン、モニエ）/ PB3 C AKS | B | **済（2026-12-22、comp:prime-in-square-range（ベルトランの仮説の代わりに、10 ページの既存の補題「N と N² の間の素数」で足りることを示し、参照に への参照）** |
| PB4 | 13 | 分岐プログラムの同値性は coNP 完全 | B | **済（2026-11-18）** |
| PB5 | 13 | L は分岐プログラムで模倣できる | B | **済（2026-11-18）** |
| PB6 | 13 | 多重線形の表示の一意性 | B | **済（2026-11-18）** |
| KL1 | 14 | PH=ZPP^NP | C |  |
| KL2 | 14 | メイヤーの定理 | C |  |
| KL3 | 14 | 真の階層かは未解決 | D |  |
| LD1 | 15 | 多項式時間次数の稠密性 | C |  |
| LD2 | 15 | NP 中間の候補 | D |  |
| LD3 | 15 | 問題の解答の「細部は省略」 | B | **済（2026-12-22、comp:prob-ld-many）** |
| BP1 | 16 | インパリアッツォ–ウィグダーソン | C |  |
| BP2 | 16 | 素数判定が P | D |  |

### 02-algebra/03-commutative-algebra/02-commutative-algebra（2026-11-18 の見直しで作成）

（2026-11-20 の再編：U10・U11 の 2 ページは付値環・デデキント環の系列 04-integral-domains の 03・04 へ移り、U12・U13 は 10・11 になった。）

（2026-11-20 の再々編：この系列は 4 系列に分かれた。01・02・04 → 局所化とネーター環（02-localization-noetherian）の 01・02・03、03・05 → 整拡大と付値環（03-integral-valuation）の 01・02、06〜09 → 完備化と次元論（04-completion-dimension）の 01〜04、10・11 → デデキント環と整域の分類（05-dedekind-domains）の 07・08。下の表の「ページ」は旧番号のまま。）

見直しの担当が拾ったもの。A 区分は 3 件（Supp と Ass の極小元、体でない PID は 1 次元、dim ℤ=1）で、すべて証明した。この系列と整域の系列（ring-domains）は互いの結果を参照している（前から。未整理）。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| LP1 | 01 | 有限表示で局所自由なら射影的 | B | **済（2026-12-22、ring:fp-locally-free-projective）** |
| LP2 | 01 | 階数は局所定数 | B | **済（2026-12-22、ring:projective-rank-locally-constant）** |
| LP3 | 01 | セール–スワン | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| LP4 | 01 | 局所環上の有限生成平坦加群は自由 | B | **済（2026-11-18）** |
| LP5 | 01 | ∏F₂ の反例 | B | **済（2026-12-22、ring:locally-free-not-projective）** |
| LP6 | 01 | デデキント環の局所自由で自由でないイデアル | B | **済（2026-12-22、ring:z-sqrt-minus-5-dedekind への参照）** |
| LP7 | 01 | 長さ有限なら単射な自己準同型は同型 | B | **済（2026-12-22、ring:length-consequences.1）** |
| NA1 | 02 | ジョルダン–ヘルダー（08 で証明）/ NA2 B ℓ(A) の解釈 | B | **済（2026-12-22、ring:length-properties への参照）** |
| NA3 | 02 | 定義を変えれば DC 不要 | B | **済（2026-12-22、ring:hilbert-basis（hypcheck））** |
| IE1 | 03 | Z[√5] の正規化 | B | **済（2026-12-22、nt:quadratic-integers への参照）** |
| IE2 | 03 | K[t²,t³] の表示 | B | **済（2026-12-22、ring:cusp-ring.2）** |
| IE3 | 03 | K[t²,t³] の正規化 | B | **済（2026-12-22、ring:cusp-ring.3）** |
| IE4 | 03 | 正規性の定義の慣習 | D |  |
| IE5 | 03 | グラウエルト–レンメルト | C |  |
| IE6 | 03 | 整拡大の次元（08 で証明）/ IE7 C 次元＝超越次数 | B | **済（2026-12-22、ring:integral-dimension への参照）** |
| IE8 | 03 | 幾何的な意味 | D |  |
| IE9 | 03 | Z_(5)[i] の極大イデアル | B | **済（2026-12-22、ring:integral-transfer の後の例（無題の example））** |
| IE10 | 03 | Z[√-3] は正規でない | B | **済（2026-12-22、同上の例の 5）** |
| IE11 | 03 | 下降定理の下で高さが等しい | B | **済（2026-12-22、「素イデアルの対応のまとめ」の remark）** |
| PD1 | 04 | Supp と Ass の極小元 | **A** | **済（2026-11-18）** |
| PD2 | 04 | 極小成分の一意性 | B | **済（2026-11-18）** |
| PD3 | 04 | コーシー・ラグランジュ（群論）/ PD4 D グレブナー基底による準素分解 | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| NS1 | 05 | 無限体なら一次の変数変換で済む | B | **済（2026-12-22、ring:noether-normalization-linear）** |
| NS2 | 05 | 正規化の d と次元 | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| NS3 | 05 | Spec とザリスキー位相 | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| NS4 | 05 | イデアル所属問題・有効零点定理・ブッフベルガー | D | **一部（2026-12-23、所属判定とブッフベルガーのアルゴリズムは ring:page-buchberger。有効零点定理は残る）** |
| FI1 | 06 | 随伴次数環の積・gr と A*/IA* | B | **済（2026-12-22、ring:associated-graded-basic）** |
| FI2 | 06 | 結節点の例の gr | B | **済（2026-12-22、ring:gr-hypersurface）** |
| FI3 | 06 | リース代数とブローアップ | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| FI4 | 06 | 正則 ⇔ gr が多項式環 | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| CM1 | 07 | Z_p の展開 | B | **済（2026-11-18）** |
| CM2 | 07 | Z_p は非可算 | B | **済（2026-11-18）** |
| CM3 | 07 | k[x] の完備化と多変数（概略）/ CM4 B ヘンゼルの補題（別ページ候補）/ CM5 C コーエンの構造定理 | B | **済（2026-12-22、ring:completion-examples.2）**。CM5（コーエンの構造定理）は一部：剰余体が完全な場合のみ（2026-12-24、ring:coefficient-ring, ring:mixed-dvr-structure）、一般の場合は残る |
| CM6 | 07 | 出典 | D |  |
| DT1 | 08 | 体でない PID は 1 次元 | **A** | **済（2026-11-18）** |
| DT2 | 08 | デデキント環・DVR は 1 次元 | B | **済（2026-12-22、ring:krull-dimension の後の例 2）** |
| DT3 | 08 | 有理数冪の環の素イデアル | B | **済（2026-12-22、同じ例の 4）** |
| DT4 | 08 | 冪級数環の基底 | B | **済（2026-12-22、ring:gr-hypersurface.1）** |
| DT5 | 08 | 多項式環の次元の別証明 | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| PI1 | 09 | dim Z=1 | **A** | **済（2026-11-18）** |
| PI2 | 09 | k[x,y,z,w]/(xy−zw) | B | **済（2026-12-22、ring:xy-zw-ring）** |
| PI3 | 09 | xy=zw の二通りの分解 | B | **済（2026-12-22、ring:xy-zw-ring.3）** |
| PI4 | 09 | ザイデンバーグ | C |  |
| PI5 | 09 | 鎖状性 | C |  |
| PI6 | 09 | 永田の例 | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| U10-1 | 10 | 永田の例 | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| U10-2 | 10 | 有限次の分解体は AC なし | B | **済（2026-11-18）** |
| U10-3 | 10 | イデアル類群など | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| U11-1 | 11 | 一意分解環はクルル整域 | B | **済（2026-12-22、ring:krull-domain, ring:ufd-krull）** |
| U11-2 | 11 | 因子類群 | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| U11-3 | 11 | 素イデアル分解と分岐 | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| U12-1 | 12 | 平坦な拡大での Hom・零化イデアル | B | **済（2026-11-18）** |
| U12-2 | 12 | 有限表示加群はコンパクト対象 | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| U12-3 | 12 | 左随伴と余極限 | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| U13-1 | 13 | Z[√-5] | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |
| U13-2 | 13 | 局所自由かつ有限表示なら射影的 | C | **済（2026-12-22、既に参照あり（以前の作業。本文に未証明の文が残っていない） への参照）** |

### 01-foundations/06-category-theory/01-basics（2026-11-19 の見直しで作成）

見直しの担当が拾ったもの。A 区分はなかった。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| CA1 | 01 | 基本亜群 | C | **済（2026-12-22、at:path-groupoid への参照）** |
| CA2 | 01 | hTop の射 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| CA3 | 01 | Grp などが大きく局所小 | B | **済（2026-12-22、cat:structured-sets-size）** |
| CA4 | 01 | ETCS・メタ圏 | D |  |
| CF1 | 02 | 特異ホモロジーの関手性 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| CF2 | 02 | 有限次元で ι_V が同型 | B | **済（2026-12-22、（例の中。新ラベルなし））** |
| CF3 | 02 | det の乗法性 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** **済（2026-12-22 追記、set:inaccessible-set-model, set:inaccessible-not-provable）** |
| CF4 | 02 | 充満忠実かつ本質的全射なら圏同値（後で証明済み）/ CF5 B 分裂エピと選択公理 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| CX1 | 03 | 2 圏と Cat | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| CX2 | 03 | Cat はデカルト閉 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| CX3 | 03 | Cat の積は積圏 | B | **済（2026-12-22、cat:sec-lim-duality の例）** |
| CQ1 | 04 | 自由群の存在 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| CQ2 | 04 | 自由群の正規形 | C | **済（2026-12-22、grp:free-group への参照）** |
| CQ3 | 04 | 自由圏の普遍性と随伴 | B | **済（2026-12-22、cat:free-constructions-adjoint.3）** |
| CQ4 | 04 | ホモトピー・Z/2・余等化子 | B | **済（2026-11-19）** |
| CY1 | 05 | 線形写像の延長 | B | **済（2026-12-22、cat:universal-arrow の例 1）** |
| CY2 | 05 | 商体への延長（証明済み）/ CY3 B Top→Set の表現 | B | **（CY3 の B 部分は済、2026-12-22）** |
| CY4 | 05 | 局所小でない場合 | B | **済（2026-12-22、cat:yoneda-lemma の hypcheck）** |
| CY5 | 05 | 稠密性 | C | **済（2026-12-22、cat:presheaf-colimit-representables への参照）** |
| CY6 | 05 | 豊穣圏の米田 | C | **済（2026-12-22、cat:enriched-yoneda への参照）** |
| CY7 | 05 | 関手の点 | D |  |
| CL1 | 06 | Grp の余積 | C | **済（2026-12-22、at:amalgam-universal への参照）** |
| CL2 | 06 | Top の極限・余極限 | B | **済（2026-12-22、cat:top-complete への参照）** |
| CL3 | 06 | 具体的な極限 | B | **済（2026-12-22、cat:concrete-limits）** |
| CL4 | 06 | 双対原理 | B | **済（2026-12-22、cat:colimit-as-limit）** |
| CL5 | 06 | Fin は完備でない | B | **済（2026-11-19）** |
| AJ1 | 07 | 自由群の存在（後で証明）/ AJ2 B 自由線形空間などの左随伴 | C | **（AJ2 の B 部分は済、2026-12-22）** **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| AJ3 | 07 | 代数系の忘却関手の左随伴 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| EQ1 | 08 | 完備化とストーン–チェックが反射 | C | **済（2026-12-22、top:completion-exists, top:uniform-extension, top:stone-cech-functor, cat:sheafification-p への参照）** |
| EQ2 | 08 | ポントリャーギン・ゲルファント–ナイマルク | C | **一部（2026-12-22、four:pd-duality, fa:commutative-gelfand-naimark, fa:gelfand-ck）** |
| EQ3 | 08 | 有限次元線形空間の骨格 | B | **済（2026-12-22、cat:skeleton-equivalent の例 2）** |
| EQ4 | 08 | 層化 | C | **済（2026-12-22、top:completion-exists, top:uniform-extension, top:stone-cech-functor, cat:sheafification-p への参照）** |
| EQ5 | 08 | T0 化 | B | **済（2026-12-22、cat:prob-adt-kolmogorov への参照）** |
| EQ6 | 08 | AC なしの擬逆 | C | **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| AL1 | 09 | 自由積は Grp の余積 | C | **済（2026-12-22、at:amalgam-universal への参照）** |
| AL2 | 09 | Z*Z の例 | B | **済（2026-12-22、cat:adjoints-preserve-limits の後の例 3）** |
| AL3 | 09 | 有限極限とフィルター余極限の交換 | C | **済（2026-12-22、cat:filtered-finite-interchange への参照）** |
| AFT1 | 10 | 完備ブール代数に自由対象はない | C |  |
| AFT2 | 10 | 有限項の多様体の自由代数 | B | **済（2026-12-22、cat:variety-complete, cat:free-algebra）** |
| AFT3 | 10 | テンソル積 | B | **済（2026-12-22、cat:tensor-product-existence）** |
| AFT4 | 10 | Ring の完備性 | B | **済（2026-12-22、cat:ring-module-complete）** |
| ADT1 | 11 | 局所連結空間で C⊣D | B | **済（2026-12-22、cat:components-left-adjoint）** |
| ADT2 | 11 | 位相的関手 | C |  |
| ADT3 | 11 | U は極限を創出しない | B | **済（2026-12-22、cat:top-not-create-limits）** |
| SAFT1 | 12 | 双対の SAFT | B | **済（2026-12-22、cat:adjunction-opposite, cat:dual-saft）** |
| SAFT2 | 12 | ワットの定理 | C |  |
| SAFT3 | 12 | Q/Z は余生成対象 | B | **済（2026-12-22、ha:injective-divisible, ha:prob-in-cogenerator への参照）** |
| SAFT4 | 12 | 古典的な SAFT | D |  |
| SAFT5 | 12 | チコノフと超フィルター補題 | D |  |

### 01-foundations/06-category-theory/02-monoidal-categories（2026-11-20 の見直しで作成）

見直しの担当が拾ったもの。A 区分は 1 件（SX1）で、本文で証明した。06 の厳密化定理が依存する多変数のコヒーレンス（MO2）は、06 の注意で 01 の証明が文字ごとに別の対象を入れても成り立つことを論証している。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| SX1 | 03 | 単体的対象の生成と関係：Δ の表示を Δ₊ に制限してよい | A | 済（2026-11-20、本文で証明） |
| MO1 | 01 | λ_e＝ϱ_e が他の公理から従う | B | 済（2026-11-20） |
| MO2 | 01 | 多変数のコヒーレンス | B | 06 の注意 cat:multivariable-coherence で論証 **済（2026-12-22、cat:coherence-alternative-proof への参照）** |
| MO5 | 01 | ニューマンの補題 | C | **済（2026-12-22、cat:newman-lemma（ほか cat:termination-consequences, cat:unique-normal-form, cat:newman-count への参照）** |
| MO6 | 01 | 結合多面体 | C |  |
| MO7 | 01 | イズベル・ケリーへの帰属 | D |  |
| MA1 | 02 | Top で X×− が余積を保つ | B | 済（2026-11-20） |
| MA2 | 02 | テンソルと Hom の随伴 | C | **済（2026-12-22、ha:tensor-hom-adjunction への参照）** |
| MA3 | 02 | 余等化子による b□_c a の構成（Mac Lane VII.4 演習 6） | B | **済（2026-12-22、cat:action-tensor-product, cat:action-tensor-properties）** |
| MA4 | 02 | モナドの代数を作用とみること | B | **済（2026-12-22、cat:actions-as-algebras）** |
| MA5 | 02 | 表の対応 | B | **済（2026-12-22、cat:monoid-table-correspondence）** |
| SX2 | 03 | 特異単体的集合 | B | **済（2026-12-22、cat:singular-nerve.1）** |
| SX3 | 03 | 神経 | B | **済（2026-12-22、cat:singular-nerve.2）** |
| SX4 | 03 | 特異・胞体ホモロジー | C | **済（2026-12-22、at:singular-homology, at:cellular-singular への参照）** |
| SX5 | 03 | 棒の構成 | C | **済（2026-12-22、cat:comonad-simplicial, cat:bar-resolution-exact への参照）** |
| SX6 | 03 | Δ の四つの顔（Mac Lane VII.5） | B | **済（2026-12-22、cat:delta-four-faces）** |
| CC1 | 04 | カリー＝ハワード対応・ラムダ計算の解釈・ランベック対応 | C | **済（2026-12-22、logic:page-curry-howard ほか への参照）** |
| CC2 | 04 | 前層の圏はデカルト閉でトポス | C | トポスの系列で証明（\see） **済（2026-12-22、既に証明済み（参照に替えた。台帳どおり） への参照）** |
| CC3 | 04 | 開集合の束はハイティング代数 | B | 済（2026-11-20） |
| CC4 | 04 | ブール代数は ¬p∨q でハイティング代数 | B | **済（2026-12-22、cat:boolean-heyting）** |
| CC5 | 04 | 点全射をエピ射に弱めると結論が成り立たない例 | B | 済（2026-11-20） |
| CC6 | 04 | 反射的対象の自己射は不動点をもつ・Set では一点集合だけ | B | 済（2026-11-20） |
| CC7 | 04 | スコットの領域に D≅D^D となる対象がある | C |  |
| CC8 | 04 | 再帰定理との対応（比喩） | C |  |
| CC9 | 04 | ローヴェア・ヤノフスキーの歴史 | D |  |
| CL1 | 05 | 対称モノイダル圏のコヒーレンス | C | 07 で証明（\see） **済（2026-12-22、既に証明済み（参照に替えた。台帳どおり） への参照）** |
| CL2 | 05 | Top はデカルト閉でない（q×1_Q が商写像でない） | C | **済（2026-12-22、top:product-quotient-counterexample への参照）** |
| CL3 | 05 | Y が局所コンパクト・ハウスドルフなら Cop(Y,−) は −×Y の右随伴 | C | **済（2026-12-22、top:exponential-bijective, top:whitehead-product への参照）** |
| CL4 | 05 | 豊穣圏論（Kelly 1982）・Mac Lane の言葉・CGHaus の範囲 | D |  |
| MF1 | 06 | Mac Lane XI §3 定理 2（厳密化からコヒーレンス） | B | **済（2026-12-22、cat:coherence-from-strictification, cat:coherence-alternative-proof）** |
| MF2 | 06 | Mac Lane XI §3 演習 3（ケイリー埋め込みによる厳密化） | B | **済（2026-12-22、cat:linear-endofunctors-strict, cat:cayley-strictification）** |
| MF3 | 06 | 双圏の厳密化（Mac Lane–Paré 1985）、トライカテゴリーとグレイ圏（Gordon–Power–Street 1995） | C |  |
| SC1 | 07 | 置換の圏は自由な厳密対称モノイダル圏 | B | 済（2026-11-20、cat:permutation-category-free） |
| SC2 | 07 | コクセターの定理 | C |  |
| SC3 | 07 | コシュルの符号規則の役割・Mac Lane の資料の注 | D |  |
| BR1 | 08 | Mac Lane XI §5 定理 1（強い組紐モノイダル関手の圏が M と同値） | B | 本文は使わない。別ページ候補 **済（2026-12-22、cat:monoidal-transformation-calculus, cat:braid-category-free-nonstrict）** |
| BR2 | 08 | アルティンの定理（幾何的な組紐と表示） | C |  |
| BR3 | 08 | 配置空間の基本群（Fox–Neuwirth 1962 とされる） | C |  |
| BR4 | 08 | リボン圏のコヒーレンス（Shum 1994 とされる） | C |  |
| BR5 | 08 | E_n 代数との対応 | C |  |
| BR6 | 08 | Mac Lane の B_n の定義 | D |  |
| DA1 | 09 | U の緩い構造と F の余モノイダル構造の一対一、F が強 ⇔ 単位・余単位がモノイダル | B | **済（2026-12-22、cat:oplax-monoidal-functor, cat:monoidal-mates, cat:monoidal-adjunction）** |
| DA2 | 09 | 強モナド・モノイダル・モナドでも同様 | D |  |
| DA3 | 09 | 資料：ケリーのドクトリン的随伴 | D |  |
| LW1 | 10 | 一般の閉圏での豊穣米田の補題 | C | **一部（2026-12-22、cat:enriched-yoneda）** |
| LW2 | 10 | 距離空間のコーシー完備化＝豊穣圏のコーシー完備化 | C |  |
| LW3 | 10 | ハウスドルフ距離の豊穣圏論的な理解 | C |  |
| LW4 | 10 | Lawvere 1973 の観点 | D |  |
| SM0 | 11 | 自己豊穣化の結合律・単位律 | B | 済（2026-11-20） |
| SM1 | 11 | 鎖複体の圏は対称モノイダル閉 | B | **済（2026-12-22、cat:chain-tensor-hom, cat:chain-complex-closed）** |
| SM2 | 11 | 体上の鎖複体で双対化可能 ⇔ 全体として有限次元、次元＝オイラー標数 | B | **済（2026-12-22、cat:chain-complex-dualizable）** |
| SM3 | 11 | 双閉圏・* 自律圏 | D |  |
| SM4 | 11 | ストリング図式 | C | **一部（2026-12-22、cat:interchange-invariance）** |
| SM5 | 11 | 2 次元の位相的場の理論 ⇔ 可換フロベニウス代数 | C |  |
| SM6 | 11 | 有限次元表現の圏で双対表現が双対、トレースがベクトル空間のトレース | B | 短い。次の機会に証明してよい **済（2026-12-22、cat:representation-duals）** |

### 05-geometry-topology/01-general-topology/06-metric-spaces（2026-11-25 の見直しで作成）

見直しの担当が拾ったもの。A 区分は 1 件（ND6）で、本文で証明した。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| MS1 | 01 | エーデルシュタインの定理 | B | 済（2026-11-20、補足に証明） |
| MS2 | 01 | 完備化は完備距離空間の部分圏への反射 | B | 済（2026-11-20） |
| MS3 | 01 | コーシー列の同値類による完備化も同じものを与える | B | **済（2026-12-22、top:completion-cauchy-sequences）** |
| MS4 | 01 | 部分空間が完備距離化可能 ⇔ G_δ | B | 05 で証明（\see） **済（2026-12-22、top:gdelta-characterization への参照）** |
| MS5 | 01 | 縮小写像の定理がピカール–リンデレーフ・陰関数定理に使われる | C | 他系列 **済（2026-12-22、既に参照あり（FR3 は meas:moran-hutchinson） への参照）** |
| MS6 | 01 | Lawvere（1973）：完備化はコーシー完備化 | D |  |
| BA1 | 02 | ベール空間の開部分空間はベール空間 | B | 済（2026-11-20） |
| BA2 | 02 | オスグッドの定理は ℚ では成り立たない | B | 済（2026-11-20、反例） |
| BA3 | 02 | ベール空間の直積はベール空間とは限らない（Oxtoby 1961 に始まる） | C |  |
| BA4 | 02 | ZF 上「完備距離空間はベール」⇒ DC（Blair 1977） | C | 逆向きは本文で証明 **済（2026-12-22、top:first-difference-metric, top:first-difference-complete, top:baire-implies-dc, top:bair）** |
| BA5 | 02 | 一様有界性原理・開写像定理・閉グラフ定理 | C | 関数解析で証明済み（\see） **済（2026-12-22、既に参照あり（FR3 は meas:moran-hutchinson） への参照）** |
| BA6 | 02 | マーティンの公理・強制法との類比 | D |  |
| CP1 | 03 | アスコリ–アルツェラの定理 | C | **済（2026-12-22、top:ascoli への参照）** |
| CP2 | 03 | 全有界な距離空間の完備化はコンパクト | B | 済（2026-11-20） |
| CP3 | 03 | 選択公理なしでコンパクトと点列コンパクトが一致しないモデル | D |  |
| MZ1 | 04 | ビングの距離化定理 | C | **済（2026-12-22、top:discrete-family, top:sigma-discrete-refinement, top:bing-metrization）** |
| MZ2 | 04 | スミルノフの距離化定理 | C | 別ページ候補 **済（2026-12-22、top:smirnov-metrization）** |
| MZ3 | 04 | 距離化定理の同値形・ストーンの定理の証明の出典（Engelking、Rudin 1969） | D |  |
| CM1 | 05 | 無理数 ≅ ℕ^ℕ を連分数展開で与える | B | 別ページ候補（09 の BN4 と同じ） **済（2026-12-22、top:irrationals-continued-fraction）** |
| CM2 | 05 | ポーランド空間が記述集合論の舞台 | D |  |
| CM4 | 05 | 完備距離化可能性は可算直積で保たれる | B | 済（2026-11-20） |
| CM5 | 05 | 完備距離化可能性は商で保たれない | B | 補足から外した（連続像の場合だけ残した） **済（2026-12-22、（補足の中。ラベルなし））** |
| NS3 | 06 | 離散族 ⇔ 局所有限で閉包が互いに素 | B | 済（2026-11-20） |
| ND1 | 07 | 右（左）微分係数が有限にならない連続関数の集合は剰余集合 | B | 済（2026-11-20） |
| ND2 | 07 | ベシコビッチの関数の集合は第一類（サックス） | C |  |
| ND3 | 07 | ワイエルシュトラスの関数は至るところ微分不可能・ハーディの改良 | C | **一部（2026-12-22、ワイエルシュトラスの元の条件 06-metric-spaces/14。ハーディの改良は未証明）** |
| ND4 | 07 | 単調関数はほとんど至るところ微分可能 | C | 他系列で証明済み（\see） **済（2026-12-22、既に参照あり（FR3 は meas:moran-hutchinson） への参照）** |
| ND6 | 07 | 第一類集合の部分集合は第一類 | A | 済（2026-11-20、本文） |
| DG1 | 08 | 値域を局所凸空間にしても成り立つ | B | 方針は本文にある **済（2026-12-22、top:dugundji-locally-convex）** |
| DG2 | 08 | 正規空間では線形拡張作用素は一般に存在しない | C | フィリップスの定理への帰着は本文 **済（2026-12-22、top:beta-n-ell-infinity, top:no-linear-extension-beta-n）** |
| DG3 | 08 | フィリップスの定理（c₀ は ℓ^∞ で補完可能でない） | C | **済（2026-12-22、top:complemented-subspace, top:cantor-ad-family, top:countable-finite-not-cantor, top:whit）** |
| DG4 | 08 | 局所凸でない空間への拡張・AE/ANR 理論・出典 | D |  |
| BN1 | 09 | 零次元ハウスドルフ空間は完全不連結 | B | 済（2026-11-20） |
| BN2 | 09 | ポーランド空間の連続な単射像はボレル（ルジン–ススリン） | C | **済（2026-12-22、set:lusin-souslin への参照）** |
| BN3 | 09 | 解析的階層はその実効版 | D |  |
| BN4 | 09 | 連分数展開による無理数 ≅ ℕ^ℕ | B | 別ページ候補 **済（2026-12-22、top:irrationals-continued-fraction）** |
| BN5 | 09 | ℕ^ℕ×ℕ^ℕ ≅ ℕ^ℕ の同相写像 | B | 済（2026-11-20） |
| CK1 | 10 | チェック完備なパラコンパクト空間・可算直積（Engelking §3.9 とされる） | C | **済（2026-12-22、top:cech-complete-countable-product）** |
| CK2 | 10 | [0,1]^ℝ は第一可算でない | B | 済（2026-11-20） |
| CK3 | 10 | 局所コンパクトなら剰余はコンパクト、F_σ ⇔ 剰余が可算個のコンパクト集合の和 | B | 済（2026-11-20） |
| HY1 | 11 | CB(X) でヴィートリス位相とハウスドルフ距離の位相が一致しない | B | 済（2026-11-20） |
| HY2 | 11 | ブラシュケの選択定理（極限が凸） | B | 済（2026-11-20） |
| HY3 | 11 | カーティス–シャウリの定理 | C |  |
| HY4 | 11 | 𝒦 は距離空間の圏の上のモナド | B | 済（2026-11-20） |
| HY5 | 11 | ヴィートリス・モナド | D |  |
| FR1 | 12 | 可算個の縮小写像の反復関数系 | C | 和集合が閉でない例は本文 **済（2026-12-22、top:countable-ifs）** |
| FR2 | 12 | コンパクト X で ⋂F^n(X) は不変集合 | B | 済（2026-11-20） |
| FR3 | 12 | 開集合条件のもとで相似次元＝ハウスドルフ次元（モラン、ハッチンソン） | C | **済（2026-12-22、既に参照あり（FR3 は meas:moran-hutchinson） への参照）** |
| FR4 | 12 | F は φ のクライスリ拡張 | B | 済（2026-11-20） |

### 04-analysis/01-real-analysis/03-multivariable-calculus（2026-11-26 の見直しで作成）

見直しの担当が拾ったもの。A 区分は 5 件（FU1、CV1、DF1、DF2、LI1）で、すべて本文で証明した。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| MV1 | 01 | ‖A‖ は AᵀA の最大固有値の平方根 | B | **済（2026-12-22、calc:operator-norm-eigenvalue）** |
| MV2 | 01 | ノルム空間が有限次元 ⇔ 閉単位球がコンパクト | C | fa:compact-unit-ball で証明済み（\see） |
| MV3 | 01 | バナッハ空間の有界作用素のノイマン級数 | C | fa:neumann-series（\see） **済（2026-12-22、fa:neumann-series への参照）** |
| MV4 | 01 | ハイネ–ボレルと最大値の定理は ZF で成り立つ（引用先の証明が選択を使わないかは未確認） | D |  |
| MV7 | 02 | 偏導関数の 1 つは a で存在するだけでよい | B | 済（2026-11-26） |
| MV8 | 02 | |x|² sin(1/|x|) の偏導関数は原点で連続でない | B | 済（2026-11-26） |
| MV9 | 02 | ガトー微分可能でも連続とは限らない | B | 済（2026-11-26） |
| MV10 | 02 | フレシェ微分でも連鎖律の証明はそのまま通る | B | **済（2026-12-22、calc:frechet-derivative-normed, calc:frechet-chain-rule）** |
| MV11 | 02 | ノルム空間値の平均値の不等式 | C | **済（2026-12-22、calc:mean-value-inequality-normed, calc:mvi-normed-corollaries）** |
| MV13 | 03 | 順序交換の反例で原点の 2 階偏導関数がすべて存在 | B | 済（2026-11-26） |
| MV14 | 03 | ∂₂∂₁f は原点で連続でない | B | 済（2026-11-26） |
| MV15 | 03 | 1 変数で唯一の臨界点での狭義極小は最小／det H<0 なら不定値 | B | 済（2026-11-26） |
| MV16 | 03 | ペアノの剰余項は a で k 回全微分可能でも成り立つ | B | **済（2026-12-22、calc:k-times-differentiable-at, calc:pointwise-schwarz, calc:pointwise-symmetric）** |
| MV17 | 03 | D^k f(a) は対称 k 重線形形式 | B | **済（2026-12-22、calc:higher-differential, calc:higher-differential-symmetric）** |
| MV18 | 03 | モースの補題 | C | 別ページ候補 **済（2026-12-22、mfd:morse-lemma への参照）** |
| II1 | 04 | 逆関数定理・陰関数定理はバナッハ空間でも成り立つ | C | **済（2026-12-22、calc:banach-inverse-function-theorem, calc:banach-implicit-function-theorem（準備：calc:ck-nor）** |
| II2 | 04 | 各点で微分可能で Df がどこでも可逆なら局所同相 | C | 出典未確認 |
| II3 | 04 | 正則値の逆像は部分多様体 | C | 多様体論 **済（2026-12-22、mfd:regular-value-theorem への参照）** |
| II4 | 04 | 円周の例：(±1,0) の近くで y について解けない | B | 済（2026-11-26） |
| II5 | 04 | ラグランジュの条件は必要条件にすぎない | B | 済（2026-11-26） |
| II6 | 04 | デカルトの葉線：除いた 2 点の近くで解けない | B | 済（2026-11-26） |
| II8 | 04 | C^{k-1} 級関数の積と和は C^{k-1} 級 | B | **済（2026-12-22、calc:ck-composition.3）** |
| MI1 | 05 | f が x で連続 ⇔ ω_f(x)=0 | B | 済（2026-11-26） |
| MI2 | 05 | 閉球の境界は球面に含まれる | B | 済（2026-11-26） |
| MI3 | 05 | ∂(ℚ²∩[0,1]²)=[0,1]² | B | 済（2026-11-26） |
| MI4 | 05 | ルベーグ測度は可算加法的な拡張、リーマン積分可能ならルベーグ積分可能 | C | 測度論 **済（2026-12-22、meas:riemann-lebesgue への参照）** |
| MI5 | 05 | 内側・外側の近似の差は境界と交わる小直方体の体積 | B | **済（2026-12-22、calc:jordan-inner-outer）** |
| FU1 | 06 | 座標の並べ替えで積分は変わらず、連続関数の累次積分は任意の順序でよい | A | 済（2026-11-26、本文） |
| FU2 | 06 | ルベーグ積分のフビニ–トネリ | C | meas:fubini-lebesgue（\see） **済（2026-12-22、meas:fubini-lebesgue への参照）** |
| FU3 | 06 | カヴァリエリの原理は断面積の公式から従う | B | 済（2026-11-26） |
| CV1 | 07 | 上積分の劣加法性、外容量の単調性・有限劣加法性 | A | 済（2026-11-26、本文） |
| CV2 | 07 | ジョルダン可測でない開集合上の広義積分への拡張 | B | 08 で証明（\see） **済（2026-12-22、calc:improper-change-of-variables への参照）** |
| CV3 | 07 | ルベーグ積分の変数変換公式 | C | meas:change-of-variables（\see） **済（2026-12-22、meas:change-of-variables への参照）** |
| CV4 | 07 | 面積公式（単射でない C¹・リプシッツ写像） | C | 本サイト未収録。仮定は未確認 **一部（2026-12-22、meas:cv-multiplicity-formula）** |
| CV5 | 07 | 変数変換公式が微分形式の積分の座標不変性の根拠 | B | 09 で扱う **済（2026-12-22、calc:chain-integral-reparametrization への参照）** |
| CV6 | 07 | n=1 では Φ′≠0 の C¹ 関数は区間上で単射 | B | 済（2026-11-26） |
| PI1 | 08 | 優収束定理による一般化 | C | meas:dominated-convergence（\see） **済（2026-12-22、meas:dominated-convergence への参照）** |
| PI3 | 08 | ∫|x|^{-p} の収束条件 | B | 済（2026-11-26） |
| DF1 | 09 | k=0 の閉形式は連結なら定数 | A | 済（2026-11-26） |
| DF2 | 09 | C¹ 級の φ では φ*ω の係数が微分可能とは限らない | A | 済（2026-11-26、反例 u|u|） |
| DF3 | 09 | 向きを保つパラメータ付けの取り替えで積分は変わらない | B | 済（2026-11-26） |
| DF4 | 09 | 多様体上の微分形式（外積代数）との一致 | C | 多様体論 **済（2026-12-22、mfd:differential-form, mfd:local-representative への参照）** |
| DF5 | 09 | 境界付き・角付き多様体のストークスの定理 | C |  |
| DF6 | 09 | ℝ²∖{0} の例は円周の 1 次ド・ラーム・コホモロジーを検出 | C | **済（2026-12-22、mfd:de-rham-cohomology, mfd:sphere-de-rham, mfd:de-rham-theorem への参照）** |
| DF7 | 09 | d と ∂ の随伴性（見方） | C | **済（2026-12-22、mfd:de-rham-integration-theorem への参照）** |
| LI1 | 10 | 広義積分と極限の交換：優関数を外すと偽 | A | 済（2026-11-26） |
| LI2 | 10 | 表の根拠（M 判定法・左右の微分係数・ディニの反例・近似列） | B | 済（2026-11-26） |
| LI6 | 10 | 積分範囲が動く場合の反例 | B | 前の行と同じ（一言） **済（2026-12-22、calc:li-differentiation-counter.2）** |
| LI7 | 10 | ムーア–オズグッドの仮定で (ℕ∪{∞})² に連続に延長 | B | 済（2026-11-26） |
| LI8 | 10 | ルベーグ積分の収束定理による統一 | C | 測度論 **済（2026-12-22、meas:monotone-convergence, meas:dominated-convergence, meas:tonelli, meas:fubini への参照）** |
| EX1 | 11 | Σ1/n² = π²/6 | C | フーリエ級数など **済（2026-12-22、four:basel への参照）** |
| EX2 | 11 | a→0+ で I(a) → ∫ sin x/x | B | **済（2026-12-22、calc:ex-pi-4）** |
| EX3 | 11 | 有理点の集合はルベーグ測度 0 | C | 測度論 **済（2026-12-22、meas:lebesgue-basic.3 への参照）** |
| EX4 | 11 | c=0 の錐はどの座標のグラフにもならない | B | 済（2026-11-26） |
| EX5 | 11 | sup f_n → ∞（ベルヌーイの不等式） | B | 済（2026-11-26） |
| EX6 | 11 | 積分記号下の微分と順序交換の正当化 | B | 済（2026-11-26） |
| EX8 | 11 | 独立な一様分布の組は正方形上の一様分布 | C | 確率論 **済（2026-12-22、prb:independence-criteria.1 への参照）** |
| MVD | 01–09 | 資料の章番号（Rudin 第 9・10 章、杉浦『解析入門 I』、Spivak 第 4 章） | D | 未確認 |

### 01-foundations/05-proof-theory/02-incompleteness（2026-12-10 の全面書き直しで作り直し）

2026-12-10 に系列を 19 ページに書き直した（Q が中心の 01〜11、IΣ₁ が中心の 12〜19。PA は定義だけ）。旧 15 ページは `_to_delete/2026-12-10-incompleteness-old/` に移し、旧ページについての台帳は廃止した。区分：A 本文の証明が依存（すべて証明済み）／B 短く証明できる補足／C 重い・別系列（「知られている」と書いた）／D 歴史・文献。 2026-12-13 に旧 08 を 08〜10 の 3 ページに分け、旧 09〜19 を 11〜21 に番号を付け替えた（下の表のページ番号は付け替え後）。 2026-12-13 に長いページを分け、全 31 ページに番号を付け替えた（下の表のページ番号は付け替え後）。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| RW1 | 01, 19, 20 | パリクの定理（IΔ₀ ⊬ exp）。指数関数のグラフの有界論理式による定義と IΔ₀ での再帰式は 2026-12-11 に 13 で証明（pt:id0-exp） | C | パリクの定理は知られている、と記述 **済（2026-12-22、pt:fa-parikh, pt:fa-id0-not-exp）** |
| RW2 | 01, 19, 20, 30 | EA の証明可能全域関数＝初等関数、EA ⊊ IΣ₁、EA で D1〜D3・形式化された Σ 完全性・第二不完全性定理 | C | 知られている、と記述 **一部（2026-12-22、pt:fa-id0-isigma1。EA の全域関数は未証明）** |
| RW3 | 01, 19, 20 | PA の定理＝⋃IΣₙ の定理、IΣₙ の階層は真に増える、IΣ₁ は Σ₂ 帰納法を証明しない | C | **一部（2026-12-22、pt:fa-pa-union。階層の真の増加は未証明）** **一部（2026-12-22 追記、残り二つも pt:rf-strict-hierarchy で示した。ただし形式化された自由なカットの除去 pt:rf-formalized-cut-elimination は事実のまま）** |
| RW4 | 19, 20 | IΔ₀ 上で IΣ₁ ≡ IΠ₁ ≡ LΣ₁ ≡ LΠ₁（片向きは本文で証明）、IΔ₀ ⊬ BΣ₁、IΔ₀+BΣ₁ ⊬ IΣ₁（hypcheck の反例の根拠） | C | **一部（2026-12-22、pt:fa-induction-equivalence）** |
| RW5 | 07, 23, 24 | IΣ₁ で全域性が証明できる Σ 定義の関数＝原始再帰関数（片向きは本文で証明） | C | **済（2026-12-22、pt:fa-parsons）** |
| RW6 | 04, 06 | R の Σ 完全性・表現可能性・対角化定理・本質的決定不能性 | B | 済（2026-12-11。pt:r-sigma-completeness, pt:r-representability, pt:r-diagonal-lemma, pt:r-essential-undecidability） |
| RW7 | 04 | IΔ₀ ⊢ ∀x ¬x<x などの順序の事実の一部 | B | 済（12 で証明済み。03・04 に「知られている」の記述は残っていない、2026-12-11 確認） |
| RW8 | 12 | IΣ₁・PA の公理の述語、pt:syntax-correct.1 の全場合 | B | 済（2026-12-11。pt:axiom-predicate-induction：ちょうど定める・場合分けの論理式・N で Δ で決定可能。原始再帰性は主張していない） |
| RW9 | 12, 18 | クレイグの方法 | B | 済（2026-12-11。pt:craig-axiomatization） |
| RW10 | 17 | 一般の Σ 文について、Q 上で ω 無矛盾 ⇒ Σ 健全（∃δ の形の文だけ本文で証明。一般の場合は IΣ₁ の標準形を使う） | C |  |
| RW11 | 18 | Σ 文の真理述語 True_Σ の存在、ロッサーの述語と HBL 条件 | B | 済（2026-12-11。pt:true-sigma-exists、pt:rosser-not-hbl：D1〜D3 はそろわない。どちらが崩れるかは扱わないと明記） |
| RW12 | 29 | 形式化された表現可能性の一意性側、および形式化された対角化定理を M = Q で一様に言うこと | C | 本文で「示していない」と明記 |
| RW13 | 29 | pt:fsc-diagonal の Step 3 | B | 済（2026-12-11。行ごとの導出に書き直し、pt:fr-code-sub, pt:fr-uniform-derivation を追加） |
| RW14 | 30 | Q ⊬ Con_Q、フェファーマンの例、単調性が M ≠ T でいつ U で証明できるか | C |  |
| RW15 | 01, 30 | ヒルベルトのプログラム、ゲーデル 1931 の構文論的性格、ベズボルアとシェファードソン、β 関数・R の由来 | D | 年号・文献番号は書いていない |
| RW16 | 26 | Pf_T が IΣ₁ で Δ（pt:pf-delta-is1） | B | 済（2026-12-11。08 に Just を規則ごとの選言肢として明示し、照合する証明に直した） |
| RW17 | 16 | PRA での項の形の対角化定理 | B | 済（2026-12-11。pt:diaglem-term-form を命題に） |

### 01-foundations/05-proof-theory/10-lean-type-theory（2026-11-26 の執筆で作成。資料なし）

執筆の担当が拾ったもの。A 区分は 5 件ですべて本文で証明した（LM1・LM2 は反映のときに「同様に」を書き足した）。Lean 4 の仕様と文献の細部は記憶による。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| LC1 | 01 | 型の一意性と「Sort ℓ ≡ Sort ℓ′ なら ℓ=ℓ′」（非累積性の根拠） | C |  |
| LC2 | 01 | 非可述的な宇宙が二段あると矛盾する（ジラールの体系 U） | C | **済（2026-12-22、logic:hurkens-paradox）** |
| LC3 | 01 | 厳密でない陽性の出現も矛盾する（Coquand–Paulin とされる） | C | **済（2026-12-22、Coquand–Paulin の例。10-lean/07）** |
| LC4 | 01 | 一価性公理との矛盾の Step 1（既存の証明の Lean の規則への書き直し） | B | 規則を照らし合わせただけ **済（2026-12-22、logic:lean-univalence-inconsistent（Step 1 を Lean の項で書き直した））** |
| LC5 | 01 | 部分単集合除去が安全である理由 | B | 04 のモデルで正当化（\see） **済（2026-12-22、logic:set-model-inductive-sound, logic:set-model-soundness, logic:lean-consisten への参照）** |
| LC6 | 01 | 相互・入れ子の帰納型と整礎再帰の翻訳、組み込みの数字・文字列 | D | Lean の実装 |
| LA1 | 02 | choice なしでは Nonempty α → α が作れない | C |  |
| LA2 | 02 | 核から propext・funext・排中律が証明できない、三つの公理を加えた体系の無矛盾性 | C | logic:lean-axioms-independent **一部（2026-12-22、無矛盾性の部分のみ logic:lean-consistency-upper-bound）** |
| LA3 | 02 | トポス版と直観主義的集合論版のディアコネスク（Goodman–Myhill） | C |  |
| LD1 | 03 | 理想の定義的等価は決定不能（Carneiro とされる） | C | 「停止 ⇒ 等価」の向きは証明。逆向きは未確認 |
| LD2 | 03 | 理想の型付けも決定不能 | C | 未確認 |
| LD3 | 03 | 非可述的な Prop と定義的な証明の無関係性で正規化が破れる（Abel–Coquand とされる） | C | 未確認 |
| LD4 | 03 | 理想の型付けで部分簡約が成り立つか | C | 未確認 |
| LD5 | 03 | 検査器の簡約の停止性・実際の検査器の比較の順序 | D | 未確認 |
| LD6 | 03 | マルティン＝レーフ型理論では算法の定義的等価は推移的 | B | **一部（2026-12-22、合流性からの結合可能性の推移性は logic:joinability-transitive で証明。β+ι の合流性は未証明）** |
| LM1 | 04 | 命題の帰納型の不動点の段が止まること | A | 済（2026-11-26、本文） |
| LM2 | 04 | 商型の u=0 の場合 | A | 済（2026-11-26、本文） |
| LM3 | 04 | 宇宙の変数への代入で導出が保たれる（Lean 全体への拡張） | B | 確かめていないと明記 **一部（2026-12-22、logic:level-substitution で証明。代入後に種が 0 になる場合は未確認）** |
| LM4 | 04 | 相互・入れ子の帰納型が本ページの形に帰着する | C |  |
| LM5 | 04 | 宇宙の数と到達不能基数の数の対応（文献との照合） | D | 未確認。05 の下界とは 2 段ずれる形で両立 |
| LZ1 | 05 | 一階論理の導出が Lean の項に移る（zf-translation-sound） | A | 済（代入と翻訳の可換性は一言） |
| LZ2 | 05 | 宇宙 U は V_κ で κ は強到達不能 | A | 済（2026-11-26、本文） |
| LZ3 | 05 | ZFSet_m と 𝕌 の間で論理式が同値に移る | A | 要点のみ。B に近い |
| LZ4 | 05 | Lean の内部で Con(ZFC) が証明できる・導出の変換が PRA で行える | D |  |
| LZ5 | 05 | Σ 型で表すと CZF のモデルになる | D | 未確認 |
| LG1 | 06 | V≠HOD の無矛盾性（コーエン実数は OD でない） | C | zfc-no-definable-gc が依存 **済（2026-12-22、logic:v-neq-hod-consistent）** |
| LG2 | 06 | パラメータを許しても V の整列順序が定義できないことの無矛盾性 | C | 未確認。本文は依存しない |
| LG3 | 06 | NBG+GC は ZFC 上で保存的（Felgner 1971 とされる） | C | 強制法による概略あり |
| LG4 | 06 | 第一 ε 定理（ヒルベルト–ベルナイス） | D | 未確認 |

### 01-foundations/02-model-theory/05-linear-orders（2026-11-27 の執筆で作成。資料なし）

執筆の担当が拾ったもの。A 区分は本文ですべて証明した。計画にあった「整列順序はすべて ω^ω 未満の順序数と初等同値」は誤り（ω^ω が反例）だったので、n ごとの形（model:ordinal-below-omega-omega）と ω^ω·2 未満との初等同値（model:omega-omega-remainder）に分けた。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| LO1 | 01 | (ΣL_i)* ≅ Σ_{I*}L_i* | B | 定義から直ちに **済（2026-12-22、model:order-type-arithmetic（その 5） への参照）** |
| LO2 | 02 | ℝ の順序の性質（上限・ℚ の稠密性・端点なし） | B | calc:reals-basic（\see） **済（2026-12-22、calc:reals-basic, calc:complete-ordered-field への参照）** |
| LO3 | 02 | ススリン仮説の順序版の独立性 | C | 易しい向きは本文で証明 **済（2026-12-22、— への参照）** |
| LO4 | 02 | 濃度 ℵ1 の η1 集合どうしは同型（ハウスドルフとされる） | D |  |
| LO5 | 02 | Th(ℤ,<) の可算モデルは 2^ℵ0 個 | D |  |
| LO6 | 03 | 有限凝縮を反復すると散在的順序は 1 点になる | C | **済（2026-12-22、model:iterated-condensation, model:iterated-condensation-basic, model:iterated-condensatio）** |
| LO7 | 03 | 可算な散在的順序の階数は可算で、すべての可算順序数が現れる | C | 未確認 **済（2026-12-22、model:hausdorff-rank-embedding, model:hausdorff-rank-zeta, model:hausdorff-rank-downward,）** |
| LO8 | 03 | ラヴァーの定理（フレッセの予想） | C | fact |
| LO9 | 04 | 順序数の初等同値の分類の必要性（モストフスキ＝タルスキとされる） | C | 十分性は本文で証明 |
| LO10 | 04 | ω^k と ω^{k+1} を区別する最小の深さ | D | k より大きく 2k+2 以下だけ示した |
| LO11 | 04 | フェファーマン＝ヴォート・シェラハの合成法 | D |  |
| LO12 | 05 | 記号列が T からの導出かを機械的に判定できる | B | 一文 **済（2026-12-22、model:complete-axiomatized-decidable（証明を Step 1〜3 で書き直し））** |
| LO13 | 05 | 線形順序全体の理論の決定可能性（ラウクリ＝レナードとされる） | C | fact、4 段の概略 |
| LO14 | 05 | 整列順序の理論の公理化、ビュヒ・ラビン、(ℝ,<) のモナディック理論 | D | とされる（未確認） **一部（2026-12-22、ビュッヒの定理 model:buchi-theorem を証明。整列順序の公理化と (ℝ,<) は残る）** |

### 01-foundations/04-set-theory/09-new-foundations（2026-11-27 の執筆で作成。資料なし）

執筆の担当が拾ったもの。A 区分は本文で証明した（NF11 のシュレーダー＝ベルンシュタインは一行の正当化）。05 のスペッカーの定理の証明は担当の組み立てで、反映のときに一段ずつ検算した。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| NF1 | 01 | 多ソートの一階論理の健全性と完全性 | C | fact |
| NF2 | 01 | TST+Amb が任意の k≥1 で ¬σ_k を証明する（k=1 本文、k=2 問題） | B | **済（2026-12-22、set:tst-amb-not-finite）** |
| NF3 | 01 | TSTI とマックレーン集合論が同じ強さ | D | 未確認 |
| NF4 | 02 | ZF の整列順序の定理（比較定理など）が NF でも成り立つ | A | 03 で層別化を点検して証明 |
| NF5 | 02 | V が無限であること | C | 05 で証明（\see） |
| NF6 | 02 | ℕ がカントール的、数え上げの公理との関係 | C/D | 未確認 **一部（2026-12-22、set:nf-n-cantorian）** |
| NF7 | 02 | ハイルパリンによる有限公理化（1944 年とされる） | C | fact |
| NF8 | 04 | NFU（無限公理なし）は弱い算術に対して無矛盾、NFU+Inf+AC はマックレーン集合論と等無矛盾 | C | とされる（未確認） **済（2026-12-22、証明しない への参照）** |
| NF9 | 04 | カントール的集合の公理を足した NFU の強さ | C | 未確認 **済（2026-12-22、証明しない への参照）** |
| NF10 | 04 | イェンセン（1969 年ごろ・ラムゼーの定理）・ボッファの形 | D | 未確認 |
| NF11 | 05 | シュレーダー＝ベルンシュタインが NF で成り立つ | A | 一行の正当化のみ |
| NF12 | 05 | スペッカーの元の証明（スペッカー木、1953 年とされる） | D | 本ページの証明は本サイトの組み立て。反映時に一段ずつ検算した |
| NF13 | 05 | 選択集合の形の AC から整列可能性を導く議論が NF で通る | D | とされる |
| NF14 | 06 | 特殊モデルの存在と一意性（多ソート版） | C | fact。曖昧性定理の ⇐ だけが依存 |
| NF15 | 06 | ホームズによる TTT のモデル構成（Con(ZFC)⇒Con(NF)） | C | fact |
| NF16 | 06 | Holmes–Wilshaw の Lean での検証（2024 年ごろとされる）、強さ | D | 未確認 |
| NF17 | 06 | ラムゼーの定理で曖昧性定理に帰着させる別ルート | B | 補足に概略 **済（2026-12-22、set:ttt-gives-tst-amb）** |

### 01-foundations/04-set-theory/07-forcing（2026-11-27 の見直しで作成）

見直しの担当が拾ったもの。A 区分はすべて本文で証明した。演習番号は math_books の Kunen 1980 の OCR テキストと照合した（本文の誤記 C3→C4、B10→B11、B6→B8 を直した）。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| FO1 | 01 | 「p.o. である」「稠密」が M について絶対的、x̌ の絶対性と Γ∈M | A | 済（2026-11-27） |
| FO2 | 01 | 分割条件がなければ全稠密集合と交わる M のフィルターがある（演習 A1） | B | 済 **済（2026-12-22、— への参照）** |
| FO3 | 01 | 最大元をもたない半順序でも強制法は行える（演習 B1・B2） | B | **済（2026-12-22、set:po-without-one（節 set:sec-po-without-one））** |
| FO4 | 02 | Fn(ω,2)∈M、素論理式の ⊩* の絶対性 | A | 済（2026-11-27） |
| FO5 | 02 | M が可算でないと定義可能性が崩れる | B | 済（反例） |
| FO6 | 02 | ⊩* の別の定義（演習 B3・B4） | B | 別ページ候補 **済（2026-12-22、set:forcing-prime, set:forcing-prime-agrees（節 set:sec-forcing-alt-definition））** |
| FO7 | 02 | 強制法の層による定式化・クリプキ–ジョイアル意味論 | C |  |
| ZM1 | 03 | 収集公理は ZF で示せる（III 演習 15） | B | **済（2026-12-22、set:collection-zf（節 set:sec-collection））** |
| ZM3 | 03 | Con(ZF)→Con(ZF+¬AC)（演習 E4） | C | **済（2026-12-22、set:con-zf-not-ac）** |
| FN1 | 04 | 共終数を保たずに基数を保つ P（Prikry 1970） | C | **済（2026-12-22、set:normal-diagonal-closed, set:rowbottom-normal, set:prikry-po, set:prikry-cc, set:prikry）** |
| FN3 | 04 | CH を満たす M から Fn(I,2) では MA+¬CH にならない（G7） | B | 一部だけ本文 **済（2026-12-22、I\）** |
| FN5 | 04 | イーストン・シルバーの定理 | C | fact |
| LF1 | 05 | fn-lambda-generic・fn-lambda-many-subsets・kappa-cc-approximation の「同様」 | A | 済（2026-11-27） |
| LF4 | 05 | c.c.(P) は有限か正則など（F1・F2・F4・F5） | B | **済（2026-12-22、set:cc-number, set:antichain-below-maximal, set:cc-not-omega, set:cc-finite-triv）** |
| LF7 | 05 | λ^+≤κ≤2^{<λ} の κ は λ に崩壊する（G3） | B | **済（2026-12-22、set:fn-lambda-collapse）** |
| LF12 | 05 | λ-分配的 ⇔ 短い列を加えない | B | 順向きは済、逆向き（B6）は残 **済（2026-12-22、set:distributive-converse（節 set:sec-distributive））** |
| LF13 | 05 | θ が特異なら θ 以上の共終数を保っても θ が崩壊しうる | A | 済（反例） |
| BV1 | 06 | 名前の翻訳 i* が M について絶対的 | A | 済（2026-11-27） |
| BV2 | 06 | 可算な完備ブール代数は有限（演習 F6） | B | 済（補題 set:countable-cba-finite） |
| BV3 | 06 | Fn(ω,2)・Fn(ω,3)・Fn(ω,ω) は同型でないが同じ拡大を与える（演習 C4） | B | 済（命題 set:fn-omega-same-extension） |
| BV4 | 06 | 完全な埋め込み ⇒ 単射で上限を保つ準同型（演習 C7） | B | 逆向きは済 **済（2026-12-22、set:complete-embedding-cba）** |
| BV5 | 06 | ブール完備化の一意性、‖·‖* による強制の再定義（D7） | B | **済（2026-12-22、set:boolean-completion-unique（既存）、set:truth-value-atomic）** |
| BV6 | 06 | 自己同型による ZF+¬AC、商の p.o.（E1–E5、D3–D6） | C | **済（2026-12-22、set:symmetric-extension-zf）** |
| FR1 | 07 | 名前の張り合わせ、κ 未満の共終数の保存、Lv の鎖条件、Lv(κ) で 2^ω=ω₁ | A | 済（2026-11-27） |
| FR2 | 07 | よく刈り込まれた κ-ススリン木は κ-閉でない | B | 済 **済（2026-12-22、— への参照）** |
| FR3 | 07 | ◇⁺ の扱い・ジェックのススリン木・SH+CH・ソロヴェイのモデル・¬KH | C | Kunen の演習・文献の番号は本文と照合のみ |
| OA1 | 08 | V^B/G で ˇ が ∈ と = を保つ | A | 済（2026-11-27） |
| OA2 | 08 | 無限分配律は正則開集合代数で真理値 0 | B | 済 **済（2026-12-22、— への参照）** |
| OA3 | 08 | (2c) ‖φ‖*∈G による二値モデルの帰納法 | B | 式は標準的な形で復元 **済（2026-12-22、set:ctm-transfer, set:boolean-star-basic, set:two-valued-quotient（節 set:sec-two-）** |
| OA4 | 08 | ブール値論理の健全性・V^B/G は整礎でない・ジェネリックな実数の次数 | C |  |
| OA5 | 08 | コーエン・スコット–ソロヴェイ・シェーンフィールド・ラシオワ–シコルスキの歴史 | D | Kunen の引用のまま |

### 01-foundations/05-proof-theory/03-provability-logic（2026-12-02 の見直しで作成）

見直しの担当が拾ったもの。A 区分はすべて本文で証明した。帰属は 01〜04・07・08 は math_books の Boolos（1993）で確認、05・06 は未確認。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| AS1 | 01 | 四つの不動点の系 2〜4 の言い換え | A | 済（2026-12-02） |
| AS2 | 01 | K4LR と GL の定理は一致する | B | 済（pt:k4-lob-rule） |
| AS4 | 01 | GL は決定可能。逆向きはソロヴェイの定理 | C | **済（2026-12-22、— への参照）** |
| LN1 | 02 | ∧・∨・↔ と n 個の連言・選言のトレース | A | 済（2026-12-02） |
| LN3 | 02 | トレース写像は様相代数の同型 | B | 済 **済（2026-12-22、pt:letterless-lindenbaum）** |
| LN4 | 02 | PA を条件 (i)〜(iii) を満たす T に替えても同じ | B | (ii)(iii) の証明はない **済（2026-12-22、pt:letterless-other-theories）** |
| LN7 | 02 | GLB の閉じた式の標準形（イグナチェフとされる） | C | 帰属の範囲は未確認 |
| LN8 | 02 | フリードマンの問題 35、Bernardi・Montagna、van Benthem、ゴールドファーブ | D | Boolos 第 7 章で確認 |
| RI2 | 03 | 1-無矛盾性に弱められる | B | 済 **済（2026-12-22、pt:fewer-reflections への参照）** |
| RI3 | 03 | K4・S4 の強完全性 | B | 済（2026-12-02） |
| RI5 | 03 | 「逆整礎性が一階の文で書けないことと関係」（推測） | D | 削除 |
| FP6 | 04 | A=p、A=¬p は不動点をもたない | B | 済 **済（2026-12-22、pt:no-fixed-point への参照）** |
| FP7 | 04 | K4 では不動点定理が成り立たない | B | 済（反射的な一点のフレーム） |
| FP8 | 04 | 縮小写像としての評価（d(Tf,Tg)≤d(f,g)/2） | B | 済 **済（2026-12-22、pt:sec-fixed-point-contraction, pt:modalized-locality, pt:modalized-contraction）** |
| FP11 | 04 | 「ヘンキンの問題」という呼び名 | D | 未確認 |
| FS1 | 05 | s=0 のとき各トレースはちょうど一つの m-キャラクターのトレース | A | 済（2026-12-02） |
| FS2 | 05 | キャラクター＝命題変数を限った m 段の双模倣の型 | B | 済 **済（2026-12-22、pt:character-bisimulation）** |
| FS4 | 05 | 算術の論理式 [B](x) との対応 | C | 詳細は省略のまま **済（2026-12-22、pt:modal-equation-arith）** |
| FS6 | 05 | 第二証明の帰属（グライト） | D | 未確認 |
| GI1 | 06 | 分離不能な集合は極大な集合に含まれる | A | 済（2026-12-02） |
| GI2 | 06 | ド・ヨングの問題の解答の一致補題 | A | 済 |
| GI3 | 06 | 第三証明の H は機械的に構成できる | B | 済（決定可能性による探索） |
| GI4 | 06 | K・K4 でも同様の議論で補間定理 | B | 別ページ候補 **済（2026-12-22、pt:k-k4-interpolation（ほかに pt:sharp-set, pt:sharp-rule, pt:kk4-inseparable-extens）** |
| GI6 | 06 | 二つ以上の命題変数の同時不動点 | C | **済（2026-12-22、03-provability-logic/10）** |
| GI8 | 06 | 帰属（スモリンスキー、ベルナルディ、ド・ヨング、スマリヤン） | D | 未確認 |
| SO1 | 07 | Step 2 の健全性のうち片方は Σ 健全性だけで足りる | B | 済 **済（2026-12-22、（ラベルなし。07 の前提の検討の段落） への参照）** |
| SO3 | 07 | PA の Σ 健全な拡大の証明可能性論理も GL | C | 出典未確認 **済（2026-12-22、03-provability-logic/11）** |
| GU1 | 08 | 反例モデルの並びは原始再帰的 | A | 済（コードの評価は粗い） |
| GU2 | 08 | 一様完全性 Step 1 の「Pf(x,z) なら z<x」 | A | 済（依存を外した） |
| GU3 | 08 | フィッサーの定理：生成部分モデルで持続性が保たれる | A | 済 |
| GU4 | 08 | GLS は一様代入で閉じている（もとの文は誤り） | B | 済 **済（2026-12-22、pt:gls-uniform-substitution）** |
| GU5 | 08 | GLV は一様代入で閉じていない | B | 済（¬p→□¬p） |
| GU7 | 08 | 量化された証明可能性論理（ヴァルダニャン、アルテモフ） | C | 系列 05 へ \see |

### 01-foundations/06-category-theory/05-higher-categories（2026-12-04 の見直しで作成）

見直しの担当が拾ったもの。本文の証明・hypcheck が依存する主張（A）は 6 ページともない。Mac Lane（第 XII 章）の記述は確かめたが、ほかの出典の書名・年（Bénabou 1967、Mac Lane–Paré 1985、Whitehead、Brown–Spencer 1976、Mac Lane–Whitehead 1950、Hoàng Xuân Sính 1975、Porter 1987、Janelidze）は確かめていない。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| HC1 | 01 | 「X の対象の圏の中の Y の対象の圏は、Y の対象の圏の中の X の対象の圏」（Mac Lane の一般原理） | D | Mac Lane 第 XII 章 §1 で確認 |
| HC2 | 01 | Grp の内部圏（厳密 2 群）は交差加群と同値 | C | 05 で証明（\see） **済（2026-12-22、既に参照あり（以前の作業。01 の補足は \see{cat:page-segal-condition} などになっている への参照）** |
| HC3 | 01 | 単体的集合が神経と同型 ⟺ セガール条件 | C | 06 で証明（\see） **済（2026-12-22、既に参照あり（以前の作業。01 の補足は \see{cat:page-segal-condition} などになっている への参照）** |
| HC4 | 01 | セガール条件をホモトピー同値に弱めるとセガール空間の出発点 | D | 出典未確認 |
| HC5 | 01 | Mon の内部圏で C₀=1 ⟺ 可換モノイド（合成＝積） | B | 済（2026-12-04） |
| HC6 | 02 | Cat は余完備 | C | **済（2026-12-22、cat:cat-cocomplete）** |
| HC7 | 02 | Top は余完備 | C | **済（2026-12-22、cat:top-complete への参照）** |
| HC8 | 02 | Δ→Top（標準単体）は稠密でない | B | 済（2026-12-04） |
| HC9 | 02 | 実現 \lvert−\rvert_K は Lan_y K | B | 済（2026-12-04） |
| HC10 | 02 | Cat の神経の実現は基本圏（生成元と関係による記述） | B | 左随伴であることは証明済み。生成元と関係の記述は未証明（別ページ候補） **済（2026-12-22、cat:fundamental-category, cat:fundamental-category-adjunction, cat:fundamental-c）** |
| HC11 | 02 | ドルド–カン：一方の関手が N_K として書け、圏同値になる | C | 記述は記憶による **済（2026-12-22、cat:dk-gamma-is-nerve, cat:dk-dold-kan）** |
| HC12 | 03 | 空間・連続写像・ホモトピーの同値類は 2 圏をなす | B | 別ページ候補 **済（2026-12-22、cat:homotopy-rel-ends, cat:homotopy-reparametrization, cat:homotopy-2-category）** |
| HC13 | 03 | 2-Cat は 2 圏、変形を加えると 3 圏 | B | **済（2026-12-22、cat:2-cat-is-2-category, cat:2-cat-is-3-category）** |
| HC14 | 03 | （等式の）2 圏 ＝ (Cat,×) 上の豊穣圏 | B | 済（2026-12-04） |
| HC15 | 03 | 等式の 3 圏は (2-Cat,×) 上の豊穣圏。双圏・三圏はその外 | D |  |
| HC16 | 03 | 単一集合による圏構造と圏の対応（往復） | B | 済（2026-12-04） |
| HC17 | 03 | 単一集合による n=2 の構造は 2 圏と同じ | B | **済（2026-12-22、cat:single-set-2-category）** |
| HC18 | 03 | 2 圏の理論では擬関手・擬自然変換が基本になることが多い | D |  |
| HC19 | 03 | 対象一つの 2 圏（厳密モノイダル圏）の中のモナドはモノイド | B | 短い **済（2026-12-22、（本文中。cat:monad-in-bicategory, cat:monoid-object を使う））** |
| HB-B1 | 04 | 双圏の λ_1=ϱ_1 は五角形・三角形から従う（ケリー） | B | 公理として課しているので本文は依存しない **済（2026-12-22、cat:bicategory-unit-redundant）** |
| HB-B2 | 04 | 双圏のコヒーレンス | B | 証明が移る理由は注意に書いた。完全な証明は残す **済（2026-12-22、cat:bicategory-words, cat:bicategory-coherence）** |
| HB-B3 | 04 | 終双圏からの緩い関手は双圏の中のモナド（ベナブー） | B | **済（2026-12-22、cat:lax-functor, cat:lax-functor-from-terminal）** |
| HB-B4 | 04 | Bim の R の上のモナド ⇔ 環準同型 R→T | B | 済（2026-12-04） |
| HB-B5 | 04 | Rel のモナドは前順序、Rel は Span(Set) の部分双圏ではない | B | 済（2026-12-04） |
| HB-B6 | 04 | 引き戻しの選び方を変えても同値な双圏になる | B | **済（2026-12-22、cat:span-choice-independent）** |
| HB-C1 | 04 | どの双圏も 2 圏と双同値（対象は変えない） | C | 記憶による |
| HB-D1 | 04 | Bénabou 1967、Mac Lane–Paré 1985 | D | 未確認 |
| HB-C2 | 05 | π₂(X,A)→π₁(A) は交差加群（Whitehead） | C |  |
| HB-C3 | 05 | 演算をもつ群の圏で、交差加群の類似物と内部圏が同値（Porter、Janelidze） | C | 記憶による |
| HB-C4 | 05 | 弱同値を除いた交差加群の分類（π₀, π₁, k）と 2 型との対応 | C | 述べ方は記憶による |
| HB-D2 | 05 | Brown–Spencer 1976、Mac Lane–Whitehead 1950、Sính 1975 | D | 未確認 |
| HB-B7 | 06 | 神経 ⇔ 内側の角が一意に延びる（すべての n≥2） | B | n=2 の場合だけ補足に書いた **済（2026-12-22、cat:inner-horn, cat:horn-restrictions-agree, cat:inner-horn-characterization）** |
| HB-B8 | 06 | 内部圏の神経のセガール写像による特徴づけ | B | 筋道だけ書いた **済（2026-12-22、cat:internal-nerve, cat:internal-nerve-well-defined, cat:internal-nerve-characte）** |
| HB-C5 | 06 | セガール空間は (∞,1) 圏のモデルの出発点 | C |  |

### 01-foundations/06-category-theory/06-enriched-rigid（2026-12-04 の見直しで作成）

見直しの担当が拾ったもの。本文の証明が依存していた主張（A）はすべて本文で証明した。出典の書名・年（Kelly 1982、Day 1970、Joyal–Street 1991、Kauffman 1987、Turaev 1989、Reshetikhin–Turaev 1990、Jaeger–Vertigan–Welsh 1990、淡中 1939、Deligne–Milne 1982、Deligne 2002）はどれも確かめていない。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| ER-A1 | 01 | V-Cat が 2 圏になる：横の合成の V 自然性と交換律 | A | 済（2026-12-04）。結合律と単位性は「同じように確かめられる」のまま |
| ER-A2 | 01 | V が閉なら、自己豊穣化の台の圏は V と同型 | A | 済（2026-12-04） |
| ER-B1 | 01 | 基礎の変換 Step 4：V(I,−) がモノイダル関手の公理をみたす（「コヒーレンスから」） | B | **済（2026-12-22、（cat:change-of-base の証明 Step 4 を展開））** |
| ER-B2 | 01 | 反対圏とテンソル積の V 圏の公理（並べ替えの議論だけ） | B | **済（2026-12-22、（cat:enriched-opposite-tensor の証明を Step 1〜5 に展開））** |
| ER-C1 | 01 | 例：次数付き圏・dg 圏 | C | **済（2026-12-22、cat:chain-complex-closed への参照）** |
| ER-C8 | 01 | 補足：擬関手、単体的豊穣圏によるホモトピー論のモデル | C |  |
| ER-D1 | 01 | Kelly, Basic Concepts of Enriched Category Theory (1982) | D | 未確認 |
| ER-B4 | 02 | 関手 V 圏 [A,V] が V 圏になり、米田埋め込みが V 充満忠実 | B | 別ページ候補 **済（2026-12-22、cat:enriched-family-composition, cat:functor-v-category, cat:enriched-yoneda-emb）** |
| ER-B5 | 02 | V 値のデイ畳み込み（「証明は同じ」） | B | 別ページ候補 **済（2026-12-22、cat:v-day-convolution, cat:copower-yoneda, cat:v-day-universal, cat:v-day-monoid）** |
| ER-B6 | 02 | 種のコーシー積の式 | B | **済（2026-12-22、（cat:day-examples の例 2 に導出を追加））** |
| ER-B7 | 02 | 普遍性の n 個の場合、左の内部 hom（「同様に」） | B | **済（2026-12-22、（cat:day-universal の n 個の場合を帰納法で、cat:day-monoidal-closed の左の内部 hom を明示））** |
| ER-B8 | 02 | y の強モノイダル構造が公理をみたす | B | **済（2026-12-22、（cat:day-monoidal-closed の証明に Step 4' を追加））** |
| ER-C2 | 02 | デイ畳み込みの同型を除いた一意性、強モノイダル関手の延長（左カン拡張） | C | **済（2026-12-22、cat:dup-cocone, cat:day-extension, cat:day-uniqueness）** |
| ER-D2 | 02 | B. Day (1970) | D | 未確認 |
| ER-C3 | 03 | ジョイアル–ストリートの定理 | C |  |
| ER-C4 | 03 | アイソトピーは交換移動と層の中の移動に分解される | C |  |
| ER-C5 | 03 | 組紐の図式は 3 次元、対称は 4 次元以上、E_n との対応と E₃ での安定 | C |  |
| ER-C6 | 03 | 第 I 移動は一般には成り立たない、フレーム付きタングルの不変量 | C | 05 の範囲 |
| ER-C7 | 03 | π_n が n≥2 で可換になることと同じ現象（エックマン–ヒルトン） | C | **済（2026-12-22、at:homotopy-group-properties への参照）** |
| ER-D3 | 03 | Joyal–Street, The geometry of tensor calculus I (1991)、Kelly–Laplaza への帰属 | D | 未確認 |
| RP1 | 04 | 引きずりの補題のキャップ側 | A | 済（2026-12-04） |
| RP2 | 04 | 左トレースの巡回性と共役不変性 | A | 済（2026-12-04） |
| RP3 | 04 | 双対関手が強モノイダル関手になる | B | **済（2026-12-22、cat:duality-functor への参照）** |
| RP4 | 04 | 剛性ならば閉：自然性と左双対の場合 | B | **済（2026-12-22、cat:rigid-closed への参照）** |
| RP5 | 04 | 双対の一意性の coev 側と φψ=1 | B | **済（2026-12-22、cat:dual-uniqueness への参照）** |
| RP6 | 04 | 対称な場合に cat:trace-dimension のトレースと右トレースが一致 | B | **済（2026-12-22、cat:symmetric-pivotal への参照）** |
| RP7 | 04 | 超ベクトル空間・Vec_G の例の確かめ | B | **済（2026-12-22、cat:vecg-pivotal）** |
| RP8 | 04 | 両側加群の右双対・左双対の存在 | B | 短い **済（2026-12-22、cat:bimodule-duals）** |
| RP9 | 04 | γ から定まる δ がモノイダル自然同型になる | B | **済（2026-12-22、cat:symmetric-pivotal）** |
| RP10 | 04 | ホップ代数の表現圏が剛性になる | C | 06 で扱う **済（2026-12-22、cat:antipode-duals への参照）** |
| RP11 | 04 | ホップ代数のピボタル構造と群的元の対応 | C | 未確認 **済（2026-12-22、cat:hopf-pivotal-grouplike）** |
| RP12 | 04 | フロベニウス–ペロン次元が正の実数 | C |  |
| RP13 | 04 | 球面的な融合圏から 3 次元 TQFT が作れる（人名の帰属は未確認） | C |  |
| RT1 | 05 | 第 III 移動のすべての形 | A | 済（2026-12-04） |
| RT2 | 05 | 第 I 移動のすべての形と交点の符号 | A | 済（2026-12-04） |
| RT3 | 05 | 局所性が境界の点の分け方によらない | A | 済（2026-12-04） |
| RT4 | 05 | 第 II 移動のすべての形 | A | 済（2026-12-04） |
| RT5 | 05 | TL の第 2 のジグザグ等式と e₂e₁e₂=e₂ | B | **済（2026-12-22、cat:temperley-lieb-structure への参照）** |
| RT6 | 05 | 超ベクトル空間で θ=1 とパリティがリボン構造 | B | **済（2026-12-22、cat:super-ribbon）** |
| RT7 | 05 | リボン圏は自然にピボタルかつ球面的 | B | **済（2026-12-22、cat:twist-pivotal-correspondence, cat:ribbon-pivotal-spherical。組紐のコヒーレンスは使わない）** |
| RT8 | 05 | TL の組紐の自然性と θ₁=−A³ のリボン構造（符号は未確認） | C |  |
| RT9 | 05 | TL(n,n) の次元がカタラン数 | B | 短い **済（2026-12-22、cat:tl-dimension-catalan）** |
| RT10 | 05 | ライデマイスターの定理 | C |  |
| RT11 | 05 | Tang が自由なリボン圏になる（証明者の帰属は未確認） | C |  |
| RT12 | 05 | ジョーンズ多項式の #P 困難性と、木幅が一定以下なら多項式時間 | C | 出典未確認 |
| RT13 | 05 | U_q(sl₂) との対応、HOMFLY・カウフマン多項式 | C |一部（2026-12-24、U_q(sl₂) の V_1 からの TL 表現・組紐群表現・カウフマン括弧との一致を mod:qsl2-tl-representation などで証明。HOMFLY・カウフマン多項式は未） |
| RT14 | 05 | カウフマン括弧は Kauffman (1987) | D | 未確認 |
| HP-B1 | 06 | 畳み込みは結合的で単位は uε | B | **済（2026-12-22、cat:antipode-anti-homomorphism への参照）** |
| HP-B2 | 06 | ε∘S=ε | B | **済（2026-12-22、cat:antipode-anti-homomorphism への参照）** |
| HP-B3 | 06 | 無限次元の加群は H-Mod で双対をもたない | B | **済（2026-12-22、cat:antipode-duals への参照）** |
| HP-B4 | 06 | 組紐が対称 ⇔ R₂₁R=1（三角） | B | **済（2026-12-22、cat:r-matrix-braiding への参照）** |
| HP-B5 | 06 | U(𝔤) の Δ・ε・S が延びる（包絡環の普遍性） | B | 包絡環のページがない **済（2026-12-22、cat:enveloping-hopf）** |
| HP-C1 | 06 | U_q(sl₂) は準三角で、2 次元表現の組紐がカウフマンの交差に対応 | C |**済（2026-12-24、有限次元の型 1 加群の上の普遍 R 行列 mod:qsl2-universal-r、2 次元表現の組紐との対応 mod:qsl2-cup-cap。完備化の上の準三角性は紹介のみ）** |
| HP-C2 | 06 | D(G) は準三角で、表現圏は共役作用についての G 同変ベクトル束の圏と同値 | C |  |
| HP-C3 | 06 | 結合子を Φ で変えた構造が準双代数（準ホップ代数）に対応 | C |  |
| HP-C4 | 06 | 有限次元加群の圏が剛性で忘却関手が双対を保てば H は対合射をもつ | C |  |
| TK-B1 | 07 | 置換表現の充満部分圏でも Aut^⊗(ω)=G | B | **済（2026-12-22、cat:tannaka-permutation）** |
| TK-B2 | 07 | G-Set の忘却関手の自然同型の群は G（モノイダル性なしで） | B | **済（2026-12-22、cat:gset-forgetful）** |
| TK-C1 | 07 | Rep(D4)・Rep(Q8) はモノイダル圏として同値でない（FS 指標） | C | 記憶による。本文は「知られている」 |
| TK-C2 | 07 | 無限群では表現係数の余代数を復元する | C |  |
| TK-C3 | 07 | 淡中–クレインの双対性 | C |  |
| TK-C4 | 07 | 中立淡中圏はアフィン群スキームの表現の圏と同値 | C |  |
| TK-C5 | 07 | ドリーニュの定理（代数閉体の仮定の要否は未確認） | C |  |
| TK-C6 | 07 | 対称でない場合 End(ω) がホップ代数（の一般化）を復元する | C |  |
| TK-D1 | 07 | 淡中 1939、Krein、Deligne–Milne 1982、Deligne 2002 | D | 未確認 |

### 01-foundations/04-set-theory/08-iterated-forcing（2026-12-05 の見直しで作成）

見直しの担当が拾ったもの。本文の証明・hypcheck が依存する主張（A）はすべて本文で証明した。Kunen（1980）第 VIII 章の本文と照らした。Kunen の演習番号は元の原稿のまま（VII G7 は未確認）。05（旧 05 の前半）と 06（後半）、08 と 09（旧 07 の前後）は 2026-12-05 に分割した。番号の IT は二段階反復・イーストン強制・反復の一般論（可換環論の IE と重ならないよう付け替えた）。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| IP1 | 01 | P×P で G×G の形の積は通常ジェネリックでない（Kunen VIII 演習 J1） | B | 済（2026-12-05。Fn(ω,2) の場合を問題 set:prob-product-not-generic で証明。一般の場合は残す） |
| IP2 | 01 | 最大元の制限は、定義を変えれば強制法の系列でもここでも避けられる | C | 残 **済（2026-12-22、set:product-lemma（既存）、set:po-without-one（既存））** |
| IP3 | 01 | MA(ℵ₁) のもとで、c.c.c. な p.o. 二つの積は c.c.c. | B | 済（2026-12-05、補足で証明） |
| IP4 | 01 | 二つの c.c.c. な p.o. の積が c.c.c. かどうかは ZFC から決まらない | C | 残（空間の場合は無限組合せ論の系列の補足） **済（2026-12-22、set:con-ma-not-ch, set:suslin-independence への参照）** |
| IP5 | 02 | Fn(ω,2) による拡大は CH を保つ | B | 済（2026-12-05、nice-name-count に根拠を差し替え） |
| IP6 | 02 | 大きさ 2^ω の独立族がつねにある（Kunen VIII 演習 A6） | B | 残（別ページ候補。証明は半ページ程度） **済（2026-12-22、set:independent-family-continuum）** |
| IP7 | 02 | 極大独立族は非可算 | B | 済（2026-12-05、set:ma-if-not-maximal） |
| IP8 | 02 | MA のもとで極大独立族は大きさ 2^ω（演習 A15） | B | 済（2026-12-05、set:ma-if-not-maximal） |
| IP9 | 02 | 大きさ ω₁ の極大独立族は ¬CH と無矛盾（演習 A13、反復強制が要る） | C | 残 |
| IP10 | 02 | Fn(I,2) 拡大で MA が成り立たないことの易しい見方（Kunen VII 演習 G7） | C | 残 **済（2026-12-22、set:cohen-not-ma への参照）** |
| IP11 | 02 | M で CH なら ω₂^ω=ω₂（問題の解答が依存） | A | 済（2026-12-05、解答の中で証明） |
| IP12 | 02 | コーエンモデルは Fn(I,2) だけで示せる MA の帰結を満たす（方針の言明） | C | 残 **済（2026-12-22、set:cohen-model-ma-fn）** |
| IP13 | 02 | 直積 σ-加法族に関して可測な関数は可算個の座標にしか依存しない | C | 残（測度論の系列の事実。「知られている」と明記） **済（2026-12-22、—（補足の文））** |
| IP14 | 02 | コーエン実数は測度論の意味のランダム実数とは別の概念 | C | 残 **済（2026-12-22、set:null-code, set:small-weight-not-cover, set:random-real-exists, set:cohen-not-random）** |
| IP15 | 02 | 小さな極大概素族の定理で CH は外せない（I=∅、M⊨MA+¬CH） | B | 済（2026-12-05、hypcheck と補足に 1 行の証明） |
| IP16 | 02 | コーエンが ¬CH の無矛盾性の元の証明で Fn(I,2) を使った | D | 残 |
| IP17 | 03 | KH は任意の c.t.m. のジェネリック拡大で真にできる（Kunen VII 演習 H19） | C | 残 |
| IP18 | 03 | ¬KH ⇒ ω₂ は L で到達不能（したがって Con(ZFC+¬KH)→Con(ZFC+到達不能基数)） | C | 残 |
| IP19 | 03 | ω₂ の木の性質の無矛盾性の強さは弱コンパクト基数と等しい | C | 残（「知られている」と明記） |
| IP20 | 03 | シルヴァーの補題は、高さ ω₁ でレベルが 2^ω 未満の木にも成り立つ | B | 済（2026-12-05、証明のどこを使うかを補足に） |
| IP21 | 03 | Lv′(κ) 拡大で ω₁ と κ の間の順序数は大きさ ω₁ に潰れる（稠密性の議論） | A | 済（2026-12-05） |
| IP22 | 03 | ¬KH の証明で T は M[G₀] でも ω₁-木（シルヴァーの補題の仮定） | A | 済（2026-12-05、Step 2） |
| IP23 | 03 | よく刈り込まれた ω₁-ススリン木は逆順で ω₁-閉でない | B | 済（強制法の系列の注意で証明済み。引用） |
| IP24 | 03 | レベルが大きい木には ω₁-閉な強制でも新しい道が加わりうる | B | 済（2026-12-05、hypcheck に ${}^{<\omega_1}2$ と Fn(ω₁,2,ω₁) の例） |
| IP25 | 03 | ¬KH の無矛盾性の証明はシルヴァーによる | D | 残 |
| IT1 | 04 | $M[G_{1}]$ 上 $\mathrm{Fn}(\omega_{5},2,\omega_{2})^{M[G_{1}]}$ で強制すると $\omega_{3}$, $\omega_{4}$ が崩壊する（Kunen VII 演習 G3。動機の段落） | B | 残 **済（2026-12-22、（set:fn-lambda-collapse を引用））** |
| IT2 | 04 | $\lambda$ が到達不能なら、$\dom(E)\subseteq\lambda$ の $\PP(E)$ が $\lambda$-c.c. であることは $\lambda$ がマーロであることと同値（演習 J4） | B | 残（別ページ候補） **済（2026-12-22、set:inaccessible-regular-stationary, set:easton-mahlo-cc）** |
| IT3 | 04 | クラスのイーストン強制は $\ZFC$ のモデルを与える（Easton 1970、演習 G1–G5） | C | 残 |
| IT4 | 04 | 場合 I：$2^{\kappa}$ は $\lambda$ の下で最終的に一定で $\cf(f(\lambda))>\lambda$、$2^{\lambda}=f(\lambda)$（演習 H1）／場合 II：$2^{\lambda}\ge f(\lambda)^{+}$／イーストン拡大では等号 | B | 済（2026-12-05） |
| IT5 | 04 | (CL)→(*)（演習 H2）、ジェンセンの被覆補題、$0^{\#}$ と $\mathbf{L}$ の大きな基数、強制で $2^{\lambda}>f(\lambda)^{+}$ を示せないこと | C | 残 |
| IT6 | 04 | プリクリー–シルヴァー（超コンパクトから ¬SCH）、マギドールの結果、必要な強さが後に下げられたこと | D | 残 |
| IT7 | 04 | シルヴァーの定理（\ref{set:silver}、fact）、演習 H3–H6 | C | 残 |
| IT8 | 04 | シェラーの pcf 理論（$2^{\aleph_{\omega}}<\aleph_{\omega_{4}}$） | C | 残 |
| IT9 | 04 | イーストン台 (c) を外すと $\lambda^{+}$-c.c. が壊れる（補足） | B | 済（2026-12-05） |
| IT10 | 05 | 二段階反復の分解定理の逆：$G*H$ は $\PP*\pi$-ジェネリック（演習 J15） | B | 済（2026-12-05、set:two-step-converse） |
| IT11 | 05 | 分解定理の Step 5 は $M$ の可算性なしに強制関係の定義から直接示せる（hypcheck） | B | 残 **一部（2026-12-22、set:forcing-corollary.4 への参照。M の可算性なしの形は未証明）** |
| IT12 | 05 | $M[G_{\xi}]=M[\langle H_{\mu}:\mu<\xi\rangle]$（演習 J10） | B | 残 **一部（2026-12-22、set:iteration-stage-minimal）** |
| IT13 | 05 | 各 $\pi_{n}$ が c.c.c. でないなら有限台の $\PP_{\omega}$ は $\omega_{1}$ を崩壊させる（演習 E1） | C | 残 **済（2026-12-22、set:fs-non-ccc-collapse）** |
| IT14 | 05 | 可算台・$\kappa=\omega_{2}$・CH でも鎖条件の保存は成り立たない、$\xi=\omega$ の反例（演習 E5・E6） | C | 残 |
| IT15 | 05 | コーエン・レヴィ崩壊・可算条件のレヴィ崩壊・イーストン強制が反復として表せる（同型） | B | 残 **済（2026-12-22、set:iteration-check-names）** |
| IT16 | 05 | 逆イーストン強制は基数を崩壊させうる、シルヴァーの応用、順イーストン強制では得られない（演習 I1–I9） | D | 残 |
| IT17 | 05 | 有限台反復の「標準性」と可算台での失敗（演習 K1–K3・K8） | C | 残 |
| IT18 | 05 | より一般の反復、反復ランダム実数強制、和が稠密なら有限台反復とみなせる（演習 K5・K6） | C | 残 |
| IT19 | 05 | 完備ブール代数による二段階反復 $\mathbb{B}*\dot{\mathbb{C}}$ の定式化 | D | 残 |
| IT20 | 05 | 固有強制の理論 | D | 残 |
| IM1 | 07 | ソロヴェイ＝テネンバウムの構成（列挙と σ_ξ の選択）は M の中の超限再帰として正当化できる（構成全体が H(κ⁺)^M に入る） | A | 済（2026-12-05） |
| IM2 | 07 | 可算台反復では一般に c.c.c. は保たれない | B | 済（2026-12-05、Fn(1,2) の例） |
| IM3 | 07 | 定理は Solovay–Tennenbaum（Ann. of Math. 94 (1971)）による | D | 残 |
| IM4 | 07 | 超コンパクト基数の存在から Con(PFA) | C | 残 |
| IM5 | 07 | PFA から 2^ℵ₀=ℵ₂ | C | 残 |
| IM6 | 08 | ω₁-閉性は（充満でない名前の）可算台反復で保たれないことがある（演習 E2） | C | 残 |
| IM7 | 08 | 1⊩(π は ω₁-閉) なら 1⊩π=π′ で充満な名前 π′ がとれる（演習 D1, D2） | B | 残（数ページ。別ページ候補） **済（2026-12-22、set:full-name-strong, set:full-name-replace（節 set:sec-full-names））** |
| IM8 | 08 | ω₁-閉な p.o. の有限回の反復は ω₁-閉（演習 E3） | B | 済（2026-12-05） |
| IM9 | 08 | 有限台の無限反復は ω₁-閉とは限らない | B | 済（2026-12-05、Fn(ω,2) の例） |
| IM10 | 08 | ω₁-閉 ω₂-c.c. な p.o. の可算台反復で ω₂-c.c. は保たれない（演習 E6） | C | 残 |
| IM11 | 08 | MA₁ は ¬CH からも 2^{ω₁}=ω₂ からも従う（演習 J2） | B | 残 **済（2026-12-22、set:ma-one-easy）** |
| IM12 | 08 | CH+2^{ω₁}>ω₂+MA₁ は無矛盾でない（Shelah–Stanley、Kunen の校正時の追記）。MA₁ の弱い形の無矛盾性（Baumgartner, Laver, Shelah） | D | 残 |
| IM13 | 09 | CH+2^{ω₁}>ω₂ と大きさ ω₂ の極大概素族の存在の無矛盾性（演習 A8） | C | 残 |
| IM14 | 09 | CH+MA₁ のもとで大きさが ω₁ と 2^{ω₁} の真に間の極大概素族はない | B | 残 **済（2026-12-22、set:ma-one-p1）** |
| IM15 | 08 | 第一成分も一般のよい名前にした別定義でも値・充満性が成り立ち、ω₂-c.c. も保たれる（演習 D5） | C | 残 |
| IM16 | 09 | 定理のモデルは SL₁ も満たす。CH のもとで P₁↔SL₁（van Douwen、演習 A2） | C | 残 |
| IM17 | 08 | 固有な p.o. の可算台反復は固有で ω₁ を保つ（Shelah）。ラヴァーのボレル予想の証明は可算台反復を使い、一般論より前 | C/D | 残 |
| IM18 | 09 | 有限台では実数が加わって CH が壊れうる（定理の hypcheck） | B | 残（IM9 の例 Fn(ω,2) が実数を加えるので 1 文で済む） **済（2026-12-22、（set:iteration-check-names, set:cohen-not-ma を引用））** |

### 01-foundations/04-set-theory/04-consistency-proofs（2026-12-05 の見直しで作成）

見直しの担当が拾ったもの。Kunen（1980）第 IV 章の本文と照らした。06 の定理 set:no-finitistic-con-inaccessible と set:no-omega-model は、ZF を含む理論の第二不完全性定理（CF9）と形式化された意味論（CF7・CF10）に依存する。規則のうえでは A にあたるが、重いので C とした（hypcheck に未証明と明記）。番号の CK は 03・04 の分（偏微分方程式の CH と重ならないよう付け替えた）。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| CR01-1 | 01 | 構文論的な証明により「$\mathrm{Con}(T)\to\mathrm{Con}(S)$」が算術の中で証明できる（算術化・形式化そのもの） | C | 残（算術化の系列で扱う） |
| CR02-1 | 02 | 基本演算の Δ₀ による言い換え (a)〜(n) の右辺の同値は外延性と定義から示される（各式の確認は書いていない） | B | 残（短く、全部書くと 1 ページ弱） **済（2026-12-22、（set:absolute-basic-notions の後の確認の列 (d)〜(n)））** |
| CR02-2 | 02 | $A\times B$ は冪集合の公理なしで、置換と和集合で存在する | B | 済（2026-12-05、式を本文に書いた） |
| CR02-3 | 02 | 「基数である」は ZF の推移的なモデルについて絶対的でない（可算推移的モデルの $\omega_{1}$） | C | 03 の問題で扱う（可算推移的モデルの存在は仮定） **済（2026-12-22、set:ctm-exists, set:prob-ctm-omega-one への参照）** |
| CK1 | 03 注意 ZF⁻⁻ | ZF⁻⁻ の中で WF は ZF を満たし、Con(ZF⁻⁻)→Con(ZF)（Kunen IV §4 の注意） | B | 残（WF・US の相対化を Set 述語つきでやり直すので 1〜2 ページ） **済（2026-12-22、set:zf-minus-minus, set:zfmm-basic-constructions, set:zfmm-all-sets, set:us-class, set:us-）** |
| CK2 | 03 系 AC→AC^WF の後 | 逆 AC^WF→AC は ZF⁻ で証明できない（Con(ZFC⁻) のもとで、AC^WF かつ ¬AC が ZF⁻ と無矛盾。Kunen IV 演習 23〜25、クワインの原子とフレンケル–モストフスキの方法） | C | 残 |
| CK3 | 03 補足・関連する結果 | Δ₁ の概念は推移的なモデルについて絶対的、Σ₁ の概念は上に保たれる（レヴィの階層） | C | 残 **済（2026-12-22、set:sigma-one, set:sigma-one-upward）** |
| CK4 | 03 本文・問題 | 可算な推移的モデルの存在（「反映定理の後で可能」。問題では仮定として明示） | C | 残（05-reflection 以降で扱う。仮定として明示済み） **済（2026-12-22、set:ctm-exists への参照）** |
| CK5 | 03 補足 | シェーンフィールドの絶対性定理は Σ¹₂ 文の絶対性を述べる別の結果である | D | 残 |
| CK6 | 04 §強到達不能基数の非存在の前文 | κ が強到達不能なら、基数算術の基本的な概念は H(κ) について絶対的（Kunen IV 演習 2） | B | 残（基数性・共終数・2^λ<α は補題 set:inaccessible-absolute の Step 1〜3 で示してある） **済（2026-12-22、set:h-kappa-cardinal-arithmetic）** |
| CK7 | 04 補足・前提の検討 | （AC）κ>ω について H(κ)=R(κ) ⟺ κ=ℶ_κ（Kunen IV 演習 5） | B | 済（2026-12-05。補足に証明を書いた） |
| CK8 | 04 補足・関連する結果 | 空でない非可算なグロタンディーク宇宙は、ちょうど強到達不能 κ に対する R(κ) である | B | 残（数段落で書けるが、宇宙の定義の流儀を確かめる必要がある） **済（2026-12-22、set:grothendieck-universe, set:universe-characterization）** |
| CK9 | 04 補足・関連する結果 | 空集合と R(ω) もグロタンディーク宇宙の定義を満たす | B | 残（「同様に確かめられる」とだけ書いた。1 段落で証明できる） **済（2026-12-22、set:universe-trivial）** |
| CK10 | 04 本文（系の後） | ZFC の中で ZFC+∃κ Si(κ) のモデルは作れない | C | 補遺のページの定理 set:no-finitistic-con-inaccessible で扱い済み（\see） **済（2026-12-22、pt:zf-no-self-model への参照）** |
| CK11 | 04 補足 | 特異な κ について H(κ) が置換公理を満たすか | C | 残（ページでは主張していない。「調べていない」と書いてある） **一部（2026-12-22、set:h-kappa-singular-replacement。特異なアレフの不動点は未調査）** |
| CK12 | 04 補足・関連する結果 | 正則な θ の H(θ) の初等部分構造が後の章で頻繁に使われる | D | 残 |
| CF1 | 05 | set:finite-fragment-absoluteness（絶対性の結果は ZF−P の有限個の公理で足りる）。証明は個々の証明を見直すメタの確認の要点 | A | 済（2026-12-05。要点の証明あり。メタの主張なので一つの形式的な証明にはならない） |
| CF2 | 05 | 置換公理を除いた ZF のもとで、反映の図式（推移的集合の形）と置換公理は同値 | B | 済（2026-12-05。補足に証明） |
| CF3 | 05 | Kunen 演習 10：ある文 θ が R(β) について絶対的なら β=ω_β | B | 残 **済（2026-12-22、set:theta-aleph-fixed-point, set:aleph-fixed-points-unbounded）** |
| CF4 | 05 | NBG は有限公理化でき、ZF の保存拡大 | C | 残 **済（2026-12-22、set:nbg-conservative）** |
| CF5 | 05 | ZFC が無矛盾なら ZFC は ZFC の集合モデルの存在を証明できない（導入。CF9 と同じ） | C | 残（\see） **済（2026-12-22、pt:zf-no-self-model）** |
| CF6 | 06 | 証明の相対解釈（set:interpretation-proof）の有限的な証明（一般の M,E での導出の書き換え。E=∈ の場合は set:relativized-derivation で済） | B | 残 **済（2026-12-22、set:interpretation-derivation-finitary）** |
| CF7 | 06 | 形式化された構文論・充足関係と、ZF での完全性定理（set:formalized-semantics） | C | 残 **済（2026-12-22、pt:zf-con, pt:zf-completeness）** |
| CF8 | 06 | 二つの真理概念の一致（set:relativization-vs-satisfaction）。⊨ の形式的な定義がないので方針だけ | C | 残 **済（2026-12-22、pt:zf-two-truths）** |
| CF9 | 06 | ZF を含む理論の第二不完全性定理（set:second-incompleteness-zf）。set:no-finitistic-con-inaccessible と set:no-omega-model が依存する | C | 残 **済（2026-12-22、pt:zf-con-unprovable, pt:zf-no-self-model）** |
| CF10 | 06 | ZFC⊢CON(ZFC−P)、ZFC+I⊢CON(ZFC)（set:con-weaker-theories。方針のみ） | C | 残 **一部（2026-12-22、2 は set:inaccessible-proves-con-zfc。1 は未証明）** **済（2026-12-22 追記、1 は set:zfc-proves-con-zfc-minus-p。妥当な表現について）** |
| CF11 | 06 | 再帰的な関係の表現可能性（Kunen I §14） | C | 残 **済（2026-12-22、pt:zf-representability）** |
| CF12 | 06 | 有限的な議論は ZFC で形式化できる（作業仮説） | D | 残 |
| CF13 | 06 | ω モデルの基本事項 2（コンパクト性による非 ω 初等拡大） | B | 残（初等拡大の定義がモデル理論の系列にあり、prereq にない） **済（2026-12-22、set:omega-model-non-omega-extension）** |
| CF14 | 06 | ω モデルの基本事項 3（省略型定理による、ω モデルで整礎でない初等拡大） | C | 残 |
| CF15 | 06 | ZFC−Inf は PA で解釈できる（Kunen 演習 30） | C | 残 |
| CF16 | 06 | PA は直観主義的に無矛盾（Kleene 1952） | D | 残 |
| CF17 | 06 | Kunen の例（S が自分自身の弱い意味の集合モデル R(b) を定義する）の細部と、演習 32 の一般化 | B | 残 **済（2026-12-22、pt:weak-self-model）** |
| CF18 | 06 | 大きな基数は無矛盾性の強さでほぼ一列に並ぶ（経験的な観察） | D | 残 |
| CF19 | 06 | χ_S は「妥当な」ものを選ぶ必要がある（Kunen 演習 36） | B | 残 **済（2026-12-22、pt:feferman-zf）** |

### 01-foundations/06-category-theory/07-operads（2026-12-05 の見直しで作成。資料なし）

見直しの担当が拾ったもの。本文の証明が依存していた A（OP6：対称版 Ass がオペラッドであること）は本文で証明した。07 の分類空間の命題は「実現と有限積の交換」（OQ15）を命題の仮定として明示しているので C とした。出典の年（May 1972、Eckmann–Hilton 1962、Artin 1925、McDuff–Segal 1976 など）は確かめていない。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| OP1 | 01 | 懸垂 ΣZ は Z×I の上面・底面・基点の線分を一点につぶしたものと同相（cat:suspension-loop の最後の文） | B | 済（2026-12-05、補題 cat:suspension-cylinder） |
| OP2 | 01 | 注意：随伴とホモトピーの両立から π_n(ΩX)≅π_{n+1}(X) | B | 残（別ページ候補。ホモトピー群の系列で扱うのが自然） **済（2026-12-22、cat:suspension-loop-homotopy, cat:iterated-loop-stabilization）** |
| OP3 | 01 | 補足：コンパクト生成ハウスドルフ空間ではすべての Y で −∧Y ⊣ Map_*(Y,−) となり、スマッシュ積は対称モノイダル（単位は 2 点空間） | C | 残 |
| OP4 | 01 | 補足：Top_* でスマッシュ積は一般には結合的でない（具体的な反例） | C | 残（理由は本文に書いた） |
| OP5 | 01 | 資料：Mac Lane CWM 第 2 版 §VII.9 | D | 残 |
| OP6 | 02 | 対称版 Ass は対称オペラッド（例 3。定理 cat:ass-com-algebras.3 と 03 の π₀C₁≅Ass が依存） | A | 済（2026-12-05、命題 cat:ass-operad と補題 cat:ass-universal） |
| OP7 | 02 | End_X の同変性（cat:endomorphism-operad の Step 3）と C₁ の結合律・同変性（03 の Step 1）は「添字の計算」として省略 | B | 残（定義を展開するだけ。必要なら書く） **済（2026-12-22、cat:symmetric-operad, cat:endomorphism-operad, cat:little-intervals-properties）** |
| OP8 | 02 | Lie(k) の次元は (k−1)! | C | 残 **済（2026-12-22、cat:free-lie-algebra, cat:free-lie-basic, cat:left-normed-lemma, cat:lie-operad-dimension）** |
| OP9 | 02 | 注意：種の圏は合成積でモノイダル圏になり、対称オペラッドはそのモノイドと同じもの（本文で「証明を省く」と明記） | B | 残（別ページ候補） **済（2026-12-22、cat:species-monoidal, cat:operads-are-monoids）** |
| OP10 | 02 | 補足：Q(0)=∅ のとき、種の合成は指数型生成関数の合成に対応する | C | 残 **済（2026-12-22、cat:species-egf, cat:composition-free-action, cat:composition-egf）** |
| OP11 | 02 | オペラッドは May（1972）で導入された | D | 残 |
| OP12 | 03 | 注意 1：A∞ 構造はスタシェフの結合多面体 K_n で記述される | C | 残 |
| OP13 | 03 | 注意 2：モーア・ループ空間は ΩX とホモトピー同値な（厳密に結合的な）位相モノイド | B | 残（数ページ。別ページ候補） **済（2026-12-22、cat:moore-loop-monoid, cat:moore-loop-equivalence）** |
| OP14 | 03 | 注意 3：認識定理（π₀ が群の C₁ 代数 Y は ΩBY と弱ホモトピー同値。スタシェフ、メイ） | C | 残（条件を外せない例は本文で証明した） |
| OP15 | 03 | hypcheck：全埋め込みを許すと π₀ が増え、並び順と向きを固定した部分は凸 | B | 残（短いが本文で使わない） **済（2026-12-22、cat:embedding-intervals）** |
| OP16 | 03 | 補足：有限表示群は閉 4 次元多様体の基本群として現れる。語の問題は決定不能（ノビコフ、ブーン） | C | 残 |
| OP17 | 03 | 小区間・小円板オペラッドは Boardman–Vogt と May による | D | 残 |
| OP18 | 04 | 例 1：中心をとる写像 C_n(k)→Conf_k(ℝⁿ) はホモトピー同値。C_n(2)≃S^{n−1}（注意・補足の π₁C₂(2)=ℤ もこれによる） | C | 残 **済（2026-12-22、cat:cube-coordinates, cat:cubes-configuration-equivalence, cat:two-cubes-sphere）** |
| OP19 | 04 | 例 2：小円板オペラッドは C_n と同値。C_∞(k) は可縮。E₁ は A∞ | C | 残 |
| OP20 | 04 | 例 3：メイの認識定理（1972） | C | 残 |
| OP21 | 04 | 補足：C_{n+1} 代数は安定化に沿って C_n 代数になり、Ω^{n+1}X=Ωⁿ(ΩX) と両立する | B | 残（制限は定義から。両立は同相の座標の確認だけ） **済（2026-12-22、cat:iterated-loop-stabilization）** |
| OP22 | 04 | 補足：π_n(S^m) はどの有限個も計算可能（E. Brown, 1957） | D | 残 |
| OP23 | 04 | 小立方体オペラッドは Boardman–Vogt による | D | 残 |
| OQ1 | 05-eckmann-hilton | エックマン–ヒルトンの論法の出典 B. Eckmann–P. Hilton (1962) | D | 残（未確認。UNSURE） |
| OQ2 | 05-eckmann-hilton | 注意 3：二重モノイダル圏（交換が同型）は組紐モノイダル圏、もう一段で対称（Joyal–Street 1993） | C | 残 |
| OQ3 | 05-eckmann-hilton | hypcheck：単位が（基点を止めた）ホモトピーでのみ成り立つ H 空間でも $\pi_{1}$ は可換 | B | 済（2026-12-05。hypcheck に理由を書いた） |
| OQ4 | 05-eckmann-hilton | 補足：交換法則を分配法則に替えると結論は出ない／片方だけが単位元をもつと結論は出ない | B | 済（2026-12-05。反例を書いた） |
| OQ5 | 06-e2-braided | 組紐関係 $\sigma_{i}\sigma_{i+1}\sigma_{i}=\sigma_{i+1}\sigma_{i}\sigma_{i+1}$ が $\pi_{1}(\mathcal{C}_{2}(k)/\Sigma_{k})$ で成り立つ | B（重い：明示的なホモトピーが要る） | 残（別ページ候補） **済（2026-12-22、cat:braid-relation-topological）** |
| OQ6 | 06-e2-braided | アルティンの定理（$\pi_{1}=B_{k}$、純組紐群、$K(B_{k},1)$）、E. Artin 1925、Fox–Neuwirth 1962 | C | 残 |
| OQ7 | 06-e2-braided | $\mathcal{C}_{2}(k)/\Sigma_{k}\simeq\operatorname{UConf}_{k}(\mathbb{R}^{2})$ | C | 残 **済（2026-12-22、cat:equivariant-quotient-equivalence, cat:cubes-unordered-configuration）** |
| OQ8 | 06-e2-braided | フィエドロヴィッチの定理（$\Pi_{1}\mathcal{C}_{n}$ 代数＝モノイダル／組紐／対称モノイダル圏） | C | 残 |
| OQ9 | 06-e2-braided | 補足：$\Omega^{2}X$ の二回の入れ替えのループは一般に可縮でない | C | 残 |
| OQ10 | 06-e2-braided | 補足：$\mathcal{C}_{3}(2)\simeq S^{2}$、$\pi_{1}\mathcal{C}_{3}(2)=0$ | C | 残 **済（2026-12-22、cat:two-cubes-sphere, cat:double-swap-generator）** |
| OQ11 | 06-e2-braided | 補足：組紐群の語の問題は決定可能（ガーサイド）で、多項式時間の解法がある | D | 残 |
| OQ12 | 07-infinite-loop | 例 3：$R_{1}\times R_{2}$ 上の有限生成射影加群は $P_{1}\times P_{2}$ の形、$K_{0}$ は直和 | B | 済（2026-12-05） |
| OQ13 | 07-infinite-loop | 例 4：$K_{0}(R)$ で $[P]=[Q]$ $\iff$ 安定同型 | B | 済（2026-12-05） |
| OQ14 | 07-infinite-loop | 例 4：安定自由だが自由でない加群（$C(S^{2},\mathbb{R})$ と接ベクトル場） | C | 残 **済（2026-12-22、cat:stably-free-not-free）** |
| OQ15 | 07-infinite-loop | 事実 (P)：実現と有限積の交換（$\mathbf{CGHaus}$）。分類空間の基本性質 1・2・3・4 が依存（命題の文の中で「認める」と明示） | C | 残（命題の仮定として明示済み。証明するなら別ページ） |
| OQ16 | 07-infinite-loop | 注意 1：対称モノイダル圏の分類空間は $E_{\infty}$ 空間 | C | 残 |
| OQ17 | 07-infinite-loop | 注意 2：群完備化定理（McDuff–Segal 1976） | C | 残 |
| OQ18 | 07-infinite-loop | 注意 3・5：セガールの定理（1974）、キレンの代数的 $K$ 理論、$K_{1}(R)=GL(R)^{\mathrm{ab}}$ | C |一部（2026-12-24：$K_{1}=GL^{ab}$ は ha:kt-k1, ha:kt-whitehead-lemma。セガール・キレンは残る） |
| OQ19 | 07-infinite-loop | 注意 4：バラット–プリディ–キレンの定理 | C | 残 |
| OQ20 | 07-infinite-loop | hypcheck：組紐モノイダル圏からは一般に 2 重ループ空間までしか得られない | C | 残 |
| OQ21 | 07-infinite-loop | 補足：有限表示の可換モノイドの群完備化は同じ表示のアーベル群 | B | 済（2026-12-05。普遍性による理由を書いた） |
| OQ22 | 07-infinite-loop | 補足：$K_{0}(\mathbb{Z}[C_{p}])$ と $\mathbb{Q}(\zeta_{p})$ の類群／問題：$M_{n}(k)$ 上の射影加群の分類（問題文で認めてよいとした）・森田同値で $K_{0}$ が保たれる | C | 残 |

### 05-geometry-topology/01-general-topology/04-properties（2026-12-05 の見直しで作成）

見直しの担当が拾ったもの。A はない。本文の証明と hypcheck は、ページの中か前のページ・前提の系列で証明した結果だけに依存している。番号の GP は 01〜04、GQ は 05〜06、GR は 07〜09 の担当。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| GP1 | 01 | 正規 ⇔ 交わらない閉集合が関数で分離される（T₁ なしの定義のまま） | C | 後のページ top:urysohn-lemma で証明済み（\see） **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| GP2 | 01 | コンパクトなハウスドルフ空間は正規 | B | 02 の top:compact-hausdorff-normal で証明済み（\see） **済（2026-12-22、top:compact-hausdorff-normal への参照）** |
| GP3 | 01 | 正則かつリンデレーフなら正規（T₁ は不要） | B | top:regular-lindelof-normal（prereq の系列 08-counterexamples）で証明済み（\see） **済（2026-12-22、top:regular-lindelof-normal への参照）** |
| GP4 | 01 | コルモゴロフ商で T₀ になり、位相的な情報は変わらない | B | 残す（補足の比喩） **済（2026-12-22、top:kolmogorov-quotient）** |
| GP5 | 01 | ゾルゲンフライ平面・ニェミツキ平面は T₃ だが正規でない | C | 参照先で証明済み **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| GP6 | 02 | どの集合上にも単項でない超フィルターがない $\ZF$ のモデルがある | C | 残す（本文は「知られている」） **一部（2026-12-22、ω 上は set:feferman-no-ultrafilter。すべての集合の上は未証明）** |
| GP7 | 02 | ω₁ は（可算選択のもとで）点列コンパクトだがコンパクトでない | B | 点列コンパクト性は top:omega-one-space.3 で証明済み。非コンパクト性は本文に開被覆を書いた **済（2026-12-22、top:omega-one-space）** |
| GP8 | 02 | $\{0,1\}^{\R}$ はコンパクトだが点列コンパクトでない | B | 03 の補足で証明（2026-12-05） **済（2026-12-22、— への参照）** |
| GP9 | 02 | 論理のコンパクト性定理はストーン空間のコンパクト性と一致する | D | 残す（高い視点） |
| GP10 | 03 | 「コンパクトなハウスドルフ空間の直積はコンパクト」⇒ 超フィルター補題。超フィルター補題は選択公理より真に弱い | C | 残す（Jech を出典に挙げている） **一部（2026-12-22、UL が ZF で証明できないことは set:con-no-ultrafilter。UL が AC より真に弱いことは未証明）** |
| GP11 | 03 | カントール空間は選択公理なしでコンパクト | B | 残す（本文は「知られている」に直した） **済（2026-12-22、top:cantor-space-compact-zf）** |
| GP12 | 03 | カントール空間はカントール集合と同相 | B | 後のページ top:cantor-set-maps（\see） **済（2026-12-22、— への参照）** |
| GP13 | 03 | 点列コンパクト空間の可算直積は点列コンパクト（DC） | B | 証明済み（2026-12-05、補足） **済（2026-12-22、top:pres-countable-products への参照）** |
| GP14 | 03 | 非可算個の直積では点列コンパクト性が崩れる（$\{0,1\}^{\R}$） | B | 証明済み（2026-12-05、補足。ZF） **済（2026-12-22、top:compactness-variants-examples への参照）** |
| GP15 | 03 | アレクサンダーの準開基定理 | C | 残す（Engelking） **済（2026-12-22、top:alexander-subbase（とチコノフの定理の別証明の例））** |
| GP16 | 04 | 無限次元ノルム空間は局所コンパクトでない | C | 他系列の fa:compact-unit-ball（\see。局所コンパクトへの帰着は一文で書いた） **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| GP17 | 04 | $X$ がコンパクトでない局所コンパクトハウスドルフ空間なら、一点コンパクト化は最小、$\beta X$ は最大のコンパクト化 | B | 残す（本文は「知られている」） **済（2026-12-22、top:one-point-minimal）** |
| GP18 | 04 | $\N$ の一点コンパクト化は $\{0\}\cup\{1/n\}$、$\omega+1$ と同相 | B | 一意性の命題と top:order-topology-base の例で足りる（「同様に」のまま） **済（2026-12-22、（例の本文））** |
| GP19 | 04 | 局所コンパクトでもハウスドルフでなければ、コンパクトな閉近傍があるとは限らない | B | 証明済み（2026-12-05、hypcheck に特定点位相の例） **済（2026-12-22、top:lch-neighborhood-base への参照）** |
| GQ1 | 05 | ハウスドルフ空間では弧状連結 ⇔ 弧連結（Engelking） | C | 残（知られている。反例は追加済み） **済（2026-12-22、top:hausdorff-path-arc, top:path-contains-arc）** |
| GQ2 | 05 | 局所弧状連結なら連結成分＝弧状連結成分で、成分は開 | B | 09 の top:path-components-open で証明済み（\see） **済（2026-12-22、top:path-components-open への参照）** |
| GQ3 | 05 | カントール集合・カントール空間は完全不連結 | B | **済（2026-12-05）** |
| GQ4 | 05 | ハウスドルフ性を外すと弧状連結でも弧連結でない | B | **済（2026-12-05）**（二点空間の例） |
| GQ5 | 05 | H₀ は弧状連結成分の上の自由アーベル群 | C | 代数的位相幾何の at:singular-h0-point で証明済み（\see） **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| GQ6 | 06 | S¹ は D² のレトラクトでない | C | at:no-retraction-disk で証明済み（\see） **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| GQ7 | 06 | ゾルゲンフライ平面・ニェミツキ平面は正則だが正規でない | C | 反例の系列で証明済み（\see） **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| GQ8 | 06 | デュグンジの拡張定理（J. Dugundji, 1951） | C | 06-metric-spaces/08 で証明済み（\see） **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| GQ9 | 06 | 距離空間では DC を使わない明示的な延長がある | B | 残（知られている） **済（2026-12-22、top:tietze-metric-zf）** |
| GQ10 | 06 | ZF だけでウリゾーンの補題が証明できるか | D | 残（扱わないと明記） |
| GQ11 | 06 | ℝ・[−1,1] は正規空間の閉部分空間への埋め込みに対して移入的 | B | 本文の定理の言い換えで足りる（証明不要） **済（2026-12-22、— への参照）** |
| GR1 | 07-stone-cech | 正則だが完全正則でない T₁ 空間がある（ティホノフのコルク抜き。Steen–Seebach） | C | 残す **済（2026-12-22、top:mysior-space, top:mysior-properties）** |
| GR2 | 07-stone-cech | βN は N 上の超フィルターの空間と同一視でき、濃度は 2^𝔠 | C | 残す（基本性質 II の top:beta-n-cardinality で証明済み。\see） **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| GR3 | 07-stone-cech | N 上に非単項超フィルターがあることは ZF では証明できない（Jech） | C | 残す **済（2026-12-22、set:con-no-ultrafilter）** |
| GR4 | 07-stone-cech | 一点コンパクト化は、非コンパクトな局所コンパクトハウスドルフ空間の最小のコンパクト化である | B | 残す（剰余を一点につぶす議論と、稠密な局所コンパクト部分空間が開であることが要る） **済（2026-12-22、top:one-point-minimal）** |
| GR5 | 07-stone-cech | コンパクトハウスドルフ空間は連続関数環から復元できる（ゲルファント–コルモゴロフ、ゲルファント–ナイマルク） | C | 残す **済（2026-12-22、fa:gelfand-ck, fa:commutative-gelfand-naimark への参照）** |
| GR6 | 07-stone-cech | β は包含関手 CHaus→Tych の左随伴になり、CHaus は反射部分圏（高い視点） | B | 残す（普遍射から随伴を作る圏論の結果 cat:adjunction-from-universal の当てはめ） **済（2026-12-22、top:stone-cech-functor）** |
| GR7 | 07-stone-cech | ニェミツキ平面は完全正則だが正規でない | C | 残す（反例の系列 top:niemytzki-plane） **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| GR8 | 08-paracompactness | 距離空間はパラコンパクト（A. H. Stone 1948） | C | 残す（距離空間の系列 top:stone-paracompact） **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| GR9 | 08-paracompactness | ω₁ はパラコンパクトでない | C | 残す（基本性質 II の問題 top:prob-cc-paracompact。\see） **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| GR10 | 08-paracompactness | 台の局所有限性を仮定しない 1 の分割が任意の開被覆についてあれば、パラコンパクトである（Engelking の同値 (i) の逆向き） | C | 残す **済（2026-12-22、top:partition-of-unity-converse）** |
| GR11 | 08-paracompactness | マイケルの定理（σ局所有限な細分）、正則リンデレーフ空間はパラコンパクト | C | 残す（基本性質 II。\see） **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| GR12 | 08-paracompactness | パラコンパクト性は閉部分空間に遺伝する | B | 済（2026-12-05、補足に選択を使わない証明） |
| GR13 | 08-paracompactness | パラコンパクト空間上の連続関数の層は細層で、高次の層コホモロジーが消える | C | 残す **済（2026-12-22、cat:soft-examples, cat:soft-surjective への参照）** |
| GR14 | 08-paracompactness | 1 の分割の使いどころ（リーマン計量、ベクトル束の内積、ド・ラームの定理） | C | 残す **済（2026-12-22、mfd:fiber-metric-existence, mfd:de-rham-theorem, mfd:generalized-mv-forms への参照）** |
| GR15 | 08-paracompactness | ゾルゲンフライ直線はパラコンパクト、ゾルゲンフライ平面は正規でない | C | 残す（反例の系列 top:sorgenfrey-paracompact・top:sorgenfrey-plane） **済（2026-12-22、既に参照あり（以前の作業） への参照）** |
| GR16 | 09-local-connectedness | 位相幾何学者のサイン曲線は y 軸上の点で局所連結でない | B | 済（2026-12-05、例 3 に証明） |
| GR17 | 09-local-connectedness | ハーン–マズルキェヴィチの定理（ペアノ連続体は [0,1] の連続像） | C | 残す **済（2026-12-22、top:hahn-mazurkiewicz）** |
| GR18 | 09-local-connectedness | [0,1] の連続像でハウスドルフなものは距離化可能 | C | 残す **済（2026-12-22、top:perfect-image-metrizable への参照）** |
| GR19 | 09-local-connectedness | マズルキェヴィチ–ムーアの定理（局所連結なコンパクト距離空間の連結な開集合の二点は弧で結べる） | C | 残す **済（2026-12-22、top:mazurkiewicz-moore）** |
| GR20 | 09-local-connectedness | 同じ方法で [0,1] から [0,1]^n・[0,1]^N への連続な全射が作れる | B | 残す（方法は補足に書いた。直積位相が距離 Σ2^{-n}∣s_n−t_n∣ で与えられることは示していない） **済（2026-12-22、top:hilbert-cube-curve）** |
| GR21 | 09-local-connectedness | 次元（被覆次元など）は同相写像で保たれ、連続な全射は次元を上げうる | C | 残す |
| GR22 | 09-local-connectedness | {0,1}^N のコンパクト性は選択公理を使わずに示せる | B | 残す **済（2026-12-22、top:cantor-space-compact-zf）** |

### 05-geometry-topology/03-algebraic-geometry/02-schemes（2026-12-05 の見直しで作成。資料なし）

見直しの担当が拾ったもの。番号の SK は 01〜03、SN は 04〜06、SO は 07〜09 の担当。A は 6 件（SK11・SK12・SN20・SO1・SO2・SO26）で、すべて本文で証明した。09 のリーマン–ロッホの定理が依存する (F1) セールの有限性定理と (F2) 曲線上の高次コホモロジーの消滅（SO24・SO25）は重いので C とし、定理の仮定として明示している。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| SK1 | 01 | 非可換環では素イデアルの逆像が素とは限らない（Spec が関手的にならない） | B | 証明済み（2026-12-05、補足。$k\times k\subset M_{2}(k)$） **済（2026-12-22、（補足内））** |
| SK2 | 01 | 体上の有限生成代数どうしの代数の準同型で、極大イデアルの逆像は極大（零点定理） | B | 残す（remark。零点定理は前提の系列 ag-varieties） **済（2026-12-22、ag:maximal-preimage-finite-type）** |
| SK3 | 01 | 体上有限生成代数なら、選択公理を使う箇所の多くは零点定理で避けられる | B | 残す（hypcheck の注意） **済（2026-12-22、ag:fg-algebra-choice-free, ag:spec-fg-choice-free）** |
| SK4 | 01 | Spec Z[x] の分類で使う、原始的既約多項式の生成する主イデアルが Q[x] 側の素イデアルの縮約になる（ガウスの補題） | B | 残す（解答の中で名前で引用。ラベル未付与） **済（2026-12-22、（解答内））** |
| SK5 | 01 | 閉点と既約成分は準素分解で計算できる | C | 残す（ag:page-affine-sets の補足へ） **一部（2026-12-22、ring:primary-decomposition, ring:embedded-prime, ag:spec-topology への参照）** |
| SK6 | 01 | ゲルファント双対性（コンパクトハウスドルフ空間と可換 C* 環） | C | 残す（高い視点） **済（2026-12-22、fa:gelfand-ck, fa:commutative-gelfand-naimark への参照）** |
| SK7 | 02 | 代数閉体上の多様体 V から t(V) へのスキーム化、関手 t は充満忠実 | C | 残す（本文は「知られている」。アフィンの場合は ag:morphisms-coordinate-rings と比較） **済（2026-12-22、ag:t-space-topology, ag:t-affine, ag:t-variety-scheme, ag:t-morphism-properties, ag:t-full）** |
| SK8 | 02 | X↦h_X は充満忠実で、スキームはアフィン開被覆をもつザリスキ層として特徴づけられる | B（充満忠実）／C（特徴づけ） | 残す（「知られている」） **済（2026-12-22、ag:functor-of-points-fully-faithful）** |
| SK9 | 02 | 有限表示の環なら、射は生成元の像と関係式で決まる | B | 残す（多項式環と剰余環の普遍性からただちに。問題の解答で同じ議論をしている） **済（2026-12-22、ag:morphisms-to-finite-presentation）** |
| SK10 | 02 | エタール位相などで局所的にスキームな関手として代数空間・代数的スタックに一般化される | D | 残す（「知られている」） |
| SK11 | 02 | アフィンスキームの主開集合 $D(f)$ は局所環付き空間として $\operatorname{Spec}A_{f}$ と同型（開部分スキームがスキームであること） | A | 証明済み（2026-12-05、定義の段落） |
| SK12 | 02 | 主開集合の基底の上の層の射は、層の射に一意に延びる | A | 証明済み（2026-12-05、ag:morphisms-to-affine Step 3） |
| SK13 | 03 | アフィンスキームの閉部分スキームはすべて Spec A/I の形 | C | 後のページ ag:closed-subschemes-affine（\see） **済（2026-12-22、既に参照あり への参照）** |
| SK14 | 03 | 一般のスキームの閉集合に被約誘導構造がただ一つ入る | C | 残す（本サイト未収録。アフィンは本文） **済（2026-12-22、ag:vanishing-ideal-sheaf, ag:reduced-induced-structure）** |
| SK15 | 03 | 有限表示の射についての極限の議論（EGA IV 第 8 節） | C | 残す（「知られている」） |
| SK16 | 03 | 完全体上では被約と幾何的に被約が一致する | B | 残す（本文は「知られている」。体の側は fld:perfect-separably-generated） **済（2026-12-22、ag:tensor-separable-reduced, ag:perfect-geometrically-reduced）** |
| SK17 | 03 | 優秀環：体・Z・完備ネーター局所環は優秀で、優秀環上有限型は優秀（EGA IV 第 7.8 節） | C | 残す（「知られている」） |
| SK18 | 03 | 局所環付き空間の圏にもファイバー積があり、スキームのものと一致する | C | 残す（本サイト未収録） |
| SK19 | 03 | 正規性（整閉整域の局所化）がアフィン局所性の (i)(ii) をみたす | B | 残す（補足。正規性の局所性は ring-localization の系列で示せる） **済（2026-12-22、ag:normal-affine-local）** |
| SK20 | 03 | 体や Z 上有限型のスキームでは永田の病理が起こらない | C | 残す（SK17 による） |
| SK21 | 03 | 素数の分解はファイバーの形として読める（代数的整数論で扱う） | D | 残す |
| SK22 | 03 | ファイバーはグレブナー基底などの計算機代数で具体的に計算できる | D | 残す **済（2026-12-23、ring:elimination-theorem, ring:closure-theorem）** |
| SN1 | 04 | 付値判定法の逆（X ネーターなら、一意性から分離的） | B（数ページ。付値環の存在定理を使う。別ページ候補） | 残 **済（2026-12-22、ag:valuative-separated-converse）** |
| SN2 | 04 | 固有性の付値判定法（有限型・X ネーター） | B（数ページ。別ページ候補） | 残 **済（2026-12-22、ag:valuative-universally-closed, ag:valuative-proper）** |
| SN3 | 04 | P^n_A → Spec A は固有（A ネーター。一般の A も） | B（SN2 から） | 残 **済（2026-12-22、ag:projective-space-proper）** |
| SN4 | 04 | クラトフスキ–ムルフカ（コンパクト ⇔ 任意の T で X×T→T が閉） | C（位相の系列：top:kuratowski-perfect の特別な場合。\see 済み） | 残 **済（2026-12-22、既に参照あり への参照）** |
| SN5 | 04 | 完備だが射影的でない多様体（永田・広中） | C | 残 |
| SN6 | 04 | 永田のコンパクト化 | C | 残 |
| SN7 | 04 | SGA 4 の Rf_! の定義に永田のコンパクト化を使う／EGA I（1960）の前スキームと 1971 年版の用語の変更 | D | 残 |
| SN8 | 04 | 一般の A で P^n_A → Spec A が普遍的に閉（中山の補題による証明） | B | 残 **済（2026-12-22、ag:projective-space-proper）** |
| SN9 | 04 | 実効的な零点定理（次数の評価） | C | 残 |
| SN10 | 04 | 「コンパクト連結複素多様体上の正則関数は定数」（似た定理） | C（複素解析） | 残 **済（2026-12-22、symp:complex-manifold, cx:scv-maximum-principle, cx:scv-identity-theorem への \see への参照）** |
| SN11 | 04 | 局所整域なら付値環でなくても一意性が成り立つ（hypcheck） | B（同じ証明で済むと本文に書いてある） | 本文で根拠あり **済（2026-12-22、ag:valuative-separated-local-domain）** |
| SN12 | 05 | 一般の O_X 加群ではアフィン上でも Γ が完全でない | B（反例の構成） | 残 **済（2026-12-22、ag:gamma-not-exact-non-qc）** |
| SN13 | 05 | 一般のスキームで閉部分スキーム ⇔ 準連接なイデアル層 | B（アフィンの定理を貼り合わせる。1 ページ程度） | 残 **済（2026-12-22、ag:closed-subschemes-ideal-sheaves）** |
| SN14 | 05 | 準コンパクト・準分離な射による準連接層の順像は準連接 | B | 残 **済（2026-12-22、ag:qc-pushforward）** |
| SN15 | 05 | 準連接層の圏はグロタンディーク圏（移入的分解が使える） | C | 残 |
| SN16 | 05 | ガブリエルの再構成定理（とその拡張） | C | 残 |
| SN17 | 05 | セール FAC（1955）・岡・カルタンの歴史 | D | 残 |
| SN18 | 05 | スワンの定理／アフィン上の局所自由層と有限生成射影加群の対応 | C／B | 残 **済（2026-12-22、ag:locally-free-projective-affine）** |
| SN19 | 05 | 加群の圏はザリスキ位相についてスタック（高い視点） | C | 残 **済（2026-12-22、ag:sheaf-gluing, ag:qc-gluing）** |
| SN20 | 06 | 次数付き加群の層 $\widetilde{M}$ の茎と $D_{+}(f)$ 上の形、準連接性（ねじれ層の性質の証明が依存） | A | 済（2026-12-05、補題 ag:graded-tilde-local） |
| SN21 | 06 | A=k のとき Proj k[x] の閉点 ⇔ P^n の点、射影多様体 ⇔ Proj S/p の閉点 | B（零点定理） | 残 **済（2026-12-22、ag:projective-space-closed-points）** |
| SN22 | 06 | S が S₁ の有限個で生成されれば Proj S → Spec S₀ は固有 | B（SN2 による） | 残 **済（2026-12-22、ag:proj-proper）** |
| SN23 | 06 | 全射な次数付き準同型 S→T で Proj T → Proj S は閉埋め込み、P^n_A の閉部分スキームは Proj A[x]/I | B | 残 **済（2026-12-22、ag:proj-closed-immersion, ag:closed-subschemes-projective-space）** |
| SN24 | 06 | ハーツホーンと EGA の射影的な射の定義の一致範囲 | C | 残 |
| SN25 | 06 | P^n の普遍性（可逆層と生成する切断の組） | B（φ^* の定義が要る。別ページ候補） | 残 **済（2026-12-22、ag:pullback-module, ag:pullback-basic, ag:projective-space-universal）** |
| SN26 | 06 | P(1,1,2) の O(1) は可逆でない（hypcheck） | B | 残 **済（2026-12-22、ag:twisting-not-invertible）** |
| SN27 | 06 | 相対 Proj・爆発 | C | 残 |
| SN28 | 06 | セールの定理（F(n) は n≫0 で大域切断で生成される） | B（1〜2 ページ。別ページ候補） | 残 **済（2026-12-22、ag:twisted-sheaf, ag:twist-local-form, ag:twist-extension, ag:serre-global-gener）** |
| SN29 | 06 | Γ_*(F) から F が復元される | B | 残 **済（2026-12-22、ag:gamma-star, ag:graded-tilde-twist, ag:gamma-star-recovers）** |
| SO1 | 07 | $\mathcal{L}(D)$ が可逆層で代表によらず、$\mathcal{L}(D)\cdot\mathcal{L}(D')=\mathcal{L}(D+D')$（ag:picard-group。ag:cacl-pic が依存） | A | 済（2026-12-05、定義の中に理由を書いた） |
| SO2 | 07 | $\mathbb{P}^{n}_{k}$ は局所分解的（ag:pic-projective-space） | A | 済（2026-12-05、一意分解環の局所化で示し、ring:regular-ufd への依存を外した） |
| SO3 | 07 | $\mathcal{L}(D)\otimes\mathcal{L}(D')\cong\mathcal{L}(D+D')$ で ag:cacl-pic は群の同型（注意「群の構造」） | B | 残（層のテンソル積が未定義。別ページ候補） **済（2026-12-22、ag:sheaf-tensor-product, ag:sheaf-tensor-basic, ag:pic-cocycle, ag:dual-invertib）** |
| SO4 | 07 | $\operatorname{Pic}X\cong\check{H}^{1}(X,\mathcal{O}_{X}^{\times})$（同上） | B | 残 **済（2026-12-22、ag:refinement-cocycle, ag:pic-cech）** |
| SO5 | 07 | 因子の二つの見方はヴェイユとカルティエによる | D | 残 |
| SO6 | 07 | 正則局所環は一意分解環はアウスランダー＝ブクスバウム 1959 年（定理自体は ring:regular-ufd で証明済み） | D | 残 |
| SO7 | 07 | ピカールスキームの存在（FGA）、曲線ではその連結成分がヤコビ多様体 | C |残（2026-12-23：解析的な Pic⁰(X) ≅ J(X) は cx:pic-zero-jacobian。スキームの存在は残る） |
| SO8 | 07 | ハーツホーンは因子の節で分離性を仮定する（hypcheck） | D | 残 |
| SO9 | 07 | 正規の代わりに「余次元 1 で正則」でもヴェイユ因子・主因子・Cl が定義できる（hypcheck・補足） | B | 済（2026-12-05、ring:dvr-characterization.4 で根拠を書いた） |
| SO10 | 07 | ag:cacl-pic は整スキームならネーター性・正規性なしに成り立つ（補足） | B | 済（証明がそれらを使わないことを確認） |
| SO11 | 07 | 複素多様体で指数完全列により Pic と $H^{2}(X,\mathbb{Z})$ が結びつく（補足） | C | 残 |
| SO12 | 07 | 代数体の類群はミンコフスキーの評価で計算できる（補足） | C | 残（代数的整数論の系列） **済（2026-12-22、nt:class-group-finite への参照）** |
| SO13 | 07 | 余次元 2 以上を除いても Cl は不変、$\operatorname{Cl}(\mathbb{A}^{2}\setminus\{0\})=0$（補足） | B | 済（ag:cl-excision.2 から直ちに従う） |
| SO14 | 08 | $\mathcal{O}_{X}$ 加群の圏での導来関手はアーベル群の層のコホモロジーと一致（記法） | B | 残 **済（2026-12-22、ag:skyscraper-module-hom, ag:o-module-cohomology）** |
| SO15 | 08 | $\mathbb{P}^{1}_{A}$ で $q\ge2$ の $H^{q}(\mathcal{O}(m))=0$（交代チェック複体） | B | 残（交代チェック複体が未収録） **済（2026-12-22、ag:alternating-leray, ag:cech-alternating-affine（04-duality-surfaces/01） への参照）** |
| SO16 | 08 | グロタンディークの消滅定理 | C | 残 **一部（2026-12-22、ag:projective-vanishing-dimension）** |
| SO17 | 08 | $\mathbb{P}^{r}_{A}$ のコホモロジー (b)(c)(d)（$r=1$ の (c) は ag:cohomology-p1 で証明済み） | C | **済（2026-12-22、後の系列の ag:cohomology-projective-space への参照）** |
| SO18 | 08 | セールの FAC（1955 年）とグロタンディークの東北論文（1957 年）の内容 | D | 残 |
| SO19 | 08 | セールのアフィン性の判定法 | C | 残 **済（2026-12-22、ag:noetherian-closed-point, ag:affine-criterion-generators, ag:serre-affineness-criterion）** |
| SO20 | 08 | ハーツホーンはアフィン上の消滅にネーター性を仮定する（hypcheck） | D | 残 |
| SO21 | 08 | 射影的スキーム上の連接層のセールの有限性・消滅定理（補足） | C | 残 **済（2026-12-22、ag:serre-finiteness）** |
| SO22 | 08 | カルタンの定理 B、GAGA（補足） | C | 残 |
| SO23 | 08 | 計算機代数では次数付き加群の局所コホモロジーとして計算する（補足） | D | 残 |
| SO24 | 09 | (F1) セールの有限性定理（射影的スキーム上の連接層） | C | 残（リーマン–ロッホの仮定として明示。本文が依存するが重い） **済（2026-12-22、ag:serre-finiteness）** |
| SO25 | 09 | (F2) 曲線上で $q\ge2$ のコホモロジーが消える（グロタンディークの消滅定理） | C | 残（同上） **済（2026-12-22、ag:projective-vanishing-dimension への参照）** |
| SO26 | 09 | (F3) $H^{0}(X,\mathcal{O}_{X})=k$ | A | 済（2026-12-05、ag:curve-global-functions で (F1) から導いた） |
| SO27 | 09 | セール双対性、$\ell(K_{X})=g$、$\deg K_{X}=2g-2$ | C | 残 **一部（2026-12-22、ag:serre-duality-projective-space）** |
| SO28 | 09 | リーマン 1857 年、ロッホ 1865 年、グロタンディーク–リーマン–ロッホ 1957 年 | D | 残 |
| SO29 | 09 | 非特異平面曲線の種数 $(d-1)(d-2)/2$ | B | 残（SO17 に依存） **済（2026-12-22、ag:plane-curve-genus（04-duality-surfaces/03） への参照）** |
| SO30 | 09 | $k=\mathbb{C}$ で種数は位相的種数 | C | 残 |
| SO31 | 09 | 非特異射影モデルの存在 | C | 残 |
| SO32 | 09 | 特異曲線のカルティエ因子のリーマン–ロッホ（算術種数）（hypcheck） | B | 残 **済（2026-12-22、ag:integral-curve-points, ag:curve-local-order, ag:cartier-degree, ag:cartier-degree-well-）** |
| SO33 | 09 | 一般の体で $\chi(D)=\deg D+\chi(\mathcal{O}_{X})$（hypcheck） | B | 済（2026-12-05、同じ議論で従うことと、$1-g$ と書ける条件を明記） |
| SO34 | 09 | 曲面のリーマン–ロッホ、ヒルツェブルフ–リーマン–ロッホ（補足） | C | 残 **済（2026-12-22、ag:surface-riemann-roch への参照）** |
| SO35 | 09 | テイト・ワイルによる代数体のリーマン–ロッホの類似（補足） | C **一部（2026-12-23、ℚ の場合は nt:tate-riemann-roch。一般の代数体は残る）** |
| SO36 | 09 | ブリル–ネーターのアルゴリズム、ゴッパ符号の評価（補足） | D | 残 |
| SO37 | 09 | 曲線上の局所自由層の $\chi$ は階数と次数で決まる（高い視点） | C | 残 |
| SO38 | 09 | $g=0$ の曲線の $f$ が定める射 $X\to\mathbb{P}^{1}$ は同型（問題の解答の注） | C **済（2026-12-23、関数体の言葉で ag:ff-genus-zero-rational, ag:ff-degree-principal）** |

### 06-applied-mathematics/02-mathematical-physics/07-causality-singularities（2026-12-24、系列の作成時）

番号は CSG。境界の事実 A・B（ペンローズの定理で使う）は 2026-12-24 に phys:boundary-noncompact・phys:boundary-generators で証明済みなので載せない。

| # | ページ | 主張 | 区分 | 状態 |
|---|---|---|---|---|
| CSG1 | 03 | ゲロックの定理：大域双曲 ⟺ コーシー面をもつ、M ≅ ℝ×S（phys:geroch-theorem。どの証明にも使っていない） | C | 残 |
| CSG2 | 06 | ホーキング–ペンローズの特異点定理（phys:hawking-penrose） | C | 残 |
| CSG3 | 07 | シュワルツシルト計量のクレッチマン・スカラー 12r_s²/r⁶（phys:kretschmann-scalar。査読で sympy により確認済み、本文の証明はなし） | B | 残 |

## 2. 件数

| 区分 | 件数 | 内訳 |
|---|---|---|
| A | **9** | A1：2（CG8、HA5）／A2：7（SL2、HE6、SI10、ML4、ML10、GA1、CG5）。**9 件すべて 2026-11-13 に証明済み**（SI10・ML4・ML10・GA1・CG5・CG8・SL2・HE6・HA5） |
| B | **123** | うち ES4 は解決済み（参照の付け替えだけ）。B／C 混合の MF4・EH11 は B に数えた |
| C | **68** | C／D 混合の MF2・EH14・HK2・HA1 は C に数えた |
| D | **6** | FI1、SI7、EX1、BP3、EH2、HO3 |

全 206 件（同じ主張の重複を含む。例：フェファーマンの球乗数は ML4・ML6・CJ8・EX2 の 4 件）。

注：
- 対象範囲で「ヘルダー連続な f のニュートン・ポテンシャル」をはっきり述べた箇所は見つからなかった。シャウダー評価（SI12、EH6）がそれにあたる。
- 長い段落は、文単位で全部を読んだわけではない（一段落 800 バイトを超える部分は、印のある文だけを読んだ）。

---

## 3. A の全リスト

| # | 場所 | 主張 | 依存のしかた | 要る道具・分量 | 推奨 |
|---|---|---|---|---|---|
| CG8 | 04-groups/04-compact-groups `::: fact` four:cg-su2 | $SU(2)$ の既約表現は $\pi_n$ だけで、指標は $\sin((n+1)\theta)/\sin\theta$ | 例 3、同じページの問題 (b)、09-exercises の問題 2 が「認める」と書いて使う | four:cg-peter-weyl、シューアの直交関係、$SU(2)$ のワイルの積分公式（$SU(2)\cong S^3$ のハール測度から直接）、4p | 証明を足す（最優先）。**済（2026-11-13、four:cg-su2 を定理にして証明。05-compact-su2 に分割）** |
| HA5 | 02-elliptic-hodge/12-heat-asymptotics の例 L159 | $S^2$ の熱トレース $=\frac1t+\frac13+O(t)$ | 例の結論そのもの。オイラー–マクローリンの剰余を省いている | オイラー–マクローリンの剰余項、0.5p | 剰余を書く。**済（2026-11-13、gl:sphere-heat-trace）** |
| SL2 | 03-sturm-liouville の hypcheck（$w>0$） | 不定値の重みでは固有値が非実数になりうる、両側に発散しうる | 仮定 $w>0$ の必要性の唯一の根拠 | 具体例、1–2p | 例を書く。**済（2026-11-13、ode:sl-indefinite-weight。ページは 02-stability-boundary/05-sturm-liouville に移っている）** |
| HE6 | 04-harmonic-estimates の hypcheck（各点収束では足りない） | 調和多項式の各点収束列で、極限が不連続なもの | 仮定（広義一様収束）の必要性の根拠 | ルンゲの定理（未定義）、3p。より簡単な例に替えられるか検討 | 例を差し替えるか証明する。**済（2026-11-13、pde:harmonic-pointwise-limit。ルンゲの代わりに整関数 E を具体的に構成）** |
| SI10 | 06-singular-integrals の CZ 評価の hypcheck（$1<p<\infty$） | $p=1,\infty$ で評価は偽（$x_1x_2\log\log$） | 必要性の根拠 | 直接の計算、1p | 計算を書く（易しい）。**済（2026-11-13）** |
| SN40 | 10 | X ネーター・f 有限型なら、付値判定法の付値環を離散付値環に限ってよい | B（シュヴァレーの構成可能性定理とクルル＝秋月の定理による。数ページ、別ページ候補） | **済（2026-12-22、ag:dvr-proper, ag:dvr-separated。存在の部分は S 局所ネーターを仮定する形に直した。台帳の仮定のままでは偽：ag:dvr-criterion-counterexample）** |
| SN41 | 11 | 任意の位相空間・アーベル群の層で Ȟ¹(X,F) ≅ H¹(X,F)、Pic X ≅ H¹(X, O_X^×) | B | **済（2026-12-22、ag:cech-h1-derived, ag:pic-derived-h1）** |
| SN42 | 11 | 階数 r の局所自由層 ↔ Ȟ¹(X, GL_r(O_X)) | B | **済（2026-12-22、ag:locally-free-gl-cocycle）** |
| SN43 | 11・12 | O_X 加群のテンソル積の結合法則・右完全性、F は O(-n)^N の商 | B | **済（2026-12-22、ag:sheaf-tensor-stalk, ag:serre-quotient-of-twists）** |
| SN44 | 12 | セールの定理の hypcheck の反例（ねじりと直和の交換を使っていた）** | B（hypcheck の反例なので区分 A2 にもあたる）** | **済（2026-12-22、ag:serre-global-generation の hypcheck で直接証明）** |
| SN45 | 12 | セールの対応（次数付き加群の圏を有限次数で割ったものと準連接層の圏） | C | **済（2026-12-22、ag:serre-correspondence）** |
| SN46 | 13 | 任意のスキーム T 上の P^n_T の普遍性 | B（1〜2 ページ） | **済（2026-12-22、ag:projective-space-universal-relative）** |
| SN47 | 13 | グラスマン多様体の普遍性 | C（系列規模） | **済（2026-12-22、ag:grassmannian-universal）** |
| ML4 | 07-multipliers-lp のミフリンの hypcheck | 有界性だけでは $L^p$ 乗数にならない（フェファーマンの球） | 必要性の根拠。今は C の定理に頼っている | チャープ $e^{i\pi|\xi|^2}$ とガウス関数の拡大族の反例なら 1p | 反例を初等的なものに替える。**済（2026-11-13）** |
| ML10 | 07-multipliers-lp の二乗関数の hypcheck（$1<p<\infty$） | $\int f\ne0$ なら $Sf\notin L^1$ | 必要性の根拠 | 直接の評価、1p | 評価を書く。**済（2026-11-13）** |
| GA1 | 03-group-algebra の畳み込みの hypcheck（順序） | 単模でなければ $\|g*f\|_p\le\|f\|_1\|g\|_p$ は偽 | 必要性の根拠 | $ax+b$ 群の具体例、1p | 例を書く。**済（2026-11-13、four:ga-convolution-order）** |
| CG5 | 04-compact-groups のピーター–ワイルの hypcheck（コンパクト性） | $\mathbb{R}$ では $f\mapsto f*\psi$ はコンパクトでない | 必要性の根拠 | プランシュレル、0.5p | 1 段落を足す。**済（2026-11-13、hypcheck に $G=\mathbb{R}$ の反例）** |

ES4（平坦トーラスの調和形式）は本文中の未証明の主張だったが、後のページ gl:torus-harmonic-forms で証明済み。参照の付け替えだけで済む。

---

## 4. B の優先度上位 15 件

| 順位 | # | 主張 | 理由 | 道具・分量 |
|---|---|---|---|---|
| 1 | HF2 | ワイルの補題 | 調和関数の系列の要。楕円正則性への入口 | 軟化子、pde:mean-value-property、2p |
| 2 | HF1・HE1・HE4 | 球のポアソン積分とその帰結（局所的な平均値の性質 ⇒ 調和、除去可能特異点、明示的なハルナック） | 1 ページで 3 件以上が片づく。予告済みのページ | ニュートン核、pde:weak-maximum-principle、4–5p |
| 3 | HF4 | ホップの最大値原理 | 主題そのもの。境界値問題でよく使う | pde:strong-maximum-principle、2p |
| 4 | SI12・EH6 | シャウダー評価（ヘルダー連続な右辺のニュートン・ポテンシャル） | 2 系列から参照される | 4p |
| 5 | FI6・ML8 | $L^{k,p}=W^{k,p}$ | 2 ページで「細部は略す」とされている。ミフリンがあればすぐ | four:ml-mihlin、2p |
| 6 | EH13・HS1・HA6 | ワイルの漸近公式 | 3 か所から参照。スペクトル理論の主題 | ミニマックス＋挟み込み、5p |
| 7 | ES2・SI6 | $S^n$ の球面調和関数（次元公式と $\gamma_k$） | 2 系列で使う。$S^2$ の補題の一般化 | 2p＋4p |
| 8 | IV4 | 局所コンパクト可換群のハウスドルフ–ヤング | 群の系列の主題。リース–ソーリンの一般の測度空間版を確かめるだけ | 2p |
| 9 | SL3 | スツルム–リウヴィルの固有値の漸近 | ODE の主題。プリューファーがすでにある | 3p |
| 10 | PF1 | $\widehat{P_t}=e^{-2\pi t|\xi|}$（一般次元、fact） | fact を一つ減らせる。短い | 1–2p |
| 11 | EH9・EH10・EH11（前半） | パラメトリクスと指数の主表象による決定 | 楕円系列の締め。C の指数定理系列の入口にもなる | 4–6p |
| 12 | EH6（前半） | ガルディングの不等式の一般形 | 弱解の存在に直結 | 3p |
| 13 | PF2・PF3 | 上半空間のファトゥの定理（有界調和関数＝ポアソン積分） | 実変数系列の主題。HF3 と組める | 3p |
| 14 | SI3・HT3 | コトラーの不等式と切断の a.e. 収束 | 2 ページから参照。極大原理の応用例 | 3p |
| 15 | CJ3 | 円周の共役関数の弱(1,1)（コルモゴロフ）と $L\log L$（ジグムント） | 直線版の転移ですぐ。共役関数のページの穴 | 2p＋2p |

次点：GS5・GS9（非整数階の座標不変性）、HC5・ES3・GS14（ボホナーの公式でまとめて 3 件）、ML5（ヘルマンダーの乗数定理）、IP6（スタインの補間。FI8 の前提）、HM1（等質空間の不変測度。CV3 も片づく）、LC2（ウィーナーの補題）。

---

## 5. C の系列案（「この系列を足せば証明できる」）

| 系列の案 | これで証明できる主張 |
|---|---|
| **ハーディ空間と BMO**（原子分解、ジョン–ニーレンバーグ、フェファーマンの双対、フェファーマン–スタイン） | HT2、HT5、SI2、SI8、ML12 |
| **重みつき不等式**（$A_p$ 重み、ハント–マッケンハウプト–ウィーデン、外挿） | HT7（ML13 のルビオ・デ・フランシアの入口にもなる） |
| **フーリエ級数の a.e. 収束**（コルモゴロフの例、カールソン–ハント） | PF6、CJ7、CJ9 |
| **振動積分と制限問題**（ベシコヴィッチ／カケヤ集合、フェファーマンの球乗数） | ML4（初等的な代案あり）、ML6、CJ8、EX2 |
| **最良定数**（ピコリデス、ベックナー、ブラスカンプ–リーブ、メラス、スタインの次元によらない評価） | IP8、IP10、HT6、CJ5、EX1、MF2、MF3 |
| **楕円型の境界値問題と正則性 II**（境界での評価、ロパチンスキー–シャピロ、解析的正則性、デ・ジョルジ–ナッシュ–モーザー、クリロフ–サファノフ、ホッジ–モーリー–フリードリクス、レフシェッツ双対性） | EH5、EH8、EH11（後半）、HE3、HE5、HO2、HC1 |
| **擬微分作用素と指数定理**（パラメトリクス → 熱核の漸近展開 → マッキーン–シンガー、ゲッツラー → アティヤ–シンガー、符号数、リーマン–ロッホ、特異性の伝播、ヘルマンダーの固有関数の評価） | HA4、HA7、HO1、EH4、EH12、HC3、HC4、HS2、HA1、HA3 |
| **保存則とハミルトン–ヤコビ方程式**（ラックス–オレイニク、消える粘性、クルジコフ、粘性解、ホップ–ラックス） | BU1、BU3、BU4、BU6（BU2、CH1 は紹介のまま） |
| **局所コンパクト群の表現論 II と C* 環**（ゲルファント–ナイマルク、ゲルファント–ライコフ、I 型群のプランシュレル、タンナカ–クライン、ユニタリ・トリック、デイ–ディクスミエ） | BP5、PD1、IV2、PD4、CG1、CG2 |
| **幾何的測度論**（ラデマッハー、ハウスドルフ測度、面積公式・余面積公式、リプシッツ領域の発散定理、フェデラー–フレミング） | GS1、GS2、FI5、ES3（チーガー）（CV1・GS4 の一般化もここ） |
| **実解析関数と局所可解性**（コーシー–コワレフスカヤ、ルーイの例、ルンゲの近似） | CH2、CH3（HE6 は 2026-11-13 にルンゲを使わない構成で証明済み） |
| **非コンパクト多様体の解析**（熱核の構成、確率の保存、ソボレフの埋め込みの崩れ、スペクトルの連続部分） | HK1、HK4、GS12、SL1 |

D（6 件：FI1、SI7、EX1、BP3、EH2、HO3）と C／D の呼び名の部分（MF2・EH14・HK2・HA1）は、出典の確認か「範囲の注記」としての書き方の統一だけでよい。

### 確度で気になった点
1. **CG4**（04-compact-groups L117）：「形式的次数は正の数」は単模な群に限る。単模でない群ではデュフロ–ムーアの作用素になるので、「単模な群では」と限定すべき。
2. **PF4**（03-poisson-fejer L126）：$ct+P_t*\mu$ の $\mu$ は有限とは限らず、$\int(1+|x|)^{-n-1}d\mu<\infty$ の条件が付く。「正の測度」とだけ書いてあり、誤りではないが補うとよい。 **注記済（2026-11-13）**
3. **ES4**（07-spectral-examples L210）：「ここでは証明しない」とあるが、後のページ gl:torus-harmonic-forms で証明済み。\see に替えればよい。

ほかに数値や式を確かめたもの（すべて正しかった）：ES2 の次元公式、SI6 の $\gamma_k$、CJ6 の乗数、SI10 の反例、HM3 の $\Delta=|\det\mathrm{Ad}|^{-1}$（ページの約束で）、HA5 と HA7 の係数、EH13・HS1・HA6 のワイルの定数、FI2 の規格化、IP4 の例。
