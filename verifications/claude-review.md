# Claude による通読の記録

DeepSeek の検証記録（`*_tracker.md`）がないページを、Claude が 1 ページずつ通読して点検した記録。
2026-12-19 ユーザー指示「b で行こう。検証済みは省いてね」（DeepSeek の検証はやめた）。

各行：ページ ― 点検日 ― 結果（問題なし／修正 N 件／要相談）。修正の内容は短く書く。

- 01-foundations/02-model-theory/05-linear-orders/01-order-types.html ― 2026-12-19 ― 修正 1 件：問題 ω+ω* の解答で、後半の始部分 {(1,m)|m≥k} を「上に閉じていない部分」と書いていたのを「下に閉じた部分」に訂正
- 01-foundations/02-model-theory/05-linear-orders/02-countable-orders.html ― 2026-12-19 ― 修正 2 件：補足の ℵ1≤2^ℵ0 に「選択公理のもとで」を追記（ZF では証明できない）、可算散在的順序型が 2^ℵ0 個あることを「とされる」から次ページの命題への \see に変更
- 01-foundations/02-model-theory/05-linear-orders/03-scattered-orders.html ― 2026-12-19 ― 問題なし
- 01-foundations/02-model-theory/05-linear-orders/04-ef-linear-orders.html ― 2026-12-19 ― 修正 1 件：系「有限順序の n 同値類の個数」（2^n−1 個）に n≥1 を追加（n=0 では類は 1 個で式と合わない）
- 01-foundations/02-model-theory/05-linear-orders/05-decidability.html ― 2026-12-19 ― 修正 1 件：整列順序の理論の決定可能性の Step 4（3）が「W≡‖g‖ となる整列項 g」を使っていたが、Step 3 の g は n に依存し W=ω^ω では存在しない。ω^ω の倍数の吸収（前ページ）による W≡ω^ω+γ と、ω^ω+γ≡_n ω^n+γ で証明し直し、記法の「前ページから使う結果」と hypcheck に追記
- 01-foundations/04-set-theory/03-well-founded-sets/05-wf-recursion.html ― 2026-12-19 ― 問題なし
- 01-foundations/04-set-theory/08-iterated-forcing/05-two-step-iteration.html ― 2026-12-19 ― 問題なし
- 01-foundations/04-set-theory/08-iterated-forcing/09-p1-consistency.html ― 2026-12-19 ― 問題なし
- 01-foundations/04-set-theory/09-new-foundations/01-typed-set-theory.html ― 2026-12-19 ― 修正 2 件：問題（d）の「この式は x∈x と同値」を「{x}∈x と同値」に訂正、補足の「TSTI はマックレーンの集合論と同じ強さ（未確認）」に出典（Mathias 2001、McLarty arXiv:1102.1773 の要約で確認）を追記
- 01-foundations/04-set-theory/09-new-foundations/02-nf-axioms.html ― 2026-12-19 ― 修正 1 件：自然数の基本性質の hypcheck で、S(m)≠∅ を外したときの例「m,n がともに元を足せない基数」（そのような基数は |V| だけで m=n になる）を、m=∅ と n=|V| の例に差し替え
- 01-foundations/04-set-theory/09-new-foundations/03-nf-ordinals.html ― 2026-12-19 ― 修正 1 件：ブラリ＝フォルティの議論の NF 版 Step 3 の言い回し（「もう一度 T を二回」→「T を二回」）。数学的内容は問題なし
- 01-foundations/04-set-theory/09-new-foundations/04-nfu-consistency.html ― 2026-12-19 ― 修正 1 件：自己同型モデルの hypcheck で、$g$ を作るのに使う公理を「置換公理」から「分出公理（$V_{\alpha}\times V_{\alpha}$ から切り出す）」に訂正
- 01-foundations/04-set-theory/09-new-foundations/05-specker.html ― 2026-12-19 ― 修正 1 件：対数の最大の不動点の Step 1 で、log-basic.3 を使う前提 $\sigma\in T[\mathrm{NC}]$（t-image.2 による）を補った
- 01-foundations/04-set-theory/09-new-foundations/06-nf-consistency.html ― 2026-12-19 ― 修正 1 件：NF の無矛盾性（fact）とホームズの TTT（1995）に出典 arXiv:1503.01406 と確認日を追記（検索結果の要約による）
- 01-foundations/05-proof-theory/02-incompleteness/01-language-and-theories.html ― 2026-12-19 ― 問題なし
- 01-foundations/05-proof-theory/02-incompleteness/02-internal-reasoning.html ― 2026-12-19 ― 問題なし
- 01-foundations/05-proof-theory/02-incompleteness/03-reasoning-and-semantics.html ― 2026-12-19 ― 問題なし
- 01-foundations/05-proof-theory/02-incompleteness/04-sigma-formulas.html ― 2026-12-19 ― 修正 1 件：記法の確認で「標準構造」のリンク先を命題 pt:standard-model から定義 pt:lt-language に直した
- 01-foundations/05-proof-theory/02-incompleteness/05-sigma-completeness.html ― 2026-12-19 ― 修正 1 件：記法の確認で「標準構造」のリンク先を命題 pt:standard-model から定義 pt:lt-language に直した
- 01-foundations/05-proof-theory/02-incompleteness/06-sigma-soundness.html ― 2026-12-19 ― 修正 2 件：記法の確認の「標準構造」のリンク先を pt:standard-model から pt:lt-language に（04・05 と同じ修正）；R の Σ 完全性 Step 2 の括弧書き「その証明は 2・3 と命題論理だけを使う」を、数項より小さい元の 2・4 後半がそれぞれ何から導かれるか（1 と命題論理／2・3 と命題論理・=E・∀I）に正確化
- 01-foundations/05-proof-theory/02-incompleteness/07-beta-sequences.html ― 2026-12-19 ― 修正 2 件：lh(s) の文章の定義（((a,b),k) の形でなければ 0）が有界論理式 Lh（(p,k) の形なら k）と食い違っていたので、文章側を「s=(p,k) なら lh(s)=k」に直す（第 23 ページの lh=snd とも一致）；指数関数の例に 2^w の有界定義（第 22 ページ）への参照を追加
- 01-foundations/05-proof-theory/02-incompleteness/08-representability.html ― 2026-12-19 ― 修正 2 件：「標準構造」のリンク先を pt:lt-language に；記法欄「数項の計算」の参照先に numeral-equations・numeral-computation を追加（大小・閉項の事実は q-numerals ではなくそちらにある）
- 01-foundations/05-proof-theory/02-incompleteness/09-representation-strength.html ― 2026-12-19 ― 修正 4 件：「標準構造」のリンク先を pt:lt-language に；ψ_R を「Π 論理式」と呼んでいたが記号の並びとしては Π でない（前件が Σ）ので「Π 論理式と論理的に同値」と直し理由を添える（表の (R2) の行も同様）；表の備考 (4) の「形式化された Σ 完全性（第 29 ページ）」を第 28 ページ＋第 29 ページの適用（pt:fsc-representability）に直す
- 01-foundations/05-proof-theory/02-incompleteness/10-syntax-coding.html ― 2026-12-19 ― 修正 1 件：「標準構造」のリンク先を pt:lt-language に（ほかは問題なし。ゲーデル数の計算例を再計算して一致。細部：6 の ⊤≔0=0 は logic:abbreviations の ⊤≔¬⊥ と別の局所的な約束、x=(11,b) が三つ組の値でもあるとき x_1 の書き方が二通りに読める点は、形式化した G_f では ∃(11,b)<x で区別されているので未修正）
- 01-foundations/05-proof-theory/02-incompleteness/11-syntax-correctness.html ― 2026-12-19 ― 修正 2 件：記法の確認の「標準構造」のリンク先を pt:standard-model から pt:lt-language に；2 の証明の「Fst, Snd, Cp は N で正しい（finseq-n）」の参照を Fst・Snd は前ページの記法の確認と pairing-n-basic、Cp は finseq-n に分けた（各構文関数の場合分けの照合・問題の数値 824, 1394474 は再計算して一致）
- 01-foundations/05-proof-theory/02-incompleteness/12-arithmetization.html ― 2026-12-19 ― 修正 3 件：「標準構造」のリンク先を pt:lt-language に；::: notation の外にはみ出していた記法の箇条を枠の中へ；IΣ₁・PA の公理の述語の 2 と Step 3 で「ind(p,v)=x は sub の値を二回・c の値を一回代入した場合分けの論理式」としていたが、実際の論理式 ∃y(Ind(p,v,y)∧y=x) は関数 ind の値の代入（場合分けの論理式の規則そのもの）なので「関数 ind」に直した（第 26 ページの使い方とも一致）
- 01-foundations/05-proof-theory/02-incompleteness/13-bew-correctness.html ― 2026-12-19 ― 修正 1 件：hypcheck が後ろの第 14 ページの問題を \ref で参照していたので \see に（次のページの問題と明記）
- 01-foundations/05-proof-theory/02-incompleteness/14-derivability-d1.html ― 2026-12-19 ― 修正 3 件：記法の確認で axiom-predicate・derivation-lines・bew-sigma を「第 13 ページのとおり」としていたのを第 12 ページに；紛らわしい形の 1 の「前半は定義から明らか」を「Con_T が U の公理であることによる」に；補足の「T が無矛盾なら Bew_T は Q で強く表現されない」に T⊇Q の条件と pt:provability-not-representable への \see を補った
- 01-foundations/05-proof-theory/02-incompleteness/15-diagonal-lemma.html ― 2026-12-19 ― 修正 2 件：hypcheck と問題 3 の解答で ∀v(σ(v)→v=s) を「Π 文」と呼んでいたのを「Π 文と論理的に同値」に（前件が Σ。第 09 ページと同じ直し方）；ほかは問題なし（index の読み「たいかくかほだい」は未修正・報告のみ）
- 01-foundations/05-proof-theory/02-incompleteness/16-diagonal-lemma-strength.html ― 2026-12-19 ― 修正 1 件：「変数の番号はコードより小さい」の根拠の参照を pt:syntax-predicates から pt:godel-injective（成分のコードは全体より小さい）に直し、理由を補った
- 01-foundations/05-proof-theory/02-incompleteness/17-first-incompleteness.html ― 2026-12-19 ― 修正 2 件：注意「ゲーデル文の形」の「真だが証明できない文は Σ 文と T で同値になりえない」に必要な仮定 N⊨T を補い理由を書いた／問題 pt:prob-bew-not-delta の「後のページの対角化定理を先取りしてよい」（対角化定理は前のページ）を削除
- 01-foundations/05-proof-theory/02-incompleteness/18-rosser-tarski.html ― 2026-12-19 ― 修正 1 件：ロッサーの定理の hypcheck でのクレイグの方法（同じページの後ろ、依存ではない案内）への \ref を \see に
- 01-foundations/05-proof-theory/02-incompleteness/19-isigma1.html ― 2026-12-19 ― 修正 4 件：後ろのページの pt:is1-ea への \ref を \see に／問題 pt:prob-is1-pi-to-sigma の解答で ψ を「Π₁ 標準形である」としていた誤り（論理的同値ではなく IΠ₁ で Π₁ 標準形と同値）を直し、帰納法の移し替え（pt:is1-induction-transfer）を明示／「T で Σ」の参照をページから定義 pt:sigma-in-theory へ／記法の $\N$・$\overline{n}$ を系列の $\mathcal{N}$・$\underline{n}$ に統一
- 01-foundations/05-proof-theory/02-incompleteness/20-isigma1-collection.html ― 2026-12-19 ― 修正 2 件：記法の $\N$・$\overline{n}$ を $\mathcal{N}$・$\underline{n}$ に統一（3 か所）／Σ 標準形 Step 1 の「1, 2 は自明」を理由つきに
- 01-foundations/05-proof-theory/02-incompleteness/21-isigma1-number-theory.html ― 2026-12-19 ― 修正 5 件：標準構造の記法を $\mathcal{N}$ に統一、記法欄の後ろのページへの \ref（Σ 再帰）を \see にし他ページの内容の文を削除、整除 4 の $d=0$ の場合を補う、「。。」を直す
- 01-foundations/05-proof-theory/02-incompleteness/22-id0-exponentiation.html ― 2026-12-19 ― 修正 1 件：標準構造の記法を $\mathcal{N}$ に統一（数学の誤りなし、問題の数値を再計算済み）
- 01-foundations/05-proof-theory/02-incompleteness/23-isigma1-coding.html ― 2026-12-19 ― 修正 7 件：対関数の単射性の不等式（$n=0$ で < が成り立たない）を ≤ に、導入の「第 10 ページ」を第 7 ページに、数項を $\underline{\cdot}$ に、原始再帰の段の未定義記号 $F_{\text{step}}$ を定義し $w=0$ の段を補う、$\mathcal{N}$ に統一、注意の「3 より」を \ref に、fact の (i)(ii) を箇条書きに
- 01-foundations/05-proof-theory/02-incompleteness/24-isigma1-course-of-values.html ― 2026-12-19 ― 修正 3 件：数項を $\underline{\cdot}$ に、注意の「第 8 ページ」を第 10 ページにし現行の書き方に合わせる、$\mathcal{N}$ に統一
- 01-foundations/05-proof-theory/02-incompleteness/25-hbl-d2.html ― 2026-12-19 ― 修正 5 件：後ろのページへの \ref を \see に、対関数の性質の参照先を pt:pairing-basic に、hypcheck の「量化子を中に残すと Π₂ で帰納法が使えない」（誤り：IΣ₁ で Π なので使える）を直す、問題の解答の「図式の例を集めても 1 は出ない」（U⊇IΣ₁ では誤り）を弱める、差の記号を ∸ に
- 01-foundations/05-proof-theory/02-incompleteness/26-bew-bracket.html ― 2026-12-21 ― 問題なし
- 01-foundations/05-proof-theory/02-incompleteness/27-formalized-sigma-completeness.html ― 2026-12-21 ― 修正 4 件：後ろのページの節への \ref を \see に、帰納法をかける論理式を「Σ」と呼んでいた 2 か所と hypcheck を「Σ 論理式と論理的に同値」に、hypcheck の「旧版で使った」を削除
- 01-foundations/05-proof-theory/02-incompleteness/28-sigma-completeness-d3.html ― 2026-12-21 ― 修正 4 件：帰納法をかける論理式を「Σ」と呼んでいた箇所と hypcheck を「Σ 論理式と論理的に同値」に、意味論の別証明の末尾の誤った例（Π₁ の集合は IΣ₁ のモデルで帰納法が使える）を削る、問題 prob-fsc-pi-fails の解答の「Con_T は Π 文」（実は Π 文と論理的に同値）を直し、同値な Π 文への移し替えを D1+D2 で補う
- 01-foundations/05-proof-theory/02-incompleteness/29-formalized-representability.html ― 2026-12-21 ― 修正 5 件：Dg の一意性の文を「Π 文」から「Π 文と論理的に同値な文」に、対角化の形式化の Step 1・2 で自由変数 v が残る式に fsc-code-unfolding.1 を使っていた参照を fr-code-sub に、ページで使わない記法 𝓜 の行を削除、「第 24 ページの…節」を \ref だけに
- 01-foundations/05-proof-theory/02-incompleteness/30-second-incompleteness.html ― 2026-12-21 ― 修正 3 件：後ろのページへの \ref を \see に、Con_T が Π 文と同値であることの参照を sigma-pi-duality.1 に、注意の「godel-second.2 の対偶から」（T+¬Con_T には当てはまらない）を直接の議論に
- 01-foundations/05-proof-theory/02-incompleteness/31-lob-theorem.html ― 2026-12-21 ― 修正 5 件：補題の hypcheck で D3 の M を「外部理論」と書いていた誤りを直し (A1) の使用箇所を追加、レーブの定理・形式化されたレーブの定理の hypcheck で「IΣ1 は Step 1 でだけ使う」を「帰納法まで要るのは Step 1、他の Step は T⊇Q だけ」に精密化、K4 の定理との対応を形式化されたレーブの定理の証明も含む形に、GL のフレーム条件を「推移的で逆整礎」に
- 01-foundations/05-proof-theory/10-lean-type-theory/01-lean-core.html ― 2026-12-21 ― 修正 2 件：帰納型の宇宙の条件を Lean 4 v4.9.0 の核のソース（条件は「結果のレベルが 0 そのものでなければ課す」）に合わせて直し、照合したことと最新版の実装は未確認であることを資料欄に明記、Carneiro の修士論文の書誌（CMU、2019 年）を確認して記載
- 01-foundations/05-proof-theory/10-lean-type-theory/02-lean-axioms.html ― 2026-12-21 ― 修正 1 件：整数の商の例で、符号の反転が関係を保つ理由に加法の可換性が要ることを補った
- 01-foundations/05-proof-theory/10-lean-type-theory/03-lean-defeq.html ― 2026-12-21 ― 修正 2 件：Carneiro の修士論文と Abel–Coquand（LMCS 16(2), 2020, arXiv:1911.08174）の書誌を確認して記載し、「2020 年頃とされる。未確認」を置き換えた
- 01-foundations/05-proof-theory/10-lean-type-theory/04-lean-set-model.html ― 2026-12-21 ― 修正 2 件：一価性公理と証明の無関係性の両立不能を「とされる（未確認）」としていたのを、第 1 ページで証明済みの \ref{logic:lean-univalence-inconsistent} に結び直した、Carneiro・Werner（TACS '97, LNCS 1281）の書誌を確認して記載
- 01-foundations/05-proof-theory/10-lean-type-theory/05-zfc-in-lean.html ― 2026-12-21 ― 修正 6 件：資料欄の Aczel（Logic Colloquium '77, 1978）・Werner（TACS '97）の書誌と Mathlib の PSet・PSet.Equiv を確認して記載、ULift の説明を「一段上」に限らない形に（無限公理で ℕ を Type u へ持ち上げるのと整合）、冪集合の hypcheck の可述的体系での宇宙の説明を一般の段 u で正しい形に、置換の hypcheck の「選択なしでは作れない」を構成上の使用に弱めた、CZF 解釈の「未確認」を確認済みに、Carneiro の修士論文（CMU、2019）の等無矛盾性の記述を確認して記載
- 01-foundations/05-proof-theory/10-lean-type-theory/06-global-choice.html ― 2026-12-21 ― 修正 5 件：選択関数の命題 2 の関係 R の型を ∏(B i → Prop) に訂正、ε 計算の保存性を「第一 ε 定理」から「第二 ε 定理」に訂正し出典（SEP、Grundlagen II 1939）を記載、Felgner（Fund. Math. 71, 1971）の書誌を記載、Lean 4 の Classical.epsilon 等を Init/Classical.lean で確認して資料欄に記載、ZFSet のクラスの定理の hypcheck に MK のクラスの分出・基礎の確認を補った
- 02-algebra/06-homological-algebra/03-group-cohomology/01-group-cohomology.html ― 2026-12-21 ― 修正 2 件：巡回拡大で [K^×:N L^×]=|G| の参照先を一般の局所類体論（不分岐の場合は既存の定理）に直した、BG のコホモロジーとの一致の出典を Br II §4（ホモロジー）と III §1（コホモロジー）に分けた
- 02-algebra/06-homological-algebra/03-group-cohomology/02-change-of-groups.html ― 2026-12-21 ― 問題なし
- 02-algebra/06-homological-algebra/03-group-cohomology/03-extensions.html ― 2026-12-21 ― 修正 3 件：問題（Z/4 の因子団）の解答で c(0)=0 を f(0,0)=0 から導く段を補った（c(0) を落としていた）、分類定理の単射性で取り替えた切断が正規化されていることを補った、非可換核のシューア–ツァッセンハウスでファイト–トンプソンが要るのは存在ではなく共役性の方であると訂正
- 02-algebra/06-homological-algebra/03-group-cohomology/04-tate-cohomology.html ― 2026-12-21 ― 修正 1 件：例 2 で Ĥ^1(G,U_L)=1（不分岐）の出典を Se V §2（U_K=N(U_L) までしか述べない）から Se XII §3 に訂正し、帰着の筋を一言添えた
- 02-algebra/06-homological-algebra/03-group-cohomology/05-cup-products-galois.html ― 2026-12-21 ― 修正 2 件：クンマーの同型の hypcheck を証明に合わせて訂正（標数・μ_n⊆L の前提は同型自体には使っていない）、supplement の H^1(G_K,μ_n)≅K^×/K^×n に「n が標数で割れないとき」を補った
- 02-algebra/06-homological-algebra/03-group-cohomology/06-exercises.html ― 2026-12-21 ― 問題なし
- 03-number-theory/01-algebraic-number-theory/02-local-fields/01-absolute-values.html ― 2026-12-21 ― 問題なし
- 03-number-theory/01-algebraic-number-theory/02-local-fields/02-extensions.html ― 2026-12-21 ― 修正 2 件：クラスナーの補題で β も分離的と明記（β を含む有限次ガロア拡大 M をとるため。hypcheck に一般の β の注を追加）、絶対値の拡張 Step 1 で x=0 を別扱い（\ref{nt:hensel-corollaries} の 3 は a_0≠0 が前提）
