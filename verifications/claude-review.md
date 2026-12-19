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
