# 採用訳語の一覧（サイト全体で統一する訳語）

* **使い方**：
  * 新しい用語を記事に出す前に、この表を `grep` する。
  * 表になければ `python3 _claude/bin/terms.py 候補1 候補2 …` で日本語の本での使用回数を調べてから決め、この表に 1 行足す。
  * 自分で直訳した語を使わない。例：almost disjoint を「概離散」と訳したのは誤りだった。
* **変更するとき**：全ページを一括置換し、索引の読みも直す。そのあとこの表を更新する。
* **根拠欄の略号**：
  * 藤田 ＝ 藤田訳 Kunen『集合論』
  * 藤田F ＝ 藤田訳『キューネン数学基礎論講義』
  * 倉田 ＝ 倉田・篠田『公理論的集合論』
  * 新井 ＝ 新井『数学基礎論』
  * 菊池 ＝ 菊池編『数学における証明と真理』（様相論理・証明可能性論理）
  * 田中 ＝ 田中編『不完全性定理と算術の体系』
  * 数字は OCR テキストでの出現回数（目安）

| 英語 | 採用訳（読み） | 別訳 | 根拠・メモ |
|---|---|---|---|
| almost disjoint | 概素（がいそ）。族は概素族 | ほとんど交わりがない（藤田） | ユーザーが確定（2026-09-28）。藤田は「ほとんど交わりがない」25 回 |
| Δ-system / quasi-disjoint family | Δ システム（でるたしすてむ）／準素族（じゅんそぞく） | 交わりが一定の集合族（藤田） | ユーザーが確定（2026-09-28）。藤田は「交わりが一定の集合族」8 回 |
| compatible / incompatible | 両立する／両立しない（りょうりつ） | 非両立 | 藤田 59、新井 26 |
| antichain | 反鎖（はんさ） | | 藤田 65、新井 32 |
| countable chain condition (c.c.c.) | 可算鎖条件（かさんさじょうけん） | c.c.c. | 新井 32、藤田 4 |
| generic filter | ジェネリックフィルター | 生成的 | 藤田 170 |
| Martin's axiom | マーティンの公理 | マーテインの公理（藤田） | |
| Suslin line / tree / hypothesis | ススリン線／ススリン木／ススリン仮説 | | 藤田 16／71 |
| Aronszajn tree | アロンシャイン木（あろんしゃいんぎ） | | 藤田 30 |
| Kurepa tree / family | クレパ木／クレパ族 | | 藤田 26／1 |
| well-pruned tree | 刈り込まれた木（かりこまれたき） | | 藤田 12（「刈り込」） |
| closed unbounded (club) | 閉非有界（へいひゆうかい） | | 藤田 10、新井 48 |
| stationary | 定常（ていじょう） | | 藤田 60、新井 26 |
| pressing-down lemma | 押し下げ補題（おしさげほだい） | フォドーの補題 | 藤田 6 |
| diagonal intersection | 対角共通部分（たいかくきょうつうぶぶん） | | 新井 8、藤田 1 |
| ◇ (diamond) | ダイヤモンド原理 ◇ | | |
| cofinality | 共終数（きょうしゅうすう） | | 藤田 40 |
| regular / singular cardinal | 正則基数／特異基数 | | 藤田 145 |
| inaccessible | 到達不能（とうたつふのう） | | 藤田 108 |
| cumulative hierarchy | 累積階層（るいせきかいそう） | | 倉田 5 |
| rank | ランク（らんく） | 階数（藤田 25） | サイトはランクで統一済み（113 回） |
| transitive closure | 推移閉包（すいいへいほう） | 推移的閉包（新井 18） | 藤田 6 |
| extensional | 外延的（がいえんてき） | | 藤田 16 |
| Mostowski collapse | モストフスキの崩壊（ほうかい） | つぶし（新井 34） | |
| set-like | 集合的（しゅうごうてき） | | 藤田F 5 |
| Axiom of Foundation | 基礎の公理（きそのこうり） | 正則性公理（倉田 55） | 藤田 49 |
| forcing relation | 強制関係（きょうせいかんけい） | | 新井 12、藤田 7 |
| provability logic | 証明可能性論理（しょうめいかのうせいろんり） | | 菊池 92 |
| modal logic / normal modal logic | 様相論理（ようそうろんり）／正規様相論理 | | 菊池 378／94 |
| Kripke frame / model | クリプキフレーム／クリプキモデル | | 菊池 22／28 |
| accessibility relation | 到達可能性関係（とうたつかのうせいかんけい） | | 菊池 7 |
| generated submodel | 生成部分モデル（せいせいぶぶんもでる） | | 菊池 11 |
| canonical model | カノニカルモデル | 正準モデル | 菊池 7。「標準モデル」は ℕ の意味と衝突するので使わない |
| finite frame property | 有限フレーム性（ゆうげんふれーむせい） | 有限モデル性 | 菊池 48 |
| propositional variable (sentence letter) | 命題変数（めいだいへんすう） | 文字 | 菊池 34 |
| letterless sentence | 閉様相論理式（へいようそうろんりしき） | 文字を含まない文 | 菊池（定義あり）。Boolos の letterless |
| valid / satisfy | 妥当／充足 | | 菊池 44／49 |
| irreflexive / transitive / euclidean | 非反射的／推移的／ユークリッド的 | | 菊池 15／83／6 |
| realization (arithmetical) | 算術的解釈（さんじゅつてきかいしゃく） | 実現 | 菊池 8、新井 10 |
| arithmetical soundness / completeness | 算術的健全性／算術的完全性 | | 菊池 11／55 |
| provability predicate | 証明可能性述語（しょうめいかのうせいじゅつご） | | 田中 31、菊池 23 |
| derivability conditions | 導出可能性条件（どうしゅつかのうせいじょうけん） | | 菊池 19、田中 18 |
| diagonal lemma | 対角化定理（たいかくかていり） | 対角化補題 | 菊池 12、田中 11 |
| fixed point theorem | 不動点定理（ふどうてんていり） | | 菊池 10 |
| Löb's theorem / Löb rule | レーブの定理／レーブ規則 | レープの定理 | 菊池 18（レープ 4） |
| Solovay | ソロヴェイ | ソロベイ | 菊池 60 |
| reflection principle | 反映原理（はんえいげんり） | | 菊池 12、新井 14 |
| ω-consistent | ω 無矛盾（おめがむむじゅん） | | 田中 16 |
| (Craig) interpolation | （クレイグの）補間定理（ほかんていり） | | 新井 10（「補間」） |
| converse well-founded | 逆整礎（ぎゃくせいそ） | 無限上昇列をもたない（菊池） | 本サイトの採用（2026-09-29、自律作業中に仮決定）。菊池は「無限上昇列がない」で表す |
| modalized | 未確定（候補「様相化された」） | | 未確認 |
| modal degree | 様相次数（ようそうじすう） | 様相深さ | 仮決定（未確認） |
| Grzegorczyk (Grz) | グジェゴルチク（仮。EX-01 で使用） | | 表記は未確認 |
| tree method (for GL) | 未確定（候補「タブロー」） | 木の方法 | 菊池は「意味論的タブロー」に言及 |
| necessitation / uniform substitution / distribution axiom | 必然化則／一様代入則／分配公理（公理 K） | | 菊池「必然化則」「一様代入則」「公理 K」。分配公理は Boolos の distribution axiom の訳（未確認） |
| modality | 様相（記号列） | モダリティ | 未確認 |
| numeral | 数項（すうこう） | | 田中 15、新井 9、菊池 9 |
| bounded quantifier / Σ formula / Δ formula | 有界量化／Σ 論理式／Δ 論理式 | Σ₁ 論理式 | 田中・新井 |
| pterm | PA で関数的な論理式 | 擬似項 | Boolos の用語の訳。本サイトの造語（未確認） |
| Gödel number / course-of-values recursion | ゲーデル数／累積再帰 | | 累積再帰は未確認 |
| Rosser sentence / realization | ロッサー文／算術的解釈 | | 田中「ロッサー文」 |
| always provable / always true | 常に証明可能／常に真 | | 未確認 |
| (first-order) language / signature | （一階の）言語（げんご） | 語彙 | 新井・藤田F で一般的 |
| arity | 項数（こうすう） | アリティ（藤田F 12） | 新井 17、菊池 13、田中 2 |
| relation symbol / predicate symbol | 関係記号（かんけいきごう） | 述語記号 | 新井 81。述語記号は藤田F 19、菊池 14 |
| function symbol | 関数記号（かんすうきごう） | 函数記号（藤田F） | 新井 90、田中 41 |
| sentence / closed formula | 文（ぶん） | 閉論理式 | 藤田F「文」。閉論理式は新井 166 |
| assignment | 割り当て（わりあて） | 付値 | 藤田F 35、菊池 25、田中 20。付値は新井 30、菊池 36 |
| unique readability | 読み方の一意性（よみかたのいちいせい） | 一意可読性 | 藤田F「読み方の一意性」 |
| substitutable / free for | 代入可能（だいにゅうかのう） | 自由に代入できる | 藤田F「代入される項が自由であれば」。本サイトは代入可能で統一 |
| natural deduction | 自然演繹（しぜんえんえき） | | 手元の日本語の本に 0 回（どの本も自然演繹を扱っていない）。訳語の出典確認は未了 |
| discharge (an assumption) | （仮定を）解消する（かいしょう） | 落とす | ユーザーが確定（2026-09-28）。「仮定を落とす」は新井 1・藤田 1 |
| eigenvariable condition | 固有変数条件（こゆうへんすうじょうけん） | | 新井 10（固有変数） |
| satisfaction / satisfy | 充足（じゅうそく）／充足する | | 新井 95、菊池 49 |
| logical consequence | 論理的帰結（ろんりてききけつ） | | |
| reduct / expansion | 縮小（しゅくしょう）／拡大（かくだい） | | 縮小は新井 16・藤田F 9（「M' の L への縮小」）。膨張は手元の本に 0 回なので使わない |
| consistent | 無矛盾（むむじゅん） | | |
| Robinson's (joint) consistency theorem | ロビンソンの統合無矛盾性定理（とうごうむむじゅんせいていり） | 結合無矛盾性定理 | ユーザーが確定（2026-09-28） |
| inseparable (pair of theories) | 分離不能（ぶんりふのう） | | 未確認。本サイトの約束 |
| Henkin axiom / witness | ヘンキン公理／証拠（しょうこ） | 証人 | 証拠はユーザーが確定（2026-09-28） |
| ultrafilter / principal / nonprincipal | 超フィルター／単項／非単項 | 自由超フィルター | 新井 69、藤田 12 |
| ultraproduct / ultrapower / reduced product | 超積／超冪（ちょうべき）／被約積 | | 超積：新井 20。超冪・被約積は本に例なし（未確認） |
| Łoś's theorem | ウォシュの定理 | | 藤田F の「ウォシュ–ヴォート条件」から表記を採った |
| elementary equivalence | 初等的同値 | 初等同値 | 新井 12、藤田F 9（「初等同値」は新井 3） |
| substructure / elementary substructure / elementary extension | 部分構造／初等部分構造／初等拡大 | 初等部分モデル（新井 17、藤田F 14。理論のモデルを指す文脈） | 初等部分構造：藤田F 3、初等拡大：新井 34 |
| (elementary) embedding | （初等）埋め込み | 初等的埋め込み | 本に例なし（未確認） |
| elementary diagram | 初等図式 | | 本に例なし（未確認） |
| Tarski–Vaught test | タルスキ–ヴォートの判定法 | | 本に例なし（未確認） |
| Skolem function | スコーレム関数 | | 藤田 5、田中 3 |
| prime formula / prime sentence | 素論理式／素文（そぶん） | | 素論理式：新井 18（命題変数の意味）。素文は類推（未確認） |
| term model | 項モデル（こうもでる） | | 藤田F 5、田中 2 |
| truth lemma | 真理補題（しんりほだい） | | 菊池 4 |
| maximal consistent | 極大無矛盾（きょくだいむむじゅん） | | 藤田F 10、新井 6 |
| soundness theorem | 健全性定理（けんぜんせいていり） | | |
| completeness theorem | 完全性定理（かんぜんせいていり） | | |
| compactness theorem | コンパクト性定理 | | 藤田 |
| trace (of a letterless sentence) | トレース（とれーす） | 跡 | 仮。Boolos 7 章 |
| constant sentence | 定数文（ていすうぶん） | | 仮。Boolos 7 章（Friedman） |
| rank of a world | （世界の）ランク | 高さ（height） | 集合論のランクと同じ語を使う |
| normal form (letterless) | 標準形（ひょうじゅんけい） | | |
| iterated consistency assertion | 反復無矛盾性（の主張）（はんぷくむむじゅんせい） | | 仮。Boolos 7 章 |
| modalized in p | p について様相化されている | | 仮。Boolos 8 章 |
| fixed point (GL) | 不動点（ふどうてん） | | |
| A-trace | A-トレース | | 仮。Boolos 8 章 |
| m-character | m-キャラクター | | 仮。Boolos 8 章 |
| inseparable (set) | 分離不能（ぶんりふのう） | | 仮。Boolos 8 章（補間定理の証明） |
| Solovay sentence | ソロヴェイ文 | | 仮 |
| Sigma realization | Σ 解釈 | | 仮。Boolos 9 章（Visser） |
| converse weakly well-founded | 逆弱整礎（ぎゃくじゃくせいそ） | | 仮。EX-01 |
| antisymmetric | 反対称的（はんたいしょうてき） | | |
| truth-translation | 真理付きの翻訳 | | 仮。EX-01 |
| boxdot translation | ⊡ 翻訳 | splitting translation | 仮。EX-01 |
| omega-provable | ω 証明可能（おめがしょうめいかのう） | | 仮。EX-04 |
| omega-axiom | ω 公理 | | 仮。EX-04（PA⁺ の公理） |
| Dzhaparidze | ジャパリゼ | | |
| Ignatiev | イグナチェフ | | |
| hereditarily of cardinality < κ | 遺伝的に濃度 κ 未満（いでんてきにのうどかっぱみまん） | | 藤田訳 IV §6。IV-04 |
| hereditarily finite / countable | 遺伝的に有限／遺伝的に可算 | | 藤田訳 IV §6 |
| Grothendieck universe | グロタンディーク宇宙 | | 仮。IV-04 補足 |
| relative interpretation | 相対解釈 | | 仮。IV-06 |
| finitistic | 有限的 | | 仮。IV-06 |
| omega-model | ω モデル | | 仮。IV-06 |
| subformula closed | 部分論理式で閉じた | | 仮。IV-05 |
| ordinal definable | 順序数定義可能（じゅんじょすうていぎかのう） | | 藤田訳 V §2 |
| hereditarily ordinal definable | 遺伝的に順序数定義可能 | | 藤田訳 V §2 |
| elementarily included / elementary submodel | 初等的に含まれる／初等部分構造 | | V-01 |
| elementarily equivalent | 初等的に同値 | | V-01 |
| definable power set | 定義可能な冪集合 | | VI-01 |
| constructible | 構成可能（こうせいかのう） | | 藤田訳 VI |
| axiom of constructibility | 構成可能性公理 | | 藤田訳 VI §3 |
| condensation | 凝縮 | | 仮。VI-03 |
| forcing | 強制法（きょうせいほう） | | 藤田訳 VII |
| generic | ジェネリック | | 藤田訳 VII |
| ground model | 基礎モデル | | 藤田訳 VII |
| name | 名前 | | 藤田訳 VII |
| nice name | よい名前 | | 仮。VII-04 |
| preserve cardinals / cofinalities | 基数を保つ／共終数を保つ | | VII-04 |
| collapse | 崩壊させる | | VII-04 |
| iterated forcing | 反復強制 | | 仮。VIII-05 |
| two-step iteration P * π | 二段階反復 | | 仮。VIII-05 |
| P-name for a partial order | p.o. の名前 | | 仮。VIII-05 |
| support (of a condition) | 台 | | VIII-05 |
| finite / countable support iteration | 有限台反復／可算台反復 | | 仮。VIII-05 |
| full limit | 完全極限 | | 仮。VIII-05 |
| reverse (backwards) Easton forcing | 逆イーストン強制 | | 仮。VIII-05 |
| bookkeeping (function) | 帳簿付け（の関数） | | 仮。VIII-06 |
| full for ≤ω-sequences (name) | ω 列について充満 | | 仮。VIII-07 |
| almost disjoint sets p.o. (on ω₁) | 概素集合の p.o. | | VIII-07 |
| transitive model (of ZF) | 推移的モデル | | EX-02 |
| universe (R(κ), κ inaccessible) | 宇宙 | | 仮。EX-02 |
| finite prewellordering | 有限前整列 | | 仮。EX-02 |
| finite strict linear ordering | 有限狭義全順序 | | 仮。EX-02 |
| piecewise connected | 区分的連結 | | 仮。EX-02 |
| analysis (second-order arithmetic) | 解析学（二階算術） | | EX-03 |
| ω-rule | ω 規則 | | EX-03 |
| constructive ordinal notations O | 構成的順序数の記法系 | | 仮。EX-03 |
| α-equivalence | α 同値（あるふぁどうち） | | 田中編（α同値）。SQ-01 |
| transposition (of variables), swap | 互換（変数の） | | SQ-01 |
| sequent | シーケント | | SQ-02 |
| antecedent / succedent | 前件 / 後件 | | SQ-02 |
| initial sequent | 初期シーケント | | 仮。菊池編は「始式」。SQ-02 |
| principal formula | 主論理式 | | 新井。SQ-02 |
| eigenvariable | 固有変数 | | 新井。SQ-02 |
| (height-preserving) admissible | （高さを保って）許容的 | | 仮。SQ-02 |
| weakening / contraction | 弱化 / 縮約 | | SQ-02 |
| inversion lemma | 反転補題 | | 仮。SQ-02 |
| cut, cut formula | カット、カット論理式 | | SQ-03 |
| cut elimination theorem (Hauptsatz) | カット除去定理（基本定理） | | SQ-03 |
| subformula property | 部分論理式性 | | SQ-03 |
| Hilbert-style system | ヒルベルト流の体系 | | 菊池編。SQ-04 |
| partition (split) of a sequent | シーケントの分割 | | 仮。SQ-05 |
| Maehara's method / lemma | 前原の方法 / 前原の補題 | | SQ-05 |
| derived rule | 派生規則 | | 仮。SQ-05 |
| amalgamation property | 融合性 | | 仮。SQ-05 |
| polyadic algebra / cylindric algebra | 多進代数 / 円柱代数 | | 仮。SQ-05（Halmos『Algebraic Logic』を扱うときに再検討） |
| implicitly / explicitly definable | 暗に定義される / 明示的に定義される | | 仮。SQ-06 |
| Padoa's method | パドアの方法 | | SQ-06 |
| diagram (atomic diagram) | 図式（原子図式） | | 仮。MT-02 |
| chain / elementary chain | 鎖 / 初等鎖 | | MT-02 |
| preservation theorem | 保存定理 | | MT-02 |
| universal / existential / ∀∃ sentence | 全称文 / 存在文 / 全称存在文 | | 仮。MT-02 |
| quantifier elimination | 量化子消去 | | 新井は「量化記号消去」。サイトは「量化子」で統一。MT-03 |
| model complete | モデル完全 | | MT-03 |
| dense linear order without endpoints | 端点のない稠密線形順序 | | MT-03 |
| literal | リテラル | | MT-03 |
| type / complete type / realize / omit | 型 / 完全型 / 実現する / 省略する | | 板井。MT-05 |
| isolated (principal) type | 孤立した型 | | MT-05 |
| omitting types theorem | 型の省略定理 | | MT-05 |
| atomic model / prime model | 原子モデル / 素モデル | | MT-06 |
| ω-categorical | ω 範疇的 | | 新井（κ-範疇的）。MT-06 |
| back-and-forth | 往復論法 | | MT-06 |
| κ-saturated / saturated model | κ 飽和 / 飽和モデル | | 新井。MT-07 |
| type over A | A 上の型 | | MT-07 |
| indiscernible sequence | 識別不能列 | | 仮。MT-08 |
| Skolemization / Skolem hull | スコーレム化 / スコーレム包 | | 仮。MT-08 |
| homogeneous set (Ramsey) | 等質集合 | | 仮。MT-08 |
| countably incomplete ultrafilter | 可算不完全な超フィルター | | 仮。MT-10 |
| alphabet / string / language | アルファベット / 文字列 / 言語 | | CA-01 |
| (deterministic / nondeterministic) finite automaton | （決定性 / 非決定性）有限オートマトン | | CA-01 |
| regular language / regular operations | 正規言語 / 正規演算 | | CA-01 |
| subset construction | 部分集合構成 | | 仮。CA-01 |
| accept / recognize | 受理する / 認識する | | CA-01 |
| regular expression / Kleene's theorem | 正規表現 / クリーネの定理 | | CA-02 |
| pumping lemma / pumping length | 反復補題 / 反復長 | | 仮（「ポンプの補題」とも）。CA-03 |
| context-free grammar / language | 文脈自由文法 / 文脈自由言語 | | CA-04 |
| variable / terminal / rule / derivation | 変数 / 終端記号 / 規則 / 導出 | | CA-04 |
| Chomsky normal form | チョムスキー標準形 | | CA-04 |
| pushdown automaton / stack | プッシュダウンオートマトン / スタック | | CA-04 |
| configuration (instantaneous description) | 時点表示 | | 仮。CA-04 |
| parse tree / yield | 導出木 / 収穫 | | 仮。CA-05 |
| Turing machine / configuration | チューリング機械 / 時点表示 | | CT-01 |
| Turing-recognizable / decidable / decider | チューリング認識可能 / 決定可能 / 判定機 | | 仮（Sipser 訳では「判定可能」も）。CT-01 |
| enumerator | 列挙機 | | 仮。CT-01 |
| Church–Turing thesis | チャーチ–チューリングの提唱 | | CT-01 |
| universal Turing machine | 万能チューリング機械 | | CT-02 |
| halting problem | 停止問題 | | CT-02 |
| diagonalization | 対角線論法 | | CT-02 |
| reducibility / reduction | 還元可能性 / 還元 | | CT-03 |
| Rice's theorem | ライスの定理 | | CT-03 |
| linear bounded automaton | 線形有界オートマトン | | CT-03 |
| computation history | 計算履歴 | | 仮。CT-03 |
| mapping reducibility / computable function | 写像還元 / 計算可能関数 | | 仮（多対一還元とも）。CT-04 |
| Post correspondence problem | ポストの対応問題 | | CT-04 |
| co-Turing-recognizable | 補認識可能 | | 仮。CT-04 |
| recursion theorem / fixed-point theorem | 再帰定理 / 不動点定理 | | CT-05 |
| decidable theory / Presburger arithmetic | 決定可能な理論 / プレスブルガー算術 | | CT-06 |
| oracle Turing machine / Turing reducibility / jump | 神託機械 / チューリング還元 / ジャンプ | | 仮。CT-07 |
| arithmetical hierarchy | 算術的階層 | | 新井。CT-07 |
| Kleene normal form | クリーネの標準形 | | CT-07 |
| Kolmogorov complexity / incompressible | 記述の複雑さ（コルモゴロフ複雑性）/ 非圧縮 | | 仮。CT-08 |
| quantified modal logic / realization | 量化様相論理 / 実現 | | 仮。QU-01 |
| always provable / always true | 常に証明可能 / 常に真 | | PL 系列と同じ。QU-01 |
| Barcan formula | バーカン式 | | QU-01 |
| truth set | 真理集合 | | 仮。QU-01 |
| programming language L / while program | プログラミング言語 L / while プログラム | | CL-01 |
| for program (LOOP program) | for プログラム | | CL-01 |
| primitive recursive function | 原始再帰関数 | | CL-02 |
| bounded minimization | 有界最小化 | | CL-02 |
| Ackermann function | アッカーマン関数 | | CL-03 |
| partial recursive / general recursive function | 部分再帰関数 / 一般再帰関数 | | CL-04 |
| minimization (μ-operator) | 最小化（μ 作用素） | | CL-04 |
| fuel (step-indexed) semantics | 燃料つきの実行 | 本サイトの用語 | CL-04 |
| register machine | レジスタ機械 | | CL-05 |
| program counter | プログラムカウンタ | | CL-05 |
| Kleene T predicate / normal form theorem | クリーネの T 述語 / 標準形定理 | | CL-06 |
| smn theorem | smn 定理 | | CL-06 |
| universal function / program | 万能関数 / 万能プログラム | | CL-06 |
| Turing complete / Turing equivalent | チューリング完全 / チューリング同値 | | CL-07 |
| representable (in PA) | 表現可能 | | CL-08 |
| semidecidable | 半決定可能 | | CL-08 |
| Arden's lemma | アーデンの補題 | | CA-02 |
| Knaster–Tarski theorem | クナスター–タルスキの定理 | | CA-06 |
| contraction (contracting map) | 縮小写像（縮小的） | | CA-06 |
| verifier / certificate | 検証機 / 証明書 | | CC-02 |
| NP-complete / NP-hard | NP 完全 / NP 困難 | | CC-02 |
| Tseitin transformation | ツァイティン変換 | | CC-02 |
| space constructible / time constructible | 領域構成可能 / 時間構成可能 | | CC-06 |
| relativization | 相対化 | | CC-06 |
| probabilistic Turing machine | 確率的チューリング機械 | | CC-07 |
| qubit / quantum circuit | 量子ビット / 量子回路 | | CC-07 |
| amplitude / interference | 振幅 / 干渉 | | CC-07 |
| prefix-free complexity | 接頭辞なし複雑性（記号 H） | 文献では K | KR-01 |
| Kraft inequality / Kraft–Chaitin theorem | クラフトの不等式 / クラフト–チャイティンの定理 | | KR-01 |
| Martin-Löf test / randomness | マルチン＝レーフ検定 / ランダムネス | | KR-02 |
| halting probability (Ω) | 停止確率（チャイティンの Ω） | | KR-02 |
| second-order arithmetic / RCA₀, WKL₀, ACA₀ | 二階算術 / RCA₀, WKL₀, ACA₀ | | SOA-01 |
| weak König's lemma / König's lemma | 弱ケーニッヒの補題 / ケーニッヒの補題 | 田中はケーニヒ | RM-02, RM-03 |
| Σ⁰₁ separation | Σ⁰₁ 分離原理 | | RM-02 |
| bounded Σ⁰₁ comprehension | 有界 Σ⁰₁ 内包公理 | | RM-03 |
| finitely branching tree | 有限分岐木 | | RM-03 |
| Bolzano–Weierstrass theorem | ボルツァーノ–ワイエルシュトラスの定理 | | RM-03 |
| homogeneous set | 等質集合 | | RM-04 |
| Ramsey's theorem (RTᵏₗ) | ラムゼーの定理 | 田中はラムゼイ | RM-04 |
| Erdős–Rado tree / pre-homogeneous | エルデシュ–ラドーの木 / 前等質 | | RM-04 |
| Cantor normal form | カントール標準形 | | OA-01 |
| epsilon number / ε₀ | ε 数 / ε₀ | | OA-01 |
| ordinal notation system | 順序数表記（系） | | OA-01 |
| omega-rule / omega-logic | ω 規則 / ω 論理 | | OA-02 |
| inversion lemma / reduction lemma | 反転補題 / 簡約補題 | | OA-02 |
| progressive | 前進的 | | OA-03 |
| boundedness lemma | 限界補題 | | OA-03 |
| proof-theoretic ordinal | 証明論的順序数 | | OA-04 |
| Gentzen's jump | ゲンツェンの跳躍（跳躍論理式 j[A]） | | OA-04 |
| fundamental sequence | 基本列 | | OA-05 |
| Hardy hierarchy | ハーディ関数（ハーディ階層） | | OA-05 |
| Goodstein sequence | グッドスタイン列 | | OA-05 |
| semi-regular cut | 半正則切断 | | SOA-05 |
| generic filter / generic path | ジェネリックなフィルター / ジェネリックな道 | | SOA-04 |
| computable (recursive) ordinal | 計算可能順序数（けいさんかのうじゅんじょすう） | 帰納的順序数（新井）、再帰的順序数 | サイトは computable＝計算可能で統一。別訳は index に入れた。comp:page-boundedness |
| Church–Kleene ordinal ω₁^CK | チャーチ–クリーネ順序数 | | 新井「Church-Kleene ω₁」 |
| Kleene–Brouwer order | クリーネ–ブラウワー順序 | ルジン–シェルピンスキー順序 | 仮 |
| (Spector's) boundedness theorem | （スペクターの）有界性定理 | | 新井「Σ¹₁‑整礎木の有界性定理」 |
| height of a well-founded tree | （木の）深さ | 高さ | 新井「深さ」。節点のランクはランク |
| category / object / morphism (arrow) | 圏 / 対象 / 射 | | レンスター訳 |
| domain / codomain (of a morphism) | 定義域 / 余域（よいき） | レンスター訳は「値域」 | 集合論の値域（range）と紛れるので余域とした。仮・ユーザー確認待ち。CB-01 |
| identity morphism | 恒等射 | | レンスター訳 |
| locally small | 局所小 | | レンスター訳 |
| groupoid | 亜群（あぐん） | | 仮 |
| isomorphism / inverse | 同型射 / 逆射 | | レンスター訳 |
| monic / epic | モノ射 / エピ射 | モノ、エピ | レンスター訳 |
| full / faithful / fully faithful | 充満 / 忠実 / 充満忠実 | | レンスター訳 |
| (Grothendieck) universe | 宇宙 | | |

| syntactic category / classifying category | 構文圏 | 分類圏 | 仮。日本語の本（terms.py の対象）に用例なし。logic:page-lambek |
| internal language | 内部言語 | | 仮。用例なし。logic:page-lambek |
| generic model | 標準モデル | 総称モデル | 仮。用例なし。logic:page-lambek |
| unit type / product type | 単位型 / 積型 | 直積型 | 仮。用例なし。logic:page-ccc-semantics |
| lambda theory / equation in context | λ 理論 / 文脈つき等式 | | 仮。用例なし。logic:page-ccc-semantics |
| strict cartesian closed functor | 厳密なデカルト閉関手 | | 仮。logic:page-lambek |
| dependent function type (Pi type) / dependent pair type (Sigma type) | Π 型（依存関数型） / Σ 型（依存対型） | 依存積 / 依存和 | 仮。日本語の本に用例なし。logic:page-dependent-types |
| judgmental (definitional) equality | 判断上の等しさ | 定義的等しさ | 仮。logic:page-dependent-types |
| definitional equality（Lean の系列） | 定義的等価（ていぎてきとうか） | 判断上の等しさ | 仮（2026-11-26）。Lean の系列（logic:page-lean-core）でだけ使い、記法の項で判断上の等しさとの対応を書いた。理想／算法の定義的等価（ideal / algorithmic） |
| universe level / sort | 宇宙レベル／ソート | | 仮（2026-11-26）。logic:lean-sorts |
| recursor / motive / minor premise / major premise | 再帰子／動機／小前提／主前提 | | 仮（2026-11-26）。logic:lean-recursor |
| proof irrelevance | 証明の無関係性 | | 仮（2026-11-26） |
| subsingleton elimination | 部分単集合除去 | | 仮（2026-11-26）。logic:lean-subsingleton-elimination |
| propositional extensionality | 命題外延性 | | 仮（2026-11-26） |
| quotient type | 商型 | | 仮（2026-11-26） |
| subject reduction | 部分簡約 | 主部簡約 | 仮（2026-11-26）。logic:subject-reduction-fails |
| pre-set (Aczel) | 前集合 | | 仮（2026-11-26）。logic:pset |
| global choice | 大域的選択 | | 仮（2026-11-26）。logic:definable-global-choice |
| order type（線形順序） | 順序型（じゅんじょがた） | | 仮（2026-11-27）。model:linear-order-type。記号 otp |
| scattered order | 散在的順序 | 散乱的 | 仮（2026-11-27）。model:scattered-order |
| condensation / finite condensation | 凝縮／有限凝縮 | | 仮（2026-11-27）。model:condensation |
| Hausdorff rank | ハウスドルフ階数 | | 仮（2026-11-27） |
| jump / gap（cut of a linear order） | 跳躍／隙間 | | 仮（2026-11-27）。model:order-cut |
| convex set（linear order） | 凸集合 | 区間 | 仮（2026-11-27）。model:convex-set |
| Dedekind completion | デデキント完備化 | | 仮（2026-11-27）。model:dedekind-completion-order |
| stratified formula | 層別化された論理式 | 層化された（既存の 01-axioms-overview） | 仮（2026-11-27）。「層化」は sheafification と重なるので本系列では層別化。set:stratified-formula |
| universal set | 全体集合 | 普遍集合 | 仮（2026-11-27）。set:nf-universal-set |
| typed set theory / typical ambiguity / type raising | 型つき集合論／型の曖昧性／型の持ち上げ | | 仮（2026-11-27） |
| Frege cardinal / T operation | フレーゲ流の基数／T 演算 | | 仮（2026-11-27） |
| Cantorian / strongly Cantorian | カントール的／強カントール的 | | 仮（2026-11-27）。set:cantorian-set |
| urelement (atom) | 原子 | アトム、ウアエレメント | 仮（2026-11-27）。set:nfu |
| tangled type theory | 絡み合う型理論 | | 仮（2026-11-27）。set:ttt |
| type family / induction principle | 型の族 / 帰納原理 | | 仮。logic:page-dependent-types |
| universe (type theory) | 宇宙 | | 集合論・圏論の「宇宙」と同じ語。logic:page-dependent-types |
| identity type / path / path induction | 恒等型 / 道 / 道帰納法 | 同一性型 | 仮。日本語の本に用例なし。logic:page-identity-types |
| transport / homotopy / function extensionality | 輸送 / ホモトピー / 関数外延性 | | 仮。logic:page-identity-types |
| contractible / uniqueness of identity proofs | 可縮 / 恒等の証明の一意性（UIP） | | 可縮は位相の用語と同じ。logic:page-identity-types |
| equivalence (of types) / bi-invertible / quasi-inverse | 同値 / 両側逆 / 擬逆 | | 仮。logic:page-hott |
| univalence axiom | 一価性公理 | 単一性公理 | 仮。日本語の本に用例なし（日本語の文献では「一価性公理」が使われているとされる。未確認）。logic:page-hott |
| mere proposition / set / h-level | 命題 / 集合 / h レベル | ホモトピー段数 | 仮。logic:page-hott |
| higher inductive type | 高次帰納型 | | 仮。logic:page-hott |
| monad / comonad | モナド / 余モナド | トリプル | モナドはレンスター訳。余モナドはサイトの「余単位」「余極限」に合わせた（仮）。cat:page-monads |
| algebra for a monad / Eilenberg–Moore category | T 代数 / アイレンバーグ–ムーア圏 | | 仮。cat:page-monads |
| comparison functor / monadic | 比較関手 / モナド的 | | 仮。cat:page-monads |
| Kleisli category | クライスリ圏 | | 仮。cat:page-monads |
| fork / split fork / split coequalizer / absolute coequalizer | フォーク / 分裂フォーク / 分裂余等化子 / 絶対余等化子 | | 仮。cat:page-beck |
| create (co)limits | 創出する | | 既存（cat:create-limits） |
| variety / (Omega,E)-algebra / term algebra | 多様体 / (Ω,E) 代数 / 項代数 | 代数系 | 仮。cat:page-monadic-examples |
| ultrafilter monad | 超フィルターのモナド | | 仮。cat:page-monadic-examples |
| Stone space / clopen set / zero-dimensional / field of sets | ストーン空間 / 閉開集合 / 零次元 / 集合体 | 開閉集合 | 仮。top:page-stone-duality |
| Niemytzki plane (Moore plane) / Jones' lemma | ニェミツキ平面（ムーア平面） / ジョーンズの補題 | | 既存ページの予約ラベルの表記に合わせた。top:page-niemytzki |
| monoidal category / associator / unitor / coherence | モノイダル圏 / 結合子 / 単位子 / コヒーレンス | | 仮。cat:page-monoidal |
| monoid (object) in a monoidal category / tensor algebra / action | （モノイダル圏の）モノイド / テンソル代数 / 作用 | モノイド対象 | 仮。cat:page-monoids-in-monoidal |
| simplicial category / face / degeneracy / simplicial set / nerve | 単体圏 / 面写像 / 退化写像 / 単体的集合 / 神経 | | 仮。cat:page-simplicial |
| symmetric monoidal / closed category / internal hom / enriched category | 対称モノイダル圏 / 閉圏 / 内部 hom / 豊穣圏 | V 圏 | 仮。cat:page-closed-categories |
| compactly generated / k-ification / compact-open topology | コンパクト生成 / ケリー化 / コンパクト開位相 | | 仮。cat:page-closed-categories |
| zero arrow / kernel / cokernel / Ab-category (preadditive) / biproduct / additive category | 零射 / 核 / 余核 / 前加法圏（Ab 圏） / 双積 / 加法圏 | | 仮。ha:page-additive |
| abelian category / image / coimage / exact sequence / short exact / left exact | アーベル圏 / 像 / 余像 / 完全列 / 短完全列 / 左完全 | | 標準的な訳語。ha:page-abelian |
| member / five lemma / snake lemma / connecting morphism | メンバー / 五項補題 / 蛇の補題 / 連結射 | | 五項補題・蛇の補題は標準的。メンバーは仮。ha:page-diagram-lemmas |
| filtered category / filtered colimit / final functor | フィルター付き圏 / フィルター付き余極限 / 終関手 | 共終 | 仮。cat:page-filtered-colimits |
| wedge / end / coend / dinatural | 楔 / エンド / コエンド / 対角自然 | 超自然変換 | 仮。cat:page-ends |
| co-Yoneda lemma / geometric realization | 余米田の補題 / 幾何学的実現 | | 仮。cat:page-ends |
| Kan extension (right/left) / pointwise | カン拡張（右／左） / 各点 | | 標準的。cat:page-kan |
| copower / power / dense / absolute Kan extension | 余冪 / 冪 / 稠密 / 絶対カン拡張 | テンソル・コテンソル | 仮。cat:page-pointwise-kan |
| monoidal functor (lax / strong / strict) / monoidal natural transformation / strictification | モノイダル関手（緩い／強／厳密） / モノイダル自然変換 / 厳密化 | ラックス | 強・厳密は標準的。厳密化は仮。cat:page-monoidal-functors |
| braided monoidal category / braiding / hexagon / Yang–Baxter equation | 組紐モノイダル圏 / 組紐 / 六角形の等式 / ヤン–バクスター方程式 | 組みひも、ブレイド | 「組紐」で統一（既存ページの「組みひも」は補足中の表現）。cat:page-symmetric-coherence |
| Coxeter presentation / adjacent transposition / labelled word | 対称群の生成元と関係 / 隣接互換 / 番号つき語 | | 番号つき語は仮。cat:page-symmetric-coherence |
| braid group / pure braid group / braid category / underlying braid | 組紐群 / 純組紐群 / 組紐圏 / 道の組紐 | ブレイド群 | 組紐群・純組紐群は標準的。道の組紐は仮。cat:page-braids |
| internal category / internal functor / internal diagram (left C-object) / nerve | 内部圏 / 内部関手 / 内部の図式（左 C 対象） / 神経 | 圏対象 | 内部圏・神経は標準的。内部の図式は仮。cat:page-internal-categories |
| 2-category / 2-cell / whiskering / middle four interchange / 2-functor / 2-natural transformation / modification | 2 圏 / 2 射 / ひげ付け / 中央四つの交換 / 2 関手 / 2 自然変換 / 変形 | 2 セル | 2 射・変形・中央四つの交換は仮。cat:page-2-categories |
| bicategory / span / bimodule / monad in a bicategory / lax functor | 双圏 / スパン / 両側加群 / 双圏の中のモナド / 緩い関手 | 弱 2 圏 | 双圏・スパンは標準的。緩い関手は仮。cat:page-bicategories |
| crossed module / Peiffer identity / precrossed module / reflexive graph / cat-group | 交差加群 / パイエルの等式 / 前交差加群 / 反射的グラフ / 群の中の圏 | 厳密 2 群 | 交差加群は標準的。他は仮。cat:page-crossed-modules |
| topology of pointwise convergence / compact-open topology / topology of uniform convergence / uniform convergence on compacta | 各点収束位相 / コンパクト開位相 / 一様収束位相 / コンパクト集合上の一様収束（広義一様収束） | | 標準的。top:page-function-space-topologies |
| exponential map / evaluation map / exponential law | 指数写像 / 評価写像 / 指数法則 | カリー化 | 指数写像は小山の用語。top:page-exponential-law |
| equicontinuous / uniformly equicontinuous / relatively compact / Ascoli–Arzelà theorem | 同等連続 / 一様同等連続 / 相対コンパクト / アスコリ–アルツェラの定理 | | 標準的。top:page-ascoli |
| hyperspace / Hausdorff metric / Vietoris topology | 超空間 / ハウスドルフ距離 / ヴィートリス位相 | | 標準的。top:page-hyperspaces |
| iterated function system / attractor / self-similar set / Hutchinson operator | 反復関数系 / アトラクター / 自己相似集合 / ハッチンソンの定理 | | 標準的。top:page-fractals |
| kappa-stable / omega-stable / categorical in kappa | κ 安定 / ω 安定 / κ 範疇的 | | 標準的。model:page-stability |
| prime model over a set / constructible / atomic over A / (κ,λ)-model | （A 上の）素モデル / 構成可能 / A 上原子的 / (κ,λ) モデル（二基数モデル） | | 構成可能・二基数モデルは仮。model:page-omega-stable |
| Vaughtian pair / two-cardinal theorem / homogeneous model / relativization | ヴォート対 / 二基数定理 / 均質モデル / 相対化 | ヴォート的対 | 仮。model:page-vaught-pairs |
| algebraic closure / minimal formula / strongly minimal / elimination of ∃^∞ | 代数的閉包 / 極小な論理式 / 強極小 / ∃^∞ の消去（一様有限性） | | 強極小は標準的。model:page-strongly-minimal |
| exchange / independent / basis / dimension / pregeometry | 交換法則 / 独立 / 基底 / 次元 / 前幾何（マトロイド） | | 前幾何は仮。model:page-dimension |
| Baldwin–Lachlan theorem / Morley's categoricity theorem | ボールドウィン–ラクランの定理 / モーリーの範疇性定理 | | 標準的。model:page-morley |
| Boolean circuit / size / depth / CIRCUIT-SAT / P/poly | ブール回路 / 大きさ / 深さ / 回路の充足可能性 / P/poly | | 標準的。comp:page-circuits |
| alternating Turing machine / universal state / existential state / polynomial hierarchy | 交代チューリング機械 / 全称状態 / 存在状態 / 多項式階層 | 交替 | 「交代」で統一。comp:page-alternation |
| interactive proof / prover / verifier / arithmetization / IP = PSPACE | 対話証明系 / 証明者 / 検証者 / 算術化 / シャミアの定理 | 対話型証明 | 仮。comp:page-interactive-proofs |
| uniform circuit family / NC / P-complete / CIRCUIT-VALUE | 一様な回路族 / NC / P 完全 / 回路値問題 | | 標準的。comp:page-parallel |
| approximation algorithm / approximation ratio / one-time pad / perfect secrecy / one-way function / trapdoor function | 近似アルゴリズム / 近似比 / ワンタイムパッド / 完全秘匿 / 一方向関数 / 落とし戸関数 | k-optimal, 落とし扉関数 | 「落とし戸」で統一。comp:page-approx-crypto |
| comonad / augmented simplicial object / bar resolution / contracting homotopy / crossed homomorphism / group cohomology | 余モナド / 添加単体的対象 / 棒分解 / 可縮ホモトピー / 交叉準同型 / 群のコホモロジー | コモナド、拡大単体的対象、バー分解 | 仮。cat:page-comonads-homology |
| initial topology as right adjoint / Hausdorff reflection / collapsing a subspace | 始位相と随伴 / ハウスドルフ化 / 部分集合のつぶし | 最大ハウスドルフ商 | 仮。cat:page-adjoints-topology |
| smash product / wedge / reduced suspension / loop space | スマッシュ積 / ウェッジ和 / （被約）懸垂 / ループ空間 | | 標準的。cat:page-loops-suspensions |
| subobject / well-powered / generator (separator) / cogenerator / special adjoint functor theorem | 部分対象 / よく冪をもつ / 生成集合 / 余生成集合（余生成対象） / 特殊随伴関手定理 | 整冪、分離集合 | 仮。cat:page-special-aft |
| compositeness witness / Carmichael number / branching program / read-once branching program | 合成数の証人 / カーマイケル数 / 分岐プログラム / 一回読み分岐プログラム | 決定図 | 仮。comp:page-primality-branching |
| deterministic pushdown automaton / deterministic context-free language / looping pair | 決定性プッシュダウンオートマトン / 決定性文脈自由言語 / ループする組 | | 標準的（ループする組は仮）。comp:page-dcfl |
| uniformity / entourage / uniform space / uniformly continuous / initial uniformity | 一様構造 / 近縁 / 一様空間 / 一様連続 / 始一様構造 | 近縁＝エントラージュ、一様近傍 | 「近縁」は仮。top:page-uniform-spaces |
| pseudometric / metrization lemma / uniformizable | 擬距離 / 距離化補題 / 一様化可能 | | 標準的。top:page-uniform-pseudometrics |
| Cauchy filter / complete uniform space / totally bounded / completion | コーシーフィルター / 完備（一様空間） / 全有界 / 完備化 | | 標準的。top:page-uniform-completeness |
| chain complex / chain map / homology / long exact sequence / chain homotopy | 鎖複体 / 鎖写像 / ホモロジー / 長完全列 / 鎖ホモトピー | チェイン複体 | 標準的。ha:page-chain-complexes |
| projective object / projective resolution / comparison theorem / injective object | 射影対象 / 射影分解 / 比較定理 / 入射対象 | 射影的加群 | 標準的。ha:page-projective-resolutions |
| left derived functor / horseshoe lemma | 左導来関手 / 馬蹄補題 | 導来函手 | 標準的。ha:page-derived-functors |
| Ext / Tor / cochain complex | Ext / Tor / 余鎖複体 | コチェイン複体 | 標準的。ha:page-tor-ext |
| use principle / Post's theorem / Sigma_n-complete | 使用の原理 / ポストの定理 / Σ_n 完全 | | 標準的。comp:page-post-theorem |
| Turing degree / Post's problem / priority argument / finite injury / Kleene-Post theorem | チューリング次数 / ポストの問題 / 優先論法 / 有限損傷法 / クリーネ–ポストの定理 | 優先権法 | 新井に合わせ「優先論法」。comp:page-friedberg-muchnik |
| injective module / Baer's criterion / divisible group / coinduced module | 入射加群 / ベールの判定法 / 可除群 / 余誘導加群 | 単射加群、移入加群 | 「入射」で統一。ha:page-injective-modules |
| simple set / limit lemma / low set | 単純集合 / 極限補題 / 低集合（低い集合） | | 02-wkl0 の「低い」と同じ意味。comp:page-low-simple |
| locally connected / locally path-connected / comb space / Peano curve / Cantor set | 局所連結 / 局所弧状連結 / 櫛形空間 / ペアノ曲線 / カントール集合 | 空間充填曲線、くし形空間 | 小山に合わせる。top:page-local-connectedness |
| Cantor space / quasi-component / retract / Alexandroff-Hausdorff theorem / Brouwer characterization | カントール空間 / 準成分 / レトラクト / アレクサンドロフ–ハウスドルフの定理 / ブラウワーの特徴づけ | 引き込み | 仮。top:page-cantor-set |
| perfect map / upper semicontinuous decomposition / closed equivalence relation | 完全写像 / 上半連続分割 / 閉な同値関係 | 固有写像 | 小山に合わせる。top:page-perfect-maps |
| Whitehead theorem (products of quotient maps) / topological cone / metric cone | ホワイトヘッドの定理（商写像の積） / 位相的錐 / 距離的錐 | | 小山に合わせる。top:page-quotient-products |
| completely metrizable / Polish space | 完備距離化可能 / ポーランド空間 | 位相的完備 | 標準的。top:page-complete-metrizability |
| topological group / coset space / left uniformity / Birkhoff-Kakutani theorem / left-invariant metric | 位相群 / 剰余空間 / 左一様構造 / バーコフ–角谷の定理 / 左不変距離 | 等質空間 | 標準的。top:page-topological-groups |
| productive set / creative set / m-complete / 1-reducible / Myhill isomorphism theorem | 生産的集合 / 創造的集合 / m 完全 / 1 還元可能 / マイヒルの同型定理 | 産出的集合 | 新井に合わせる。comp:page-creative-sets |
| acceptable numbering / Rogers isomorphism theorem | 許容的な番号付け / ロジャーズの同型定理 | 受理可能な番号付け | 2026-12-22。comp:page-rogers-isomorphism |
| Ehrenfeucht-Fraisse game / quantifier rank / partial isomorphism / Spoiler / Duplicator | エーレンフォイヒト–フライッセゲーム / 量化子の深さ / 部分同型 / 攻め手 / 受け手 | 量化子のランク、スポイラー・デュプリケーター | 仮。model:page-ef-games |
| random graph / Rado graph / extension axiom / zero-one law | ランダムグラフ / ラドのグラフ / 拡張公理 / 0–1 法則 | | 標準的。model:page-random-graph |
| age / amalgamation property / joint embedding property / ultrahomogeneous / Fraisse limit | 年齢 / 融合性 / 合同埋め込み性 / 超均質 / フライッセ極限 | 融合性＝アマルガム性 | 仮。model:page-fraisse-limits |
| index set / Rice-Shapiro theorem | 指数集合 / ライス–シャピロの定理 | | 標準的。comp:page-rice-shapiro |
| Sorgenfrey line / Sorgenfrey plane / lower limit topology | ゾルゲンフライ直線 / ゾルゲンフライ平面 / 下限位相 | | 標準的。top:page-sorgenfrey |
| Tychonoff plank / deleted Tychonoff plank | チコノフの板 / 欠けたチコノフの板 | チコノフ板 | 仮。top:page-tychonoff-plank |
| category of elements / discrete fibration / action groupoid | 元の圏 / 離散ファイブレーション / 作用亜群 | 要素の圏 | 仮。cat:page-elements |
| countably compact / pseudocompact / particular point topology | 可算コンパクト / 擬コンパクト / 特定点位相 | | 標準的。top:page-countable-compactness |
| extension / split extension / Baer sum / Yoneda Ext | 拡大 / 分裂する拡大 / ベール和 / 米田 Ext | | 標準的。ha:page-extensions |
| combinatory logic / weak reduction / bracket abstraction / combinatory completeness | 組合せ論理 / 弱簡約 / 括弧抽象 / 組合せ完全性 | コンビネータ論理 | 標準的。logic:page-combinatory-logic |
| martingale / supermartingale / Kolmogorov inequality / Schnorr theorem | マルチンゲール / 優マルチンゲール / コルモゴロフの不等式 / シュノアの定理 | | 標準的。comp:page-martingales |
| Stone-Weierstrass theorem / Weierstrass approximation theorem / separates points | ストーン–ワイエルシュトラスの定理 / ワイエルシュトラスの近似定理 / 二点を分離する | | 標準的。top:page-stone-weierstrass |
| Ax-Grothendieck theorem / Jacobian conjecture | アックス–グロタンディークの定理 / ヤコビアン予想 | | 標準的。model:page-ax-grothendieck |
| tensor product / balanced map / Tor / flat module | テンソル積 / 平衡写像 / Tor / 平坦加群 | 双線形写像（可換の場合） | 標準的。ha:page-tensor-tor |
| partition relation / homogeneous set / Erdos-Rado theorem / weakly compact cardinal | 分割関係 / 等質集合 / エルデシュ–ラドーの定理 / 弱コンパクト基数 | 均質集合 | 標準的。set:page-partition-relations |
| Sigma_n-complete / movable markers / FIN, TOT, COF | Σn 完全 / 動く目印 / FIN, TOT, COF | | 仮（「動く目印」）。comp:page-index-set-completeness |
| sigma-locally finite / Nagata-Smirnov metrization theorem / Bing metrization theorem | σ 局所有限 / 長田–スミルノフの距離化定理 / ビングの距離化定理 | | 標準的。top:page-nagata-smirnov |
| lower semicontinuous (set-valued map) / continuous selection / Michael selection theorem | 下半連続（多価写像） / 連続選択 / マイケルの選択定理 | | 標準的。top:page-michael-selection |
| universal uniformity / Dieudonne complete / Dieudonne completion | 普遍一様構造 / デュドネ完備 / デュドネの完備化 | ディウドネ | 人名はサイト内で「デュドネ」に統一（top:paracompact-normal と同じ）。top:page-dieudonne-completion |
| Lawvere metric space / truncated subtraction / nonexpansive map | ローヴェアの距離空間 / 切り詰めた差 / 非拡大写像 | 一般化距離空間 | cat:page-lawvere-metric |
| P/poly / Karp-Lipton theorem / self-reducibility | P/poly / カープ–リプトンの定理 / 自己帰着性 | | 標準的。comp:page-ph-karp-lipton |
| k-space / Montel theorem | k 空間 / モンテルの定理 | コンパクト生成空間 | 標準的。top:page-ascoli-general |
| Segal condition / spine / Segal space / quasi-category | セガール条件 / 背骨 / セガール空間 / 準圏 | | 仮（「背骨」）。cat:page-segal-condition |
| doctrinal adjunction / transpose (of an adjunction) / mates | ドクトリン的随伴 / 転置 / メイト | | 仮。cat:page-doctrinal-adjunction |
| injective resolution / dimension shifting / balancing of Ext / global dimension | 入射分解 / 次元ずらし / Ext の平衡性 / 大域次元 | | 標準的。ha:page-ext-injective |
| Morley rank / Morley degree / Cantor-Bendixson rank | モーリー階数 / モーリー次数 / カントール–ベンディクソン階数 | | 標準的。model:page-morley-rank |
| hydra game / natural sum (Hessenberg sum) | ヒドラゲーム / 自然な和（ヘッセンベルク和） | | 標準的。pt:page-hydra |
| independent family / Pospisil theorem / Parovichenko theorem | 独立な族 / ポスピシルの定理 / パロヴィチェンコの定理 | | 標準的。top:page-beta-n |
| double arrow space / complete linear order | 二重矢印空間 / 完備な全順序 | 二本矢印空間 | 仮。top:page-double-arrow |
| nerve-realization adjunction / geometric realization | 神経と実現の随伴 / 幾何学的実現 | | 標準的。cat:page-nerve-realization |
| low basis theorem / Pi^0_1 class / isolated path | 低基底定理 / Π⁰₁ クラス / 孤立した道 | | 標準的。comp:page-low-basis |
| Vaught never-two theorem / Ehrenfeucht example | ヴォートの定理（2 個にならない） / エーレンフォイヒトの例 | | 標準的。model:page-vaught-never-two |
| Ladner theorem / NP-intermediate / delayed diagonalization / padding | ラドナーの定理 / NP 中間 / 遅延対角化 / 詰め物 | パディング | 仮（「詰め物」）。comp:page-ladner |
| Schanuel lemma / syzygy / projective dimension / global dimension | シャヌエルの補題 / シジジー / 射影次元 / 大域次元 | | 標準的。ha:page-projective-dimension |
| Herbrand theorem / Herbrand disjunction / open formula / mid-sequent theorem | エルブランの定理 / エルブラン選言 / 開論理式 / 中間シーケント定理 | | 標準的。pt:page-herbrand |
| nowhere differentiable function / residual (comeager) set / sawtooth function | 至るところ微分不可能な関数 / 第一類集合の補集合（剰余集合） / 鋸歯関数 | | 標準的。top:page-nowhere-differentiable |
| Dugundji extension theorem / linear extension operator / absolute extensor (AE) | デュグンジの拡張定理 / 線形拡張作用素 / 絶対拡張子 | | 標準的。top:page-dugundji |
| Baire space N^N (descriptive set theory) / Lusin scheme / zero-dimensional | ベール空間 ℕ^ℕ（カテゴリーの意味のベール空間と区別） / ルジン図式 / 零次元 | | ページ名は「ℕ^ℕ の特徴づけ」として衝突を避けた。top:page-baire-space-nn |
| Cech-complete / remainder (of a compactification) | チェック完備 / 剰余 | | 標準的。top:page-cech-complete |
| deficiency set (Dekker) / true stage | 不足集合（デッカー） / 真の段階 | | 標準的。comp:dekker-deficiency |
| difference hierarchy / n-c.e. / d.c.e. / omega-c.e. | 差の階層 / n-c.e. / d.c.e. / ω-c.e. | エルショフの階層 | comp:page-difference-hierarchy |
| (homological) delta functor / effaceable / universal delta functor | （ホモロジー的）δ 関手 / 消去可能 / 普遍 δ 関手 | 消去的 | 標準的。ha:page-delta-functors |
| almost disjoint family / MAD family / Psi-space (Mrowka) | 概素な族 / 極大概素族 / Ψ 空間（ムルフカ） | ほとんど交わらない族 | 標準的な訳語は定まっていない。top:mrowka-psi |
| Katetov function / rational Urysohn space / Urysohn space | カテトフ関数 / 有理ウリゾーン空間 / ウリゾーン空間 | | 標準的。model:page-rational-urysohn |
| ordered field / positive cone / real closed field | 順序体 / 正の錐 / 実閉体 | | 標準的。model:page-ordered-fields |
| signed remainder sequence / sign variations / Tarski query | 符号付き剰余列 / 符号の変化数 / タルスキの問い合わせ | | 実代数幾何の用語。model:page-sturm |
| o-minimal / monotonicity theorem / cell decomposition | o 極小 / 単調性定理 / 細胞分割 | 順序極小 | model:page-o-minimality |
| Luzin set / Sierpinski set | ルジンの集合 / シェルピンスキーの集合 | ルージン集合 | 標準的。set:page-luzin-sets |
| Adleman theorem / Sipser-Gacs-Lautemann theorem / probabilistic method / derandomization | アドルマンの定理 / シプサー–ガーチ–ラウテマンの定理 / 確率的方法 / 脱乱択化 | | 標準的。comp:page-bpp-ph |
| Chaitin incompleteness theorem / Berry paradox | チャイティンの不完全性定理 / ベリーの逆理 | | 標準的。comp:page-chaitin-incompleteness |
| clopen set / Sierpinski theorem (characterization of Q) | 閉開集合 / シェルピンスキーの定理（有理数の特徴づけ） | 開閉集合 | 標準的。top:page-rationals-characterization |
| sigma-locally finite / Michael's theorem | σ 局所有限 / マイケルの定理 | | 標準的。top:page-michael |
| normalization theorem / leftmost reduction / head reduction / head normal form / internal parallel reduction | 正規化定理 / 最左簡約 / 頭部簡約 / 頭部正規形 / 内部並行簡約 | 頭部正規形：頭正規形 | 正規化定理・最左簡約は標準的。頭部簡約・内部並行簡約は仮。logic:page-normalization |
| partial lambda definability / Turing fixed point combinator | 部分関数のラムダ定義可能性 / チューリングの不動点結合子 | | 標準的。logic:page-partial-lambda-definability |
| subobject classifier / elementary topos / sieve / maximal sieve / subpresheaf | 部分対象分類子 / （初等）トポス / ふるい / 最大のふるい / 部分前層 | 篩 | 標準的（ふるいは仮名書き）。cat:page-presheaf-topos |
| sheaf / gluing / compatible family / subsheaf / Sierpinski space | 層 / 貼り合わせ / 両立する族 / 部分層 / シェルピンスキー空間 | | 標準的。cat:page-sheaf-topos |
| balanced category / power object / membership relation / singleton map / pullback pasting lemma | 平衡な圏 / 冪集合対象 / 所属関係 / 一点集合をとる射 / 引き戻しの貼り合わせ | | 冪集合対象・一点集合をとる射は仮。cat:page-topos-basics |
| Heyting algebra of subobjects / quantifiers as adjoints / Beck-Chevalley condition / hyperdoctrine | 部分対象のハイティング代数 / 量化子は随伴 / ベック–シュヴァレー条件 / ハイパードクトリン | | ベック–シュヴァレー・ハイパードクトリンは仮。cat:page-presheaf-heyting |
| intuitionistic propositional logic / NJ / ex falso / Heyting algebra / Lindenbaum-Tarski algebra / prime theory / disjunction property / persistence | 直観主義命題論理 / NJ / 爆発律（⊥E） / ハイティング代数 / リンデンバウム–タルスキ代数 / 素な理論 / 選言特性 / 持続性 | 選言性 | 標準的。logic:page-intuitionistic-prop, logic:page-intuitionistic-kripke |
| group / identity element / inverse / associative law / abelian group / order of a group / semigroup / monoid / generalized associativity | 群 / 単位元 / 逆元 / 結合法則 / 可換群（アーベル群） / 位数 / 半群 / モノイド / 一般結合法則 | 可換群＝アーベル群・加群 | 標準的（雪江）。一般結合法則は仮。grp:page-groups-subgroups |
| subgroup / generated subgroup / cyclic group / symmetric group / permutation / dihedral group / quaternion group / Klein four-group / general linear group / special linear group | 部分群 / 生成された部分群 / 巡回群 / 対称群 / 置換 / 二面体群 / 四元数群 / クラインの四元群 / 一般線形群 / 特殊線形群 | 四元群 | 標準的（雪江）。grp:page-groups-subgroups |
| order of an element / greatest common divisor / coprime / Bezout's identity / Euclid's lemma / division algorithm | 元の位数 / 最大公約数 / 互いに素 / ベズーの等式 / ユークリッドの補題 / 除法の原理 | | 標準的。grp:page-order-cyclic |
| coset (left / right) / index / complete system of representatives / Lagrange's theorem | 剰余類（左剰余類・右剰余類）/ 指数 / 完全代表系 / ラグランジュの定理 | | 雪江。記号は (G:H)（[G:H] も併記）。grp:page-cosets-lagrange |
| group of units mod n / Euler's totient function / Fermat's little theorem | 既約剰余類群 (ℤ/nℤ)^× / オイラー関数 φ / フェルマーの小定理 | | 雪江（オイラー関数 11 回）。grp:units-mod-n |
| normal subgroup / quotient group (factor group) / natural projection / center / commutator / commutator subgroup (derived subgroup) / normal closure / abelianization | 正規部分群 / 剰余群（商群） / 自然な射影 / 中心 / 交換子 / 交換子部分群（導来部分群） / 正規閉包 / 可換化 | | 雪江（剰余群・商群の両方）。grp:page-normal-quotient |
| homomorphism / isomorphism / kernel / image / automorphism / inner automorphism / first (second, third) isomorphism theorem / correspondence theorem | 準同型 / 同型 / 核 / 像 / 自己同型 / 内部自己同型 / 準同型定理（第一同型定理）・第二・第三同型定理 / 対応定理 | 準同型定理（部分群の対応）（雪江） | 雪江。grp:page-homomorphism-theorems |
| direct product (external / internal) / semidirect product / complement / least common multiple / Chinese remainder theorem | 直積（外部直積・内部直積） / 半直積 / 補群 / 最小公倍数 / 中国剰余定理 | 中国式剰余定理（雪江） | サイトの pt:chinese-remainder に合わせて「中国剰余定理」。grp:page-products |
| group action / permutation representation / orbit / stabilizer / faithful / transitive / homogeneous space / normalizer / centralizer / Cayley's theorem / normal core | 群の作用 / 置換表現 / 軌道 / 安定化群 / 忠実 / 推移的 / 等質空間 / 正規化群 / 中心化群 / ケイリーの定理 / 正規核 | 固定部分群・等方部分群（安定化群の別訳） | 雪江（安定化群 63 回）。正規核は仮。grp:page-group-actions |
| conjugacy class / class equation / p-group / Cauchy's theorem | 共役類 / 類等式 / p 群 / コーシーの定理 | | 雪江。grp:page-class-equation |
| Burnside's lemma (Cauchy-Frobenius lemma) / necklace / bracelet / Jordan's theorem (derangements) / commuting probability | バーンサイドの補題（コーシー–フロベニウスの補題） / ネックレス / ブレスレット / ジョルダンの定理 / 可換になる確率 | | 標準的（カタカナ）。可換になる確率は仮。grp:page-burnside-counting |
| cycle / transposition / support / disjoint / cycle decomposition / cycle type / partition / Young diagram | 巡回置換 / 互換 / 台 / 互いに素 / 巡回置換分解 / 型 / 分割 / ヤング図形 | | 雪江（型・ヤング図形）。grp:page-symmetric-groups |
| sign (signature) / even permutation / odd permutation / inversion / difference product / alternating group | 符号 / 偶置換 / 奇置換 / 転倒数 / 差積 / 交代群 | | 標準的（雪江）。grp:page-sign-alternating |
| simple group / classification of finite simple groups / sporadic group | 単純群 / 有限単純群の分類（定理） / 散在群 | | 標準的。grp:page-simplicity-an |
| Sylow p-subgroup / Sylow theorems / Frattini argument | シロー p 部分群 / シローの定理 / フラッティーニの論法 | | 雪江（シロー p 部分群）。フラッティーニの論法は仮。grp:page-sylow |
| subnormal series / composition series / composition factor / maximal normal subgroup / Jordan-Hölder theorem | 正規列 / 組成列 / 組成因子 / 極大正規部分群 / ジョルダン–ヘルダーの定理 | | 標準的。subnormal series を「正規列」とした（normal series と区別しない）。grp:page-jordan-holder |
| derived series / solvable group / lower (upper) central series / nilpotent group / nilpotency class / Burnside's p^a q^b theorem / Feit-Thompson theorem | 導来列 / 可解群 / 降中心列・昇中心列 / 冪零群 / 冪零類 / バーンサイドの定理 / ファイト–トンプソンの定理 | 可解群（雪江） | 標準的。grp:page-solvable-nilpotent |
| primary decomposition / elementary divisors / invariant factors / elementary abelian p-group / rank (of a f.g. abelian group) | 準素分解 / 初等因子 / 単因子 / 初等アーベル p 群 / 階数 | | 標準的。grp:page-finite-abelian |
| free group / reduced word / rank / van der Waerden's trick / Nielsen-Schreier theorem / cyclically reduced | 自由群 / 簡約語 / 階数 / ファン・デル・ヴェルデンの方法 / ニールセン–シュライアーの定理 / 巡回簡約 | | 雪江は「語の縮約」。簡約語は仮。grp:page-free-groups |
| presentation / generators and relations / relator / von Dyck's theorem / word problem / Tietze transformation | 群の表示 / 生成元と関係式 / 関係子 / フォン・ディックの定理 / 語の問題 / ティーツェ変換 | | 雪江（生成元と関係式）。関係子は仮。grp:page-presentations |
| extension / central extension / split extension / section / complement / Schur-Zassenhaus theorem | 拡大 / 中心拡大 / 分裂する拡大 / 切断 / 補群 / シューア–ツァッセンハウスの定理 | | 標準的。切断は仮。grp:page-extensions |
| ring / commutative ring / zero ring | 環 / 可換環 / 零環 | 自明な環 | 雪江（零環 19・自明な環 18）。ring:page-rings-ideals |
| unit / group of units / zero divisor / nilpotent element | 単元 / 単元群 / 零因子 / 冪零元 | 可逆元、乗法群、べき零元 | 雪江（単元 269・零因子 81）。「冪零」は群論の冪零群に合わせた（本では「べき零」44）。ring:page-rings-ideals |
| integral domain / field / division ring / skew field | 整域 / 体 / 可除環 / 斜体 | | 雪江。ring:page-rings-ideals |
| characteristic / Frobenius map | 標数 / フロベニウス写像 | | 雪江（標数 185）。ring:char-domain |
| ideal / principal ideal / generated ideal / associate | イデアル / 単項イデアル / 生成されたイデアル / 同伴 | 主イデアル | 雪江（単項イデアル 208・主イデアル 2）。ring:page-rings-ideals |
| quotient ring / natural projection / direct product / idempotent / Chinese remainder theorem / prime subring | 剰余環 / 自然な射影 / 直積環 / 冪等元 / 中国剰余定理 / 素部分環 | 商環、剰余類環 | 雪江（剰余環）。「冪等元」は冪零元に合わせた。ring:page-quotient-rings |
| prime ideal / maximal ideal / local ring / residue field / nilradical / radical / Jacobson radical / multiplicative set / reduced ring / prime avoidance | 素イデアル / 極大イデアル / 局所環 / 剰余体 / 冪零根基 / 根基 / ジャコブソン根基 / 積閉集合 / 被約環 / 素イデアルの回避 | 乗法的集合（雪江）、冪零元根基、ベキ零根基 | 積閉集合 63・乗法的集合 62、ベキ零根基 7（表記は冪零に統一）。ring:page-prime-maximal |
| algebra over A / polynomial ring / formal power series ring / monic / degree / leading coefficient / formal derivative | A 代数（A 上の代数） / 多項式環 / 形式的冪級数環 / モニック / 次数 / 最高次係数 / 形式的微分 | 多元環 | 雪江・松村。ring:page-polynomial-rings |
| localization / field of fractions / total ring of fractions / extension / contraction / rational function field | 局所化 / 商体 / 全商環 / 拡大 / 縮約 / 有理関数体 | 分数環、分数体 | 雪江（全商環）・松村。ring:page-localization |
| module / submodule / quotient module / annihilator / cyclic module / free module / basis / rank / direct sum / direct product | 加群 / 部分加群 / 剰余加群 / 零化イデアル / 巡回加群 / 自由加群 / 基底 / 階数 / 直和 / 直積 | 零化域、剰余加群＝商加群 | 雪江・松村。mod:page-modules |
| split exact sequence / splitting lemma / section / retraction / direct summand | 分裂する完全列 / 分裂補題 / 切断 / 引き込み / 直和因子 | 完全系列（本では 531 回。サイトは完全列で統一済み） | mod:page-exact-sequences |
| projective module / injective module / Baer's criterion / divisible group / injective hull | 射影加群 / 入射加群 / ベールの判定法 / 可除群 / 入射包絡 | 単射加群、可除加群 | 本では射影加群 2・入射加群 1・可除加群 10。mod:page-projective-injective |
| bilinear map / pure tensor / extension of scalars / tensor product of algebras / complexification | 双線形写像 / 純テンソル / スカラーの拡大 / 代数のテンソル積 / 複素化 | 係数拡大、基底変換 | mod:page-tensor-products |
| flat / faithfully flat / character module / torsion-free | 平坦 / 忠実平坦 / 指標加群 / ねじれのない | | 松村。mod:page-flatness |
| Euclidean domain / principal ideal domain / unique factorization domain / irreducible element / prime element / greatest common divisor | ユークリッド環 / 単項イデアル整域 / 一意分解環 / 既約元 / 素元 / 最大公約元 | ユークリッド整域、PID、一意分解整域・UFD・素元分解整域 | 本でユークリッド環 48・ユークリッド整域 0、一意分解環 147・一意分解整域 7、単項イデアル整域 132。ring:page-euclid-pid-ufd |
| Smith normal form / invariant factors / elementary divisors / Jordan normal form / rational canonical form | スミス標準形 / 単因子 / 初等因子 / ジョルダン標準形 / 有理標準形 | | 雪江（単因子論）。mod:page-pid-modules |
| content / primitive polynomial / Gauss's lemma / Eisenstein's criterion / rational root theorem | 内容 / 原始多項式 / ガウスの補題 / アイゼンシュタインの判定法 / 有理根定理 | | 雪江。ring:page-gauss-lemma |
| module of fractions / local property / support / Nakayama's lemma / determinant trick / locally free | 分数加群 / 局所的性質 / 台 / 中山の補題 / 行列式のトリック / 局所自由 | サポート | 松村。ring:page-local-properties |
| Noetherian / Artinian / ascending (descending) chain condition / Noetherian induction / Hilbert basis theorem / Akizuki–Hopkins theorem | ネーター / アルティン / 昇鎖（降鎖）条件 / ネーター帰納法 / ヒルベルトの基底定理 / 秋月＝ホプキンスの定理 | | 松村。ring:page-noetherian-artinian |
| integral / integral closure / integrally closed / normal domain / lying over / going up / going down / incomparability | 整 / 整閉包 / 整閉 / 正規環 / 横たわり / 上昇 / 下降 / 比較不能 | 整閉整域 | 松村。ring:page-integral-extensions |
| GCD domain / Bezout domain / ACCP / atomic domain / monoid ring | GCD 整域 / ベズー整域 / 単項イデアルの昇鎖条件 / 原子的 / モノイド環 | | 仮（用例を未確認）。ring:page-gcd-bezout |
| valuation ring / valuation / value group / discrete valuation ring / uniformizer | 付値環 / 付値 / 値群 / 離散付値環 / 一意化元 | 賦値環、素元 | 本で付値環 245・離散付値環 107。ring:page-valuation-rings |
| Dedekind domain / fractional ideal / ideal class group | デデキント環 / 分数イデアル / イデアル類群 | デデキント整域 | 本でデデキント環 123・デデキント整域 0、分数イデアル 95、イデアル類群 68。ring:page-dedekind |
| Prüfer domain / invertible ideal | プリューファー整域 / 可逆イデアル | | 仮（日本語の本に用例なし）。ring:page-prufer |
| associated prime / primary ideal / primary decomposition / embedded prime / irreducible submodule | 随伴素イデアル / 準素イデアル / 準素分解 / 埋没素因子 / 既約部分加群 | 素因子、埋没素イデアル | 新妻（随伴素イデアル 6、埋没素因子）・雪江（埋没素因子）。準素イデアル 458・準素分解 130。ring:page-primary-decomposition |
| Nullstellensatz / Noether normalization / Zariski's lemma / algebraically independent / Jacobson ring | 零点定理 / ネーターの正規化定理 / ザリスキの補題 / 代数的に独立 / ジャコブソン環 | 正規化定理 | 本で零点定理 25・正規化定理 24。ring:page-nullstellensatz |
| graded ring / homogeneous / filtration / stable / Rees algebra / Artin–Rees lemma / associated graded ring / tangent cone / I-adic topology | 次数環 / 斉次 / フィルトレーション / 安定 / リース代数 / アルティン＝リースの補題 / 随伴次数環 / 接錐 / I 進位相 | 付随次数環、斉次＝同次 | 松村。ring:page-filtrations |
| completion / inverse limit / complete / separated / Krull intersection theorem / Hensel's lemma | 完備化 / 逆極限 / 完備 / 分離的 / クルルの交叉定理 / ヘンゼルの補題 | 射影極限 | 松村。ring:page-completion |
| Krull dimension / height / length / composition series / Hilbert polynomial / Hilbert–Samuel function / system of parameters / embedding dimension | クルル次元 / 高さ / 長さ / 組成列 / ヒルベルト多項式 / ヒルベルト＝サミュエル関数 / パラメーター系 / 埋め込み次元 | 巴系 | 松村（パラメーター系 65）。ring:page-dimension-theory |
| regular local ring / regular system of parameters / embedding dimension / Zariski tangent space | 正則局所環 / 正則なパラメーター系 / 埋め込み次元 / ザリスキ接空間 | | 本で正則局所環 212。ring:page-regular-local-rings |
| regular sequence / depth / grade | 正則列 / 深さ / グレード | 深度 | 本で正則列 17・深さ 75。ring:page-depth |
| Cohen–Macaulay ring / unmixedness theorem / equidimensional | コーエン＝マコーレー環 / 非混合性定理 / 等次元 | CM 環 | 仮（OCR で用例を拾えず）。ring:page-cohen-macaulay |
| Gorenstein ring / complete intersection / socle / type / injective dimension / canonical module | ゴレンシュタイン環 / 完全交叉 / ソークル / 型 / 入射次元 / 標準加群 | 台座 | 仮。ring:page-gorenstein |
| Koszul complex / Koszul homology / mapping cone / acyclic | コシュル複体 / コシュルホモロジー / 写像錐 / 非輪状 | コズール複体 | 仮（本棚にコシュルの用例なし、写像錐・非輪状は各 1 冊）。ring:page-koszul-depth |
| minimal free resolution / Betti number / Auslander–Buchsbaum formula / global dimension | 極小自由分解 / ベッチ数 / アウスランダー＝ブクスバウムの公式 / 大域次元 | — | 仮（本棚に用例なし）。ring:page-auslander-buchsbaum |
| left/right/two-sided ideal / simple ring / quaternions / opposite ring / matrix unit / cyclotomic polynomial | 左イデアル / 右イデアル / 両側イデアル / 単純環 / 四元数体 / 反対環 / 行列単位 / 円分多項式 | 四元数環, 逆環 | 本棚：四元数体 3・四元数環 1、両側イデアル 2、円分多項式 2、反対環・逆環 0（反対環を採用、仮）。mod:page-noncommutative-rings |
| simple module / semisimple module / completely reducible / Schur's lemma / semisimple ring | 単純加群 / 半単純加群 / 完全可約 / シューアの補題 / 半単純環 | 既約加群 | 本棚：半単純環 1（単純加群・シューアの補題は用例なし、仮）。mod:page-semisimple-modules |
| Wedderburn–Artin theorem / simple artinian ring / Jacobson radical (noncommutative) / Hopkins–Levitzki | ウェダーバーン＝アルティンの定理 / 単純アルティン環 / ジャコブソン根基 J(R) / ホプキンス＝レヴィツキの定理 | — | 本棚：ジャコブソン根基 1、他は用例なし（仮）。可換環のページでは rad(A) と書いている。mod:page-wedderburn-artin, mod:page-jacobson-radical |
| group ring / group algebra / representation / irreducible representation / Maschke's theorem / class sum | 群環 / 群環（k 代数として） / 表現 / 既約表現 / マシュケの定理 / 類和 | 群多元環 | 本棚：群環 3、群多元環 0。mod:page-maschke |
| dual group (character group) / annihilator | 指標群 / 零化群 | 双対群 | 雪江（指標群 19, 双対群 1）。grp:dual-group |
| Kummer extension / Kummer theory / Kummer pairing | クンマー拡大 / クンマー理論 / クンマー対 | | 雪江（クンマー理論 33）。fld:page-norm-kummer |
| Hilbert's theorem 90 / 1-cocycle / coboundary | ヒルベルトの定理 90 / 1 コサイクル / 1 コバウンダリー | | 雪江（コサイクル 51） |
| Artin-Schreier extension / inseparable degree | アルティン＝シュライアー拡大 / 非分離次数 | | 人名の区切りは既存の「＝」に合わせた。非分離次数は雪江・松村 |
| algebraic integer / central character / induced representation / class function / character table | 代数的整数 / 中心指標 / 誘導表現 / 類関数 / 指標表 | | 雪江（誘導表現 27、類関数 7、指標表 2）。rep: |
| transcendence basis / transcendence degree / algebraically independent / purely transcendental | 超越基底 / 超越次数 / 代数的独立 / 純超越拡大 | | 雪江（超越基底 36、代数的独立 35）。fld:page-transcendence-basis |
| presheaf / sheaf / stalk / germ / skyscraper sheaf / separated presheaf | 前層 / 層 / 茎 / 芽 / 摩天楼層 / 分離前層 | | 標準的。cat:page-presheaves-sheaves |
| sheafification / etale space / direct image / inverse image / extension by zero | 層化 / エタール空間 / 順像 / 逆像 / 0 拡張 | | 標準的。cat:page-sheafification, cat:page-direct-inverse-image |
| flasque (flabby) sheaf / soft sheaf / fine sheaf / Godement resolution / Čech cohomology | 脆弱層 / 軟層 / 細層 / ゴドマン分解 / チェックコホモロジー | | 標準的（脆弱層は「散布層」とも）。cat:page-flasque-cech |
| site / Grothendieck topology / covering sieve / Grothendieck topos / Giraud's theorem | サイト / グロタンディーク位相 / 被覆ふるい / グロタンディーク・トポス / ジローの定理 | | ふるいは既存の cat:sieve に合わせた |
| enriched category / Day convolution / string diagram / rigid (autonomous) / pivotal / ribbon | 豊穣圏 / デイ畳み込み / ストリング図式 / 剛性（自律的） / ピボタル / リボン圏 | | 豊穣圏は既存の cat:closed-category に合わせた。18M |
| Hopf algebra / antipode / quasitriangular / R-matrix / Tannaka duality | ホップ代数 / 対合射（アンチポード） / 準三角 / R 行列 / 淡中双対性 | | antipode は「対合射」を主に、括弧でアンチポードを併記 |
| operad / little cubes (disks) operad / E_n / Eckmann-Hilton / group completion | オペラッド / 小立方体（小円板）オペラッド / Eₙ / エックマン–ヒルトン / 群完備化 | | エックマン–ヒルトンは既存の cat:eckmann-hilton に合わせた |
| scheme / locally ringed space / separated / proper / universally closed / quasi-coherent / coherent | スキーム / 局所環付き空間 / 分離的（分離射） / 固有（固有射） / 普遍的に閉 / 準連接 / 連接 | | 標準的。14A/02-schemes（資料なし） |
| Weil divisor / Cartier divisor / divisor class group / Picard group / twisting sheaf | ヴェイユ因子 / カルティエ因子 / 因子類群 / ピカール群 / ねじれ層 | | 標準的。ag:page-divisors・ag:page-proj |
| ring of integers / integral basis / ramification index / residue degree / inert / split completely | 整数環 / 整数環の基底（整基底） / 分岐指数 / 相対次数 / 惰性的 / 完全分解 | | 雪江『整数論』（整数環の基底 14 回、相対次数 50 回、整基底は 0 回なので括弧で併記）。11R |
| decomposition group / inertia group / Frobenius element / different / regulator / fundamental unit | 分解群 / 惰性群 / フロベニウス元（置換） / 共役差積 / 単数基準 / 基本単数 | 差積（different） | 雪江（共役差積 7 回、単数基準 9 回）。差積は置換の差積（grp）と衝突するので共役差積を採用 |
| homotopy / homotopic / rel A / homotopy equivalence / contractible / retract / retraction / deformation retract | ホモトピー / ホモトープ / A を止めて（rel A） / ホモトピー同値 / 可縮 / レトラクト / レトラクション / 変位レトラクト | 変形レトラクト、引き込み（加群では引き込みを使う） | 小松・中岡・菅原（ホモトープ 109、可縮 100、変位レトラクト 38、レトラクション 25）。at:page-fundamental-group |
| path / loop / constant path / inverse path / fundamental group / simply connected / lift / covering space / degree | 道 / 閉道 / 定値道 / 逆の道 / 基本群 / 単連結 / 持ち上げ / 被覆空間 / 写像度 | ループ、リフト、回転数 | 小松・中岡・菅原（閉道 31、基本群 42、単連結 52、被覆空間 27、写像度 12、リフト 37）。持ち上げは野水 48 回でリフトより多いので採用。at:page-fundamental-group |
| covering map / evenly covered neighborhood / sheet / deck transformation / regular covering / universal covering / semilocally simply connected | 被覆（被覆写像） / 標準近傍 / 葉 / 被覆変換（被覆変換群） / 正則被覆 / 普遍被覆 / 弱局所単連結 | 均等に被覆される近傍、正規被覆、ガロア被覆、半局所単連結 | 小松・中岡・菅原（被覆変換 25、被覆変換群 11、普遍被覆 16、正則被覆 16、標準近傍、弱局所単連結）。at:page-covering-spaces |
| free product / amalgamated product / wedge (bouquet) of circles / attaching map / van Kampen theorem | 自由積 / 融合積 / ブーケ（円周の束） / 貼り付け写像 / ファン・カンペンの定理 | 融合自由積、ウェッジ和、ザイフェルト–ファン・カンペンの定理 | 標準的。at:page-van-kampen |
| simplicial complex / polyhedron / triangulation / simplicial map / oriented simplex / Delta-complex / reduced homology / Euler characteristic / Betti number | 単体複体 / 多面体 / 三角形分割 / 単体写像 / 有向単体 / Δ 複体（半単体的集合） / 被約ホモロジー / オイラー標数 / ベッチ数 | 簡約ホモロジー、単体的複体 | 小松・中岡・菅原（単体複体 215、多面体 76、三角形分割 89、単体写像 73、有向単体 11、Euler 標数）。被約ホモロジーは仮（小松に用例なし）。cycle はホモロジー代数のページに合わせて「サイクル」（小松は 9 回、輪体 0 回）。at:page-simplicial-homology |
| singular simplex / singular chain / singular homology / prism operator / relative homology / Hurewicz homomorphism | 特異単体 / 特異鎖 / 特異ホモロジー / プリズム作用素 / 相対ホモロジー / フレヴィッツ準同型 | 特異チェイン | 小松・中岡・菅原（特異単体 20、特異チェイン 30、特異ホモロジー 21、プリズム 9）。鎖はホモロジー代数のページの「鎖複体」に合わせた。at:page-singular-homology |
| barycentric subdivision / excision / Mayer-Vietoris sequence / good pair / local homology | 重心細分 / 切除 / マイヤー–ヴィートリス完全列 / 良い対 / 局所ホモロジー | | 標準的。at:page-excision |
| Jordan-Brouwer separation theorem / Jordan curve theorem / invariance of domain / Alexander duality | ジョルダン–ブラウワーの分離定理 / ジョルダンの曲線定理 / 領域不変性 / アレクサンダー双対性 | 領域の不変性 | 標準的。at:page-jordan-brouwer |
| degree (of a map of spheres) / antipodal map / hairy ball theorem / suspension | 写像度 / 対蹠写像 / 毛の生えた球面の定理 / 懸垂 | | 小松・中岡・菅原（写像度 12）。at:page-degree |
| CW complex / cell / skeleton / characteristic map / attaching map / cellular chain complex / cellular approximation | CW 複体 / 胞体 / 骨格 / 特性写像 / 貼り付け写像 / 胞体鎖複体 / 胞体近似定理 | 胞体複体、接着写像（一般位相のページでは「接着」） | 標準的。at:page-cellular-homology |
| simplicial approximation / Euler's polyhedron formula | 単体近似（単体近似定理） / オイラーの多面体定理 | | 小松・中岡・菅原（単体近似 35）。at:page-simplicial-singular |
| subcomplex / CW pair / partition of unity on a CW complex / locally contractible | 部分複体 / CW 対 / 1 の分割 / 局所可縮 | | 小松・中岡・菅原（部分複体 222）。at:page-cw-topology |
| open star / barycentric subdivision of a complex / cellular map / pinch map | 開星状体 / 重心細分 / 胞体写像 / つぶし写像 | 開星状、胞体的写像（2026-10-17 以前の一部のページ。和書の多数派に合わせて置換） | 小松・中岡・菅原（開星状体 10、胞体写像 56、胞体的写像 0）。つぶし写像は仮。at:page-approximation, at:page-sphere-maps |
| box map / normal form of sphere maps / Hopf degree theorem | 箱写像 / 標準形 / ホップの定理 | | 箱写像・標準形は本サイトの仮の用語（定義はページ内）。at:page-sphere-maps |
| Eilenberg-Steenrod axioms / homology theory / dimension axiom / additivity / coefficient group / universal coefficient theorem / extraordinary homology theory | アイレンバーグ–スティーンロッドの公理 / ホモロジー理論 / 次元公理 / 加法性公理 / 係数群 / 普遍係数定理 / 一般ホモロジー理論 | | 標準的。at:page-homology-axioms |
| acyclic models / Eilenberg-Zilber theorem / Kunneth theorem / cross product / Alexander-Whitney map / shuffle map | 非輪状モデル / アイレンバーグ–ジルバーの定理 / キュネットの定理 / クロス積 / アレクサンダー–ホイットニー写像 / シャッフル写像 | | 標準的（非輪状は仮。小松では「非輪状」の用例を未確認）。at:page-kunneth |
| singular cohomology / cochain / coboundary / Kronecker pairing / transfer / odd map / Borsuk-Ulam theorem | 特異コホモロジー / コチェイン / 余境界作用素 / クロネッカー積 / 転送 / 奇写像 / ボルスク–ウラムの定理 | コサイクル・コバウンダリー（雪江） | 標準的。at:page-singular-cohomology |
| cup product / cohomology ring / graded commutative / front face / back face | カップ積 / コホモロジー環 / 次数付き可換 / 前面 / 後面 | | 標準的（前面・後面は仮）。at:page-cup-product |
| Cech cohomology / good cover / nerve / double complex / total complex / Alexander-Spanier cohomology | チェックコホモロジー / 良い被覆 / 脈体 / 二重複体 / 全複体 / アレクサンダー–スパニエのコホモロジー | 神経（脈体の別訳） | 標準的（脈体は小松の用語を未確認、仮）。at:page-cech-comparison |
| Warsaw circle / quasi-circle / Hawaiian earring / exponential sheaf sequence / continuity (of Cech cohomology) | ワルシャワの円 / 擬円周 / ハワイの耳飾り / 指数層の完全列 / 連続性 | | 標準的（仮）。at:page-homology-counterexamples |
| topological manifold / closed manifold / orientation / orientable / orientation double cover / fundamental class | 位相多様体 / 閉多様体 / 向き / 向き付け可能 / 向きの二重被覆 / 基本類 | 向き付けられる | 標準的。at:page-orientation |
| link (of a simplex) / closed star / join / homology manifold / manifold with boundary / closed half-space / pure complex | まつわり複体 / 星状体 / 結 / ホモロジー多様体 / 境界付き多様体 / 閉半空間 / 純粋な複体 | リンク、閉星状体、ジョイン、境界をもつ多様体 | 小松・中岡・菅原（まつわり複体・結・星状体・ホモロジー多様体 45）。境界付き多様体は既存ページに合わせた。純粋は仮。at:page-manifold-complexes |
| cap product / compactly supported cohomology / Poincare duality / intersection form / signature / Lefschetz duality | キャップ積 / コンパクト台コホモロジー / ポアンカレ双対性 / 交叉形式 / 符号数 / ルフシェッツ双対性 | | 標準的。at:page-poincare-duality |
| homotopy group / relative homotopy group / compression criterion / cellular approximation | ホモトピー群 / 相対ホモトピー群 / 圧縮の基準 / 胞体近似定理 | | 標準的（圧縮の基準は仮）。at:page-homotopy-groups |
| Serre fibration / homotopy lifting property / fiber bundle / local trivialization / Hopf map (Hopf fibration) | セールファイブレーション / ホモトピー持ち上げ性質 / ファイバー束 / 局所自明化 / ホップ写像（ホップ・ファイブレーション） | ファイバー空間（小松） | 小松・中岡・菅原は「ファイバー空間」。at:page-fibrations |
| Hurewicz theorem / Eilenberg subcomplex / homotopy extension property / weak homotopy equivalence / Whitehead theorem / compression lemma / mapping cylinder / CW approximation | フレヴィッツの定理 / アイレンバーグの部分複体 / ホモトピー拡張性質 / 弱ホモトピー同値 / ホワイトヘッドの定理 / 圧縮補題 / 写像柱 / CW 近似 | | 小松・中岡・菅原（Hurewicz の定理）。at:page-hurewicz-whitehead |
| ordered field / Archimedean principle / supremum / completeness axiom / Dedekind axiom / nested interval property / Cauchy criterion / complete ordered field / Dedekind cut / completion | 順序体 / アルキメデスの原理 / 上限 / 連続の公理 / デデキントの公理 / 区間縮小法 / コーシーの収束条件 / 完備順序体 / デデキント切断 / 完備化 | デーデキント（杉浦）、上限公理、実数の完備性 | 杉浦『解析入門 I』（連続の公理 15、アルキメデスの原理 10、区間縮小法 13）。人名はサイトの既存表記「デデキント」。calc:page-ordered-fields ほか |
| mapping telescope / Milnor's lemma (additivity) / contraction (of an augmented complex) | 写像望遠鏡 / ミルナーの補題 / 縮約 | 写像テレスコープ | 和書の用例を確認できず（terms.py で 0 件）。直訳を仮採用し、別訳を index に入れた。at:page-uniqueness-infinite, at:page-kunneth |
| norm / equivalent norms / operator norm / Neumann series | ノルム / ノルムの同値 / 作用素ノルム / ノイマン級数 | | 標準的（杉浦・関数解析の和書で一般的）。calc:page-euclidean-space |
| total derivative (differentiable) / partial derivative / directional derivative / Jacobian matrix / gradient / C^1 / mean value inequality | 全微分（全微分可能・微分可能） / 偏微分係数 / 方向微分係数 / ヤコビ行列 / 勾配 / C¹ 級 / 平均値の不等式 | フレシェ微分、グラディエント | 標準的（杉浦『解析入門 I』）。和書テキストでは用例を確認できず（terms.py 0 件）。calc:page-differentiability |
| Schwarz theorem / multi-index / Hessian matrix / critical point / saddle point | シュワルツの定理 / 多重指数 / ヘッセ行列 / 臨界点 / 鞍点 | クレローの定理、停留点 | 標準的（杉浦）。calc:page-higher-derivatives |
| inverse function theorem / implicit function theorem / constant rank theorem / submersion / immersion / diffeomorphism / Lagrange multipliers | 逆関数定理 / 陰関数定理 / 階数定理 / 沈め込み / はめ込み / 微分同相写像 / ラグランジュの未定乗数法 | | 標準的（杉浦）。calc:page-inverse-implicit |
| box / Jordan measurable set (set with volume) / Jordan content / oscillation | 直方体 / ジョルダン可測集合（体積確定集合） / ジョルダン測度（体積） / 振動 | 面積確定（杉浦）、ジョルダン容量 | 杉浦『解析入門 I』の「体積確定」を別訳として併記。calc:page-multiple-integrals |
| Fubini's theorem / iterated integral / normal domain (region between graphs) | フビニの定理 / 累次積分 / 縦線集合 | 逐次積分、縦線領域 | 杉浦『解析入門 I』（縦線集合・累次積分）。calc:page-fubini |
| change of variables formula / Jacobian (determinant) / outer content / parallelepiped / polar coordinates / spherical coordinates | 変数変換公式 / ヤコビアン（ヤコビ行列式） / 外容量 / 平行体 / 極座標 / 球座標 | 関数行列式、外測度（ジョルダン） | 杉浦（変数変換公式）。外容量は仮の訳（ジョルダン外容量）。calc:page-change-of-variables |
| improper multiple integral / exhaustion / absolutely integrable / dominating function / differentiation under the integral sign | 広義重積分 / 近似列 / 絶対可積分 / 優関数 / 積分記号下の微分 | 増加近似列 | 杉浦（広義積分の近似列）。calc:page-parameter-integrals |
| differential form / wedge product / exterior derivative / pullback / closed form / exact form / Poincare lemma / singular cube / chain | 微分形式 / 外積（ウェッジ積） / 外微分 / 引き戻し / 閉形式 / 完全形式 / ポアンカレの補題 / 特異立方体 / 鎖 | | 標準的（『解析入門 II』・多様体の和書）。特異立方体は仮。calc:page-differential-forms |
| rectifiable curve / arc length / line integral / conservative field / potential / gradient field | 求長可能な曲線 / 弧長 / 線積分 / 保存場（保存力場） / ポテンシャル / 勾配場 | 長さをもつ曲線 | 杉浦『解析入門 II』。vec:page-curves-line-integrals |
| parametrized surface / surface area / Gram determinant / surface integral / flux / unit normal | パラメータ曲面 / 曲面積 / グラム行列式 / 面積分 / 流束 / 単位法線 | フラックス、曲面の面積 | 杉浦『解析入門 II』。vec:page-surface-integrals |
| curl (rotation) / divergence / Laplacian / Green's theorem / divergence theorem / vector potential / Helmholtz decomposition | 回転 / 発散 / ラプラシアン / グリーンの定理 / ガウスの発散定理 / ベクトルポテンシャル / ヘルムホルツ分解 | ローテーション、ダイバージェンス | 杉浦『解析入門 II』。vec:page-integral-theorems |
| minimal number of generators d(G) / p-rank / cyclic decomposition / irredundant generating set | 生成元の最小個数 / p ランク / 巡回分解 / （減らせない生成系：訳語を立てず説明で書く） | | 標準的（仮）。grp:page-minimal-cyclic-decomposition |
| Goursat's lemma / subdirect product / fibre product / section (subquotient) / diagonal subgroup | グルサの補題 / 部分直積 / ファイバー積 / 切片 / 対角部分群 | 亜直積 | 標準的（仮）。grp:page-subgroups-of-products |
| holomorphic / complex differentiable / entire function / domain (open connected) | 正則 / 複素微分可能 / 整関数 / 領域 | 正則函数（杉浦の表記。サイトは「関数」） | 杉浦 II 第 IX 章（整函数 46、領域）。cx:page-power-series |
| Cauchy–Riemann equations / conformal / Wirtinger derivative | コーシー–リーマンの方程式 / 等角 / ヴィルティンガー微分 | コーシー・リーマンの方程式（杉浦） | 人名の区切りはサイトの「–」に統一。cx:page-power-series |
| principal value / principal argument / branch of the logarithm | 主値 / 偏角の主値 / 対数の分枝 | | 杉浦 主値 11・偏角 29。「分枝」は用例が少ない（杉浦 I に 1）。cx:page-power-series |
| meromorphic / pole / essential singularity / removable singularity / residue / winding number / Laurent expansion | 有理型 / 極 / 真性特異点 / 除去可能な特異点 / 留数 / 回転数 / ローラン展開 | | 杉浦 II（有理型 36、真性特異点 24、除去可能 21、回転数 32、ローラン 22）。CX-05 以降で使う |
| regular curve / reparametrization / arc length parametrization / Frenet frame / distinguished Frenet frame / Frenet–Serret formulas | 正則曲線 / パラメータ変換（パラメータの取り替え） / 弧長パラメータ / フレネ標構 / 標準フレネ標構 / フレネ–セレの公式 | 径数変換、フレネ・セレの公式、フレネの公式 | 標準的。「標準フレネ標構」（distinguished）と「フレネ曲線」（c',…,c^{(n-1)} が一次独立）は本サイトでの呼び名。surf:page-curves-frenet |
| curvature / torsion / unit tangent / principal normal / binormal / osculating plane / normal plane / rectifying plane / circular helix / signed curvature | 曲率 / 捩率 / 単位接ベクトル / 主法線ベクトル / 従法線ベクトル / 接触平面 / 法平面 / 展直平面 / 常らせん / 符号付き曲率 | 捩れ率、つるまき線 | 捩率は nomizu で用例 46。surf:page-curves-frenet |
| closed curve / simple closed curve / rotation number (rotation index) / Umlaufsatz (theorem of turning tangents) / convex curve / vertex / four vertex theorem / limaçon | 閉曲線 / 単純閉曲線 / 回転数 / ホップの回転定理 / 凸曲線 / 頂点 / 四頂点定理 / リマソン | 回転指数、接線回転定理、パスカルの蝸牛形 | 標準的。回転数は複素解析の回転数（周回数）と区別するため、ページ内では「接ベクトルの回転数」の意味。surf:page-plane-curves-global |
| surface patch / regular surface / local parametrization (chart) / tangent plane / unit normal / Gauss map / first fundamental form / local isometry / catenoid / helicoid | 曲面片 / 正則曲面 / 局所パラメータ表示（座標近傍） / 接平面 / 単位法ベクトル / ガウス写像 / 第一基本形式 / 局所等長 / 懸垂面 / 常らせん面 | パラメータ付けられた曲面、局所座標系、カテノイド、ヘリコイド | 標準的。surf:page-regular-surfaces |
| second fundamental form / shape operator (Weingarten map) / normal curvature / principal curvature / principal direction / Gauss curvature / mean curvature / elliptic, hyperbolic, parabolic, planar point / umbilic / minimal surface | 第二基本形式 / 形作用素（ワインガルテン写像） / 法曲率 / 主曲率 / 主方向 / ガウス曲率 / 平均曲率 / 楕円点・双曲点・放物点・平坦点 / 臍点 / 極小曲面 | 型作用素、へそ点 | 標準的。surf:page-second-fundamental-form |
| Christoffel symbols / Gauss formula / Weingarten formula / Gauss equation / Codazzi–Mainardi equations / curvature tensor / Theorema Egregium / isothermal coordinates / fundamental theorem of surface theory | クリストッフェル記号 / ガウスの公式 / ワインガルテンの式 / ガウス方程式 / コダッツィ＝マイナルディ方程式 / 曲率テンソル / ガウスの驚異の定理 / 等温座標 / 曲面論の基本定理（ボネの定理） | テオレマ・エグレギウム、コダッチ方程式 | 標準的。surf:page-theorema-egregium |
| covariant derivative / parallel (vector field) / parallel transport / holonomy / geodesic curvature / geodesic / geodesic equation / exponential map / Clairaut's relation | 共変微分 / 平行 / 平行移動 / ホロノミー / 測地的曲率 / 測地線 / 測地線の方程式 / 指数写像 / クレローの関係式 | 測地曲率 | 標準的。surf:page-geodesics |
| orthonormal frame / connection form / structure equation / exterior angle / interior angle / geodesic triangle / angle excess / Gauss–Bonnet theorem | 正規直交標構 / 接続形式 / 構造方程式 / 外角 / 内角 / 測地三角形 / 角過剰 / ガウス＝ボネの定理 | ガウス・ボネの定理 | 標準的。surf:page-gauss-bonnet-local |
| orientation / orientable / triangulation / Euler characteristic / total curvature | 向き / 向き付け可能 / 三角形分割 / オイラー標数 / 全曲率 | オイラー数 | 標準的。surf:page-gauss-bonnet-global |
| chart (coordinate system) / atlas / smooth structure (maximal atlas) / smooth manifold / germ / derivation / tangent space / coordinate vectors / differential (pushforward) / cotangent space | 座標近傍 / アトラス（座標近傍系） / 可微分構造（極大アトラス） / 可微分多様体（滑らかな多様体） / 芽 / 導分 / 接空間 / 座標ベクトル / 写像の微分 / 余接空間 | チャート、局所座標系、微分可能構造 | 手元の和書テキストに多様体の本がなく、日本語の本での使用回数は未確認（仮）。pushforward の訳「押し出し」は圏論の pushout と衝突するので索引に入れない。mfd:page-smooth-manifolds |
| sum rule / product rule / double counting / fiber / generalized pigeonhole principle / falling factorial / binomial coefficient / Pascal's rule / Vandermonde's identity / multinomial coefficient / multinomial theorem / multiset / combination with repetition / composition | 和の法則 / 積の法則 / 二重数え上げ / ファイバー / 一般化された鳩の巣原理 / 下降階乗冪 / 二項係数 / パスカルの規則 / ヴァンデルモンドの恒等式 / 多項係数 / 多項定理 / 多重集合 / 重複組合せ / 合成 | 二通りに数える / — / — / 下降階乗 / — / パスカルの法則 / ファンデルモンドの恒等式 / — / — / — / 重複組み合わせ | 2026-11-12（comb:page-binomial-coefficients）。本棚の和書に組合せ論の本がなく用例なし（terms.py で 二項係数・多重集合のみ用例あり）。日本語の一般的な用法（高校数学の用語を含む）による。未確認のものは書き直してよい |
| inclusion-exclusion principle / sieve formula / Bonferroni inequalities / derangement / number of surjections / Euler's totient function | 包除原理（ほうじょげんり） / ふるいの公式 / ボンフェローニの不等式 / 完全順列 / 全射の個数 / オイラー関数 | 包含排除原理 / — / — / 攪乱順列・モンモール数 / — / — | 2026-11-12（comb:page-inclusion-exclusion）。和書に用例なし。「包除原理」「完全順列」は日本語で広く使われる言い方（一般的にはこう言われているが、本棚の資料では未確認）。別訳を index に入れた |
| set partition / block / Stirling numbers of the second kind / Bell numbers / Stirling numbers of the first kind / cycle (of a permutation) / rising factorial / integer partition / part / partition function / twelvefold way | 集合の分割 / ブロック / 第 2 種スターリング数 / ベル数 / 第 1 種スターリング数 / 巡回 / 上昇階乗冪 / 整数の分割 / 部分 / 分割数 / 十二通りの数え方 | — / — / — / — / — / サイクル / 上昇階乗 / 自然数の分割 / — / — / 12 通りの数え上げ | 2026-11-12（comb:page-twelvefold-way）。和書に用例なし。日本語の一般的な用法による（未確認）。「分割」は 05 で集合の分割と整数の分割の二義なので noAuto |
| order (of a power series) / summable family / substitution (composition) / compositional inverse / formal derivative / chain rule / formal exponential / formal logarithm / generalized binomial coefficient / binomial series | 位数 / 総和可能な族 / 代入（合成） / 合成についての逆元 / 形式的微分 / 連鎖律 / 指数 / 対数 / 一般の二項係数 / 二項級数 | 付値 / — / — / 逆級数 / — / — / — / — / 一般二項係数 / — | 2026-11-12（comb:page-formal-power-series）。「形式的冪級数環」「形式的微分」は環論の既存訳（ring:power-series-ring・ring:formal-derivative）に合わせた。他は和書に用例なし（未確認） |
| generating function / ordinary generating function / exponential generating function / binomial convolution / linear recurrence / characteristic root / Fibonacci numbers / Binet's formula / Dyck word / Catalan numbers / reflection principle / exponential formula | 母関数 / 通常型母関数 / 指数型母関数 / 二項畳み込み / 線形漸化式 / 特性根 / フィボナッチ数 / ビネの公式 / ディック語 / カタラン数 / 鏡像原理 / 指数公式 | 生成関数 / 通常母関数 / 指数母関数 / — / 線形回帰式 / — / — / — / ディック経路 / — / 反射原理 / — | 2026-11-12（comb:page-generating-functions）。「母関数」は確率論の既存ページでも使用（reviewed）。他は和書に用例なし（未確認） |
| Young diagram (Ferrers diagram) / conjugate partition / length (of a partition) / multiplicity / infinite product / Euler's partition theorem / pentagonal number theorem / generalized pentagonal numbers / Franklin's involution / self-conjugate partition | ヤング図形 / 共役（分割の） / 長さ / 重複度 / 無限積 / オイラーの分割定理 / 五角数定理 / 一般五角数 / フランクリンの対合 / 自己共役な分割 | フェラーズ図形 / 共役分割 / — / — / — / — / オイラーの五角数定理 / — / — / — | 2026-11-12（comb:page-partitions）。和書に用例なし（未確認）。「共役」は群論と組合せ論で別の意味（reviewed） |
| partially ordered set / interval / locally finite / incidence algebra / zeta function (of a poset) / Mobius function / Mobius inversion formula / Boolean lattice / divisor lattice / partition lattice / refinement / primitive necklace | 半順序集合 / 区間 / 局所有限 / 接続代数 / ゼータ関数 / メビウス関数 / メビウス反転公式 / ブール束 / 約数の束 / 分割束 / 細分 / 原始的な首飾り | 順序集合・ポセット / — / — / 隣接代数 / — / — / メビウスの反転公式 / — / — / — / — / — | 2026-11-12（comb:page-mobius-inversion）。和書に用例なし（未確認）。「局所有限」は位相と組合せ論で別の意味（reviewed） |
| cycle index / cycle type / weighted Burnside lemma / Polya enumeration theorem / pattern inventory / Cauchy's formula (for cycle types) | 巡回指数 / 巡回型 / 重み付きのバーンサイドの補題 / ポリアの数え上げ定理 / パターン目録 / コーシーの公式 | サイクル指標 / — / — / ポリアの定理 / — / — | 2026-11-12（comb:page-polya）。和書に用例なし（未確認） |
| graph / vertex / edge / adjacent / order / subgraph / induced subgraph / isomorphic / complete graph / neighbourhood / degree / minimum (maximum, average) degree / regular / handshake lemma / path / cycle / walk / girth / distance / diameter / radius / connected / component / k-connected / connectivity / edge-connectivity / cut vertex / bridge / Mader's theorem / Moore bound | グラフ / 頂点 / 辺 / 隣接 / 位数 / 部分グラフ / 誘導部分グラフ / 同型 / 完全グラフ / 近傍 / 次数 / 最小（最大・平均）次数 / 正則 / 握手補題 / 道 / 閉路 / 歩道 / 内周 / 距離 / 直径 / 半径 / 連結 / 連結成分 / k 連結 / 連結度 / 辺連結度 / 切断点 / 橋 / メーダーの定理 / ムーアの限界 | 点 / 枝 / — / — / — / — / 導出部分グラフ / — / — / — / — / — / — / 握手定理 / パス・路 / サイクル / ウォーク / 内周（ガース） / — / — / — / — / — / — / 点連結度 / — / 関節点 / — / — / — | 2026-11-12（graph:page-graphs）。本棚にグラフ理論の和書がなく用例なし。日本語の一般的な用法による（未確認）。別訳は index に一部入れた |
| tree / forest / leaf / spanning tree / Cayley's formula / Prufer code / bipartite graph / bipartition / complete bipartite graph / odd cycle / Euler tour / Eulerian graph | 木 / 森 / 葉 / 全域木 / ケイリーの公式 / プリューファー符号 / 二部グラフ / 二部分割 / 完全二部グラフ / 奇閉路 / オイラー回路 / オイラーグラフ | — / 林 / 端点 / スパニング木 / — / プリューファー列 / 2 部グラフ / — / — / — / オイラー閉路 / — | 2026-11-12（graph:page-trees-bipartite）。和書に用例なし（未確認） |
| edge space / cycle space / cut / cut space / bond / cyclomatic number / spanning forest / fundamental cycle / fundamental cut / incidence matrix | 辺空間 / 閉路空間 / カット / カット空間 / 結合 / 巡回数 / 全域森 / 基本閉路 / 基本カット / 接続行列 | — / サイクル空間 / 切断 / カットセット空間 / ボンド / 回路階数 / — / — / 基本カットセット / — | 2026-11-12（graph:page-cycle-space）。和書に用例なし（未確認）。「結合」(bond) は別訳「ボンド」を index に |
| subdivision / branch vertex / topological minor / minor / branch set / model / contraction | 細分 / 分岐点 / 位相的マイナー / マイナー / 分岐集合 / モデル / 縮約 | 細分割 / — / — / — / — / — / — | 2026-11-12（graph:page-minors）。和書に用例なし（未確認） |
| matching / perfect matching / 1-factor / k-factor / vertex cover / alternating path / augmenting path / Berge's lemma / Konig's theorem / Hall's marriage theorem / marriage condition / stable matching / preference / blocking pair / Gale-Shapley theorem / deferred acceptance | マッチング / 完全マッチング / 1 因子 / k 因子 / 頂点被覆 / 交互道 / 増加道 / ベルジュの補題 / ケーニッヒの定理 / ホールの結婚定理 / 結婚条件 / 安定マッチング / 選好 / ブロッキング対 / ゲール–シャプレーの定理 / 受入保留方式 | 対集合 / — / — / — / 点被覆 / 交互路 / 増加路 / — / — / ホールの定理 / — / 安定結婚 / — / — / — / DA 方式 | 2026-11-12（graph:page-bipartite-matching）。和書に用例なし（未確認）。「受入保留方式」はマーケットデザインの分野で使われる言い方（一般的にはこう言われているが未確認） |
| Tutte's condition / odd component / Tutte's theorem / bridgeless cubic graph / factor-critical / matchable / Tutte-Berge formula / Gallai-Edmonds structure theorem / blossom algorithm | タットの条件 / 奇成分 / タットの定理 / 橋のない 3 正則グラフ / 因子臨界 / マッチ可能 / タット–ベルジュの公式 / ガライ–エドモンズの構造定理 / 花の算法 | — / 奇連結成分 / — / — / — / — / — / — / ブロッサム法 | 2026-11-12（graph:page-general-matching）。和書に用例なし（未確認） |
| network / source / sink / capacity / flow / value of a flow / cut (of a network) / augmenting path (for flows) / residual capacity / max-flow min-cut theorem / integrality theorem / Edmonds-Karp algorithm | ネットワーク / 始点 / 終点 / 容量 / 流れ（フロー） / 値 / カット / 増加道 / 残余容量 / 最大流最小カット定理 / 整数性 / エドモンズ–カープの算法 | — / ソース / シンク / — / フロー / 流量 / 切断 / 増加路 / — / 最大フロー最小カット定理 / 整数性定理 / — | 2026-11-12（graph:page-network-flows）。和書に用例なし（未確認） |
| ear decomposition / H-path / A-B path / separate / separator / disjoint paths / independent paths / Menger's theorem / Whitney's theorem / fan lemma | 耳分解 / H 道 / A–B 道 / 分離する / 分離集合 / 互いに素な道 / 独立な道 / メンガーの定理 / ホイットニーの定理 / 扇補題 | — / — / — / — / 分離点集合 / 点素な道 / 内素な道 / — / — / ファン補題 | 2026-11-12（graph:page-menger）。和書に用例なし（未確認） |
| directed path / path cover / Gallai-Milgram theorem / chain / antichain / width / Dilworth's theorem / Mirsky's theorem / Erdos-Szekeres theorem / Sperner's theorem / symmetric chain decomposition | 有向道 / 道被覆 / ガライ–ミルグラムの定理 / 鎖 / 反鎖 / 幅 / ディルワースの定理 / ミルスキーの定理 / エルデシュ–セケレシュの定理 / スペルナーの定理 / 対称鎖分解 | 有向路 / パス被覆 / — / チェイン / 反鎖（アンチチェイン） / — / — / — / — / — / — | 2026-11-12（graph:page-dilworth）。「鎖」は集合論の既存訳に合わせた。「反鎖」は集合論（強制法の意味）と別義（reviewed） |
| planar graph / plane embedding / plane graph / face / sides of an edge / degree of a face / Euler's formula / Platonic solids | 平面的グラフ / 平面埋め込み / 平面グラフ / 面 / 辺の両側 / 面の次数 / オイラーの公式 / 正多面体 | 平面グラフ / 平面描画 / — / — / — / — / オイラーの多面体定理 / — | 2026-11-12（graph:page-plane-graphs）。「有限平面グラフ」「面」は多様体論の既存ページ（mfd:plane-graph）に合わせた |
| boundary graph (of a face) / theta graph / contractible edge / separation / order of a separation / Kuratowski's theorem / Wagner's theorem / edge-maximal | 境界グラフ / θ 形グラフ / 縮約可能な辺 / 分離 / 位数（分離の） / クラトフスキーの定理 / ワグナーの定理 / 辺について極大 | 面の境界 / θ グラフ / — / — / — / — / — / 辺極大 | 2026-11-12（graph:page-face-boundaries, graph:page-kuratowski）。和書に用例なし（未確認） |
| boundary of a set of faces / simple basis / MacLane's planarity criterion / plane dual / abstract dual / Whitney's theorem (duality) | 面の集合の縁 / 単純な基底 / マックレーンの判定法 / 平面双対 / 抽象的双対 / ホイットニーの定理 | — / — / マックレーンの平面性判定法 / 双対グラフ / 抽象双対 / — | 2026-11-12（graph:page-plane-duality）。「縁」はこのサイトでの仮の訳（未確認） |
| vertex colouring / k-colourable / chromatic number / colour class / greedy colouring / colouring number / critical graph / Kempe chain / five colour theorem / four colour theorem / Grotzsch's theorem / Brooks's theorem | 頂点彩色 / k 彩色可能 / 彩色数 / 色クラス / 貪欲彩色 / 彩色の番号 / 臨界グラフ / ケンペ鎖 / 5 色定理 / 4 色定理 / グレッチュの定理 / ブルックスの定理 | 点彩色 / k 色彩色可能 / 染色数 / — / — / 彩色数（col）/ — / ケンペ鎖（ケンペチェーン） / 五色定理 / 四色定理 / — / — | 2026-11-12（graph:page-vertex-coloring）。和書に用例なし（未確認）。col(G) の訳「彩色の番号」は仮 |
| edge colouring / chromatic index / line graph / missing colour / alpha/beta path / Vizing's theorem / list colouring / k-choosable / choice number / list chromatic index / kernel / Galvin's theorem / list colouring conjecture | 辺彩色 / 彩色指数 / 線グラフ / 欠けている色 / α/β 道 / ヴィジングの定理 / リスト彩色 / k 選択可能 / 選択数 / リスト彩色指数 / 核 / ガルヴィンの定理 / リスト彩色予想 | 枝彩色 / 辺彩色数 / ライングラフ / — / — / ビジングの定理 / — / k 選択可能（k-choosable） / リスト彩色数 / — / カーネル / — / — | 2026-11-12（graph:page-edge-list-coloring）。和書に用例なし（未確認） |
| perfect graph / clique number / independence number / complement / hole / antihole / chordal graph / pasting / expanding a vertex / perfect graph theorem / strong perfect graph theorem / comparability graph / interval graph | パーフェクトグラフ / クリーク数 / 独立数 / 補グラフ / 穴 / 反穴 / 弦グラフ / 貼り合わせ / 頂点の膨張 / パーフェクトグラフ定理 / 強パーフェクトグラフ定理 / 比較可能性グラフ / 区間グラフ | 完全グラフ（perfect） / — / 独立点数 / 余グラフ / — / — / 三角化グラフ / — / — / 完全グラフ定理 / 強完全グラフ定理 / — / — | 2026-11-12（graph:page-perfect-graphs）。perfect はユーザーが確定（2026-11-12「パーフェクトグラフか理想グラフでいい」）。別訳「理想グラフ」も索引に |
| multigraph / loop / tail / head / circulation / Kirchhoff's law / H-flow / nowhere-zero flow / k-flow / flow number / flow polynomial / deletion-contraction / even graph / flow-colouring duality / 5-flow conjecture | 多重グラフ / ループ / 尾 / 頭 / 循環 / キルヒホッフの法則 / H フロー / 至るところ 0 でないフロー / k フロー / フロー数 / フロー多項式 / 削除と縮約 / 偶グラフ / フローと彩色の双対性 / 5 フロー予想 | — / 自己ループ / 始点 / 終点 / — / — / — / 零点なしフロー / — / — / — / 削除縮約 / — / — / — | 2026-11-12（graph:page-flows-coloring）。和書に用例なし（未確認） |
| Hamilton cycle / Hamilton path / hamiltonian / Bondy-Chvatal closure / Ore's theorem / Dirac's theorem / Chvatal's theorem / Chvatal-Erdos theorem / t-tough / toughness | ハミルトン閉路 / ハミルトン道 / ハミルトン的 / ハミルトン閉包 / オーレの定理 / ディラックの定理 / フヴァータルの定理 / フヴァータル–エルデシュの定理 / t タフ / タフネス | ハミルトンサイクル / ハミルトンパス / ハミルトングラフ / 閉包 / — / — / クヴァータルの定理 / — / — / 強靭性 | 2026-11-12（graph:page-hamilton-cycles）。Chvátal の表記は「フヴァータル」とした（別表記「クヴァータル」「シュヴァタール」もある。未確認） |
| infinite graph / locally finite / ray / double ray / tail (of a ray) / König's infinity lemma / de Bruijn-Erdos theorem / infinite Hall theorem / end / unfriendly partition | 無限グラフ / 局所有限 / 半無限道 / 両側無限道 / 尾（半無限道の） / ケーニッヒの無限補題 / ド・ブライン–エルデシュの定理 / 無限版ホールの定理 / エンド / 非友好的分割 | — / — / レイ / 二重レイ / テイル / ケーニッヒの補題 / — / — / 端 / — | 2026-11-12（graph:page-infinite-graphs）。ray は「半無限道」とした（Diestel の ray。エンドは辺の端点と区別するため片仮名） |
| quasi-ordering / well-quasi-ordering / good sequence / bad sequence / minimal bad sequence / Dickson's lemma / Higman's lemma / rooted tree / tree-order / Kruskal's tree theorem | 擬順序 / 整擬順序 / 良い列 / 悪い列 / 極小な悪い列 / ディクソンの補題 / ヒグマンの補題 / 根付き木 / 木の順序 / クラスカルの木定理 | 前順序 / 良擬順序 / — / — / — / — / — / — / — / — | 2026-11-12（graph:page-wqo-kruskal）。wqo は「整擬順序」とした（「良擬順序」「よい擬順序」の表記もある） |
| tree-decomposition / part / width / tree-width / adhesion set / bramble / touch / cover / order of a bramble / grid / cross / path-decomposition | 木分解 / 部分 / 幅 / 木幅 / 付着集合 / ブランブル / 接する / 被覆 / 位数 / 格子 / 十字 / 道分解 | ツリー分解 / バッグ / — / ツリー幅 / — / 藪 / — / — / — / グリッド / — / パス分解 | 2026-11-12（graph:page-tree-width）。bramble は片仮名「ブランブル」とした（定訳は未確認） |
| graph property / minor-closed / forbidden minor / Kuratowski set / graph minor theorem / minor testing / self-minor conjecture | グラフの性質 / マイナーで閉じた / 禁止マイナー / クラトフスキー集合 / グラフマイナー定理 / マイナー判定 / 自己マイナー予想 | — / マイナー閉 / 除外マイナー / 障害集合 / ロバートソン–シーモアの定理 / — / — | 2026-11-12（graph:page-graph-minor-theorem） |
| extremal number / extremal graph / complete multipartite graph / Turán graph / Turán's theorem / vertex duplication / Mantel's theorem / Erdős–Stone theorem / Kővári–Sós–Turán theorem | 極値数 / 極値グラフ / 完全多部グラフ / トゥラングラフ / トゥランの定理 / 複製 / マンテルの定理 / エルデシュ–ストーンの定理 / コヴァーリ–ショーシュ–トゥランの定理 | 極値関数 / — / — / ターングラフ / ターンの定理 / — / — / — / — | 2026-11-13（comb:page-turan）。Turán は「トゥラン」とした（2026-11-13 ユーザー指示。「ターン」の表記もある） |
| density / ε-regular pair / ε-regular partition / exceptional set / index (energy) / regularity lemma / counting lemma | 密度 / ε 正則な対 / ε 正則な分割 / 例外集合 / 分割の指数 / 正則性補題 / 数え上げ補題 | — / ε 正則対 / ε 正則分割 / — / エネルギー / 正則化補題 / — | 2026-11-13（comb:page-regularity-lemma） |
| regularity graph / reduced graph / blow-up / embedding lemma (key lemma) / triangle removal lemma / Roth's theorem / Szemerédi's theorem | 正則性グラフ / 縮約グラフ / ブローアップ / 埋め込み補題 / 三角形除去補題 / ロスの定理 / セメレディの定理 | — / 簡約グラフ / — / 鍵補題 / — / — / — | 2026-11-13（comb:page-regularity-applications） |
| Ramsey number / monochromatic / multicolour Ramsey number / Wagner graph / bounded degree Ramsey | ラムゼー数 / 単色 / 多色ラムゼー数 / ワグナーグラフ / 有界次数グラフのラムゼー数 | — / 単彩 / — / — / — | 2026-11-13（comb:page-ramsey-numbers） |
| combinatorial line / combinatorial subspace / variable word / Hales–Jewett theorem / van der Waerden's theorem / Schur's theorem / colour focusing / compactness principle / Moser spindle | 組合せ直線 / 組合せ部分空間 / 変数語 / ヘイルズ–ジュエットの定理 / ファン・デル・ヴェルデンの定理 / シューアの定理 / 色の集中 / コンパクト性原理 / モーザーのスピンドル | — / — / — / — / ファン・デル・ワールデンの定理 / — / — / — / — | 2026-11-13（comb:page-van-der-waerden） |
| induced Ramsey theorem / Ramsey graph / vertex expansion G[U→H] / unavoidable substructure / wheel / double wheel / crown / Möbius crown | 誘導ラムゼー定理 / ラムゼーグラフ / 頂点の置き換え / 避けられない部分構造 / 車輪 / 二重車輪 / 冠 / メビウス冠 | — / — / — / 不可避な部分構造 / ホイール / — / クラウン / — | 2026-11-13（comb:page-induced-ramsey） |
| minimal counterexample / configuration / reducible / unavoidable set / discharging / Wernicke's theorem / Birkhoff diamond / Tait's theorem | 最小反例 / 配置 / 可約 / 避けられない集合 / 放電法 / ヴェルニケの定理 / バーコフのダイヤモンド / テイトの定理 | 極小反例 / 構成 / 可約な配置 / 不可避集合 / ディスチャージング / — / — / — | 2026-11-13（graph:page-four-colour） |
| probabilistic method / random graph / edge probability / first moment method / union bound / alteration method / Caro–Wei bound / tournament / dominating set / Lovász local lemma | 確率的方法 / ランダムグラフ / 辺確率 / 第 1 モーメント法 / 和の上界 / 変更法 / カロ–ウェイの評価 / トーナメント / 支配集合 / ロヴァースの局所補題 | — / 無作為グラフ / — / 一次モーメント法 / ブールの不等式 / 修正法 / — / — / — / — | 2026-11-13（comb:page-probabilistic-method） |
| almost all / extension property / second moment method / variance / threshold function / density / balanced graph / evolution of random graphs | ほとんどすべて / 拡張性 / 2 次モーメント法 / 分散 / 閾値関数 / 密度 / 平衡グラフ / ランダムグラフの進化 | 殆ど全て / 拡張公理 / 二次モーメント法 / — / しきい値関数 / — / バランスグラフ / — | 2026-11-13（comb:page-thresholds） |
| block design / t-design / BIBD / replication number / incidence matrix / Fisher's inequality / symmetric design / Steiner triple system / derived design / complementary design / Fano plane | ブロックデザイン / t デザイン / 釣り合い型不完備ブロックデザイン / 反復数 / 接続行列 / フィッシャーの不等式 / 対称デザイン / シュタイナーの三重系 / 導来デザイン / 補デザイン / ファノ平面 | 区画計画 / — / 釣合い型不完備ブロック計画 / 反復度 / 結合行列 / — / — / シュタイナー三重系 / — / — / — | 2026-11-13（comb:page-block-designs） |
| projective plane / order / affine plane / parallel class / Latin square / orthogonal Latin squares / MOLS / Bose's theorem / Bruck–Ryser theorem | 射影平面 / 位数 / アフィン平面 / 平行類 / ラテン方陣 / 直交ラテン方陣 / 互いに直交するラテン方陣 / ボースの定理 / ブルック–ライザーの定理 | — / — / 擬似平面 / — / — / — / — / — / ブルック–ライザー–チョウラの定理（対称デザイン一般） | 2026-11-13（comb:page-projective-planes） |
| matroid / independent set / augmentation axiom / basis / rank / submodularity / circuit / loop / parallel / uniform matroid / graphic matroid / linear matroid / partition matroid / fundamental circuit | マトロイド / 独立集合 / 増加公理 / 基 / 階数 / 劣モジュラ性 / 閉路 / ループ / 平行 / 一様マトロイド / グラフ的マトロイド / 線形マトロイド / 分割マトロイド / 基本閉路 | — / — / 拡張公理 / 基底 / ランク / 劣モジュラ / サーキット / — / — / — / 閉路マトロイド / ベクトルマトロイド / — / — | 2026-11-13（comb:page-matroid-axioms） |
| dual matroid / cobasis / deletion / contraction / coloop / matroid minor / greedy algorithm / Rado–Edmonds theorem / Kruskal's algorithm / transversal matroid / partial transversal | 双対マトロイド / 余基 / 削除 / 縮約 / コループ / マトロイドのマイナー / 貪欲法 / ラドー–エドモンズの定理 / クラスカルの方法 / 横断マトロイド / 部分横断 | — / — / — / — / 余ループ / — / 欲張り法 / — / クラスカル法 / トランスバーサルマトロイド / — | 2026-11-13（comb:page-matroid-duality-greedy） |
| adjacency matrix / spectrum / Rayleigh quotient / Wilf's theorem / Hoffman ratio bound / strongly regular graph / Moore graph / Hoffman–Singleton theorem / cospectral | 隣接行列 / スペクトル / レイリー商 / ウィルフの定理 / ホフマンの比の上界 / 強正則グラフ / ムーアグラフ / ホフマン–シングルトンの定理 / 同スペクトル | — / 固有値の集合 / — / — / ホフマンの限界 / 強正則グラフ / — / — / 共スペクトル | 2026-11-13（comb:page-graph-spectra） |
| Laplacian / oriented incidence matrix / algebraic connectivity / matrix tree theorem / number of spanning trees / totally unimodular | ラプラシアン / 向き付けられた接続行列 / 代数的連結度 / 行列木定理 / 全域木の個数 / 完全単模 | ラプラス行列 / 有向接続行列 / フィードラー値 / 行列・木定理 / 全域木数 / 完全ユニモジュラ | 2026-11-13（comb:page-laplacian-matrix-tree） |
| Young tableau / standard Young tableau / corner / row insertion / bumping / insertion tableau / recording tableau / Robinson–Schensted correspondence / Schensted's theorem / longest increasing subsequence | ヤング盤 / 標準ヤング盤 / 角 / 行挿入 / 押し出し / 挿入盤 / 記録盤 / ロビンソン–シェンステッド対応 / シェンステッドの定理 / 最長増加部分列 | ヤング・タブロー / 標準タブロー / コーナー / 行挿入 / バンプ / P シンボル / Q シンボル / RS 対応 / — / — | 2026-11-13（comb:page-young-tableaux）。tableau は「盤」とした（「タブロー」の表記も多い） |
| hook / arm / leg / hook length / hook length formula / branching rule / hook walk | フック / 腕 / 脚 / フック長 / フック長公式 / 分岐則 / フックの歩み | — / アーム / レッグ / 鉤長 / 鉤公式 / — / フック・ウォーク | 2026-11-13（comb:page-hook-length） |
| affine combination / affine subspace / affine hull / affinely independent / convex set / convex combination / convex hull / polytope / simplex / Carathéodory's theorem / Radon's theorem / Helly's theorem / relative interior | アフィン結合 / アフィン部分空間 / アフィン包 / アフィン独立 / 凸集合 / 凸結合 / 凸包 / 凸多面体 / 単体 / カラテオドリの定理 / ラドンの定理 / ヘリーの定理 / 相対的内部 | — / 平坦 / アフィン閉包 / 擬独立 / — / — / 凸閉包 / ポリトープ / シンプレックス / — / — / — / 相対内部 | 2026-11-13（poly:page-convex-sets） |
| hyperplane / halfspace / nearest point / supporting hyperplane / face / exposed face / extreme point / facet / Minkowski's theorem / polar set / bipolar theorem | 超平面 / 半空間 / 最近点 / 支持超平面 / 面 / 露出面 / 端点 / ファセット / ミンコフスキーの定理 / 極集合 / 双極定理 | — / — / 最近接点 / 支持平面 / フェイス / 露呈面 / 極点 / 余次元 1 の面 / — / 極体 / — | 2026-11-13（poly:page-faces-polarity） |
| vertex / polyhedral set / irreducible representation / Minkowski–Weyl theorem / V-representation / H-representation / face lattice / conjugate face / dual polytope / combinatorially equivalent | 頂点 / 多面的集合 / 既約な表示 / ミンコフスキー–ワイルの定理 / V 表示 / H 表示 / 面の束 / 共役な面 / 双対多面体 / 組合せ同値 | — / 多面体（polyhedron）/ 冗長でない表示 / 多面体の基本定理 / 頂点表示 / 不等式表示 / 面束 / 双対面 / 双対ポリトープ / 組合せ的同型 | 2026-11-14（poly:page-polytopes-polyhedra） |
| edge / vertex figure / graph of a polytope / simple polytope / simplicial polytope / moment curve / cyclic polytope / Gale's evenness condition / neighbourly polytope | 辺 / 頂点図形 / 多面体のグラフ / 単純多面体 / 単体的多面体 / モーメント曲線 / 巡回多面体 / ゲールの偶数性条件 / 近隣多面体 | — / 頂点形 / 1 骨格 / 単純ポリトープ / 単体的ポリトープ / モーメント曲線（積率曲線）/ サイクリック多面体 / ゲールの偶数条件 / 隣接多面体 | 2026-11-14（poly:page-simple-cyclic） |
| f-vector / hyperplane section / generic direction / Euler's relation / h-vector / Dehn–Sommerville relations | f ベクトル / 超平面による切り口 / 一般の向き / オイラーの関係式 / h ベクトル / デーン–ソマーヴィルの関係式 | 面ベクトル / 断面 / 一般の位置にある方向 / オイラーの多面体定理・オイラー–ポアンカレの公式 / — / デーン–ゾンマーフィルトの関係式 | 2026-11-14（poly:page-euler-dehn-sommerville） |
| upper bound theorem / lower bound theorem / stacked polytope / g-theorem / McMullen's conditions / M-sequence | 上限定理 / 下限定理 / 積み上げ多面体 / g 定理 / マクマレンの条件 / M 列 | 上界定理 / 下界定理 / 積層多面体 / — / — / O 列（マコーレー列） | 2026-11-14（poly:page-upper-lower-bound） |
| Euclidean algorithm / extended Euclidean algorithm / Lamé's theorem / linear Diophantine equation / fundamental theorem of arithmetic / p-adic valuation / least common multiple | ユークリッドの互除法 / 拡張ユークリッド互除法 / ラメの定理 / 1 次不定方程式 / 算術の基本定理 / p 進付値 / 最小公倍数 | 互除法 / — / — / 1 次ディオファントス方程式 / 素因数分解の一意性 / p 進指数・p 進加法付値 / — | 2026-11-14（nt:page-divisibility） |
| congruence / modulus / linear congruence / simultaneous congruences / Euler's totient function / Wilson's theorem / Carmichael number | 合同式 / 法 / 1 次合同式 / 連立合同式 / オイラー関数 / ウィルソンの定理 / カーマイケル数 | 合同 / モジュラス / — / — / オイラーの φ 関数・トーシェント / — / 絶対擬素数 | 2026-11-15（nt:page-congruences） |
| primitive root / order modulo m / index (discrete logarithm) / n-th power residue | 原始根 / 位数（法 m での） / 指数（離散対数） / n 乗剰余 | — / 法 m での位数 / インデックス / 冪剰余 | 2026-11-15（nt:page-primitive-roots） |
| Gauss's lemma / Eisenstein's lemma / Jacobi symbol | ガウスの補題 / アイゼンシュタインの補題 / ヤコビ記号 | — / — / — | 2026-11-15（nt:page-quadratic-residues） |
| multiplicative character / Gauss sum / Jacobi sum | 乗法的指標 / ガウス和 / ヤコビ和 | 乗法指標・ディリクレ指標（有限体の）/ — / — | 2026-11-15（nt:page-gauss-jacobi-sums） |
| arithmetic function / multiplicative function / Dirichlet convolution / Möbius function / divisor function / perfect number / Mersenne prime | 数論的関数 / 乗法的関数 / ディリクレ積 / メビウス関数 / 約数関数 / 完全数 / メルセンヌ素数 | 算術関数 / 乗法関数 / ディリクレ畳み込み / — / — / — / — | 2026-11-15（nt:page-multiplicative-functions） |
| Gaussian prime / Jacobi's two square theorem / Lagrange's four square theorem / Euler's four square identity | ガウス素元 / ヤコビの 2 平方定理 / ラグランジュの 4 平方定理 / オイラーの 4 平方恒等式 | ガウス素数 / — / 4 平方和定理 / — | 2026-11-15（nt:page-sums-of-squares） |
| simple continued fraction / partial quotient / convergent / complete quotient / Dirichlet's approximation theorem / best approximation / Hurwitz's theorem | 単純連分数 / 部分商 / 近似分数 / 完全商 / ディリクレの近似定理 / 最良近似 / フルヴィッツの定理 | 正則連分数 / — / 収束子・主近似分数 / — / — / 最良近似分数 / — | 2026-11-15（nt:page-continued-fractions） |
| quadratic irrational / periodic continued fraction / reduced quadratic irrational / fundamental solution (Pell) | 2 次無理数 / 循環連分数 / 簡約された 2 次無理数 / 基本解 | — / 周期連分数 / 簡約 2 次無理数 / 最小解 | 2026-11-15（nt:page-quadratic-irrationals） |
| absolute value / non-archimedean / ultrametric inequality / equivalent absolute values / Ostrowski's theorem / complete discretely valued field / unit filtration / Hensel's lemma (factorization) / Teichmüller representative | 絶対値 / 非アルキメデス的 / 超距離不等式 / 同値な絶対値 / オストロフスキーの定理 / 完備離散付値体 / 単数群のフィルトレーション / ヘンゼルの補題（因数分解の持ち上げ） / タイヒミュラー代表元 | 付値 / 非アルキメデス付値 / 強三角不等式 / — / — / — / 高次単数群 / — / — | 2026-11-18（nt:page-absolute-values） |
| extension of absolute values / ramification index / residue degree / Krasner's lemma / local field | 絶対値の拡張 / 分岐指数 / 剰余次数 / クラスナーの補題 / 局所体 | 付値の延長 / — / 惰性次数 / — / 非アルキメデス局所体 | 2026-11-18（nt:page-local-extensions） |
| unramified extension / totally ramified / tamely ramified / wildly ramified / Frobenius automorphism / Eisenstein polynomial | 不分岐拡大 / 完全分岐 / 順分岐 / 暴分岐 / フロベニウス自己同型 / アイゼンシュタイン多項式 | — / 全分岐 / 穏やかに分岐 / 激しく分岐・野生分岐 / フロベニウス置換 / — | 2026-11-18（nt:page-unramified-ramified） |
| ramification groups (lower numbering) / inertia group / Hilbert's formula / Herbrand function / upper numbering / Hasse–Arf theorem | 分岐群（下付き番号） / 惰性群 / ヒルベルトの公式 / エルブランの関数 / 上付き番号 / ハッセ–アルフの定理 | 高次分岐群 / — / ヒルベルトの差積公式 / — / 上付き番号付け / — | 2026-11-18（nt:page-ramification-groups） |
| local class field theory / local reciprocity map / existence theorem / Hilbert symbol / Hilbert's product formula / local Kronecker–Weber theorem | 局所類体論 / 局所相互写像 / 存在定理 / ヒルベルト記号 / ヒルベルトの積公式 / 局所クロネッカー–ウェーバーの定理 | — / ノルム剰余記号・アルティン写像 / — / ノルム剰余記号 / ヒルベルトの相互法則 / — | 2026-11-18（nt:page-local-class-field-theory） |
| Dirichlet series / Euler product / Riemann zeta function / Dirichlet character / principal character / Dirichlet L-function | ディリクレ級数 / オイラー積 / リーマンのゼータ関数 / ディリクレ指標 / 主指標 / ディリクレの L 関数 | — / オイラー乗積 / ゼータ関数 / 指標 / 単位指標 / L 関数 | 2026-11-18（nt:page-dirichlet-series） |
| Landau's lemma / Dirichlet's theorem on arithmetic progressions / Dirichlet density | ランダウの補題 / ディリクレの算術級数定理 / ディリクレ密度 | — / 算術級数定理 / 解析的密度 | 2026-11-18（nt:page-dirichlet-theorem） |
| theta function / completed zeta function / functional equation / trivial zeros / Bernoulli numbers / primitive character | テータ関数 / 完備化されたゼータ関数 / 関数等式 / 自明な零点 / ベルヌーイ数 / 原始指標 | ヤコビのテータ関数 / 完備ゼータ関数 / — / 自明零点 / — / 原始的指標 | 2026-11-18（nt:page-functional-equation） |
| Chebyshev functions / von Mangoldt function / Legendre's formula / Chebyshev's bounds / Mertens' theorems | チェビシェフ関数 / フォン・マンゴルト関数 / ルジャンドルの公式 / チェビシェフの評価 / メルテンスの定理 | — / マンゴルト関数 / — / チェビシェフの不等式 / — | 2026-11-18（nt:page-chebyshev） |
| prime number theorem / Newman's Tauberian theorem / Riemann hypothesis / logarithmic integral | 素数定理 / ニューマンのタウバー型定理 / リーマン予想 / 対数積分 | — / ニューマンの解析的定理 / — / li 関数 | 2026-11-18（nt:page-prime-number-theorem） |
| Dedekind zeta function / Kronecker symbol / analytic class number formula | デデキントゼータ関数 / クロネッカー記号 / 解析的類数公式 | — / — / 類数公式 | 2026-11-18（nt:page-dedekind-zeta） |
| Dirichlet's class number formula / Gauss circle problem | ディリクレの類数公式 / 円の格子点 | 類数公式 / ガウスの円問題 | 2026-11-18（nt:page-class-number-formula） |
| G-module / invariants / coinvariants / augmentation ideal / group cohomology / group homology / periodic resolution | G 加群 / 不変元 / 余不変元 / 添加イデアル / 群のコホモロジー / 群のホモロジー / 周期的な分解 | — / 固定元 / — / 増大イデアル / — / — / 周期分解 | 2026-11-19（ha:page-group-cohomology） |
| induced module / coinduced module / Shapiro's lemma / restriction / corestriction / inflation | 誘導加群 / 余誘導加群 / シャピロの補題 / 制限 / 余制限 / インフレーション | — / — / — / 制限写像 / 移送（transfer）/ 膨張 | 2026-11-19（ha:page-change-of-groups） |
| group extension / factor set / complement / Schur–Zassenhaus theorem | 群の拡大 / 因子団 / 補群 / シューア–ツァッセンハウスの定理 | — / 因子系 / 補部分群 / — | 2026-11-19（ha:page-group-extensions） |
| complete resolution / Tate cohomology / Herbrand quotient | 完全分解 / テイトのコホモロジー / エルブラン商 | 完備分解 / テイト・コホモロジー / エルブランの商 | 2026-11-19（ha:page-tate-cohomology） |
| cup product / Galois cohomology / Kummer isomorphism / Tate–Nakayama theorem / relative Brauer group | カップ積 / ガロアコホモロジー / クンマーの同型 / テイト–中山の定理 / 相対ブラウアー群 | — / — / クンマー写像 / — / — | 2026-11-19（ha:page-cup-products-galois） |
| place / finite place / infinite place / normalized absolute value / product formula / restricted product / adele ring | 素点 / 有限素点 / 無限素点 / 正規化された絶対値 / 積公式 / 制限直積 / アデール環 | 付値 / 有限付値 / 無限付値 / — / — / 制限積 / アデール | 2026-11-20（nt:page-places-adeles） |
| idele group / idele class group / content (volume) / S-unit / approximation theorem / modulus / ray class group | イデール群 / イデール類群 / 体積 / S 単数 / 近似補題 / 法 / 射類群 | — / — / 内容・ノルム / — / 近似定理 / モジュラス / 射類群（合同イデアル類群） | 2026-11-20（nt:page-ideles） |
| decomposition group (of a place) / completely split / semilocal component / cohomologically trivial | 分解群 / 完全分解 / 半局所成分 / コホモロジー的に自明 | — / — / — / — | 2026-11-20（nt:page-galois-ideles） |
| first inequality / permutation lattice | 第一不等式 / 置換格子 | 第 1 不等式 / — | 2026-11-20（nt:page-first-inequality） |
| global class field theory / Artin reciprocity / existence theorem / ray class field / Hilbert class field / Kronecker–Weber theorem | 大域類体論 / アルティンの相互法則 / 存在定理 / 射類体 / ヒルベルト類体 / クロネッカー–ウェーバーの定理 | — / アルティン相互律 / — / 射類体（合同類体）/ 絶対類体 / — | 2026-11-20（nt:page-global-class-field-theory） |
| quadratic space / isometry / isotropic vector / hyperbolic plane / anisotropic / Witt's theorem / Witt cancellation / Witt index | 2 次空間 / 等長写像 / 等方ベクトル / 双曲平面 / 非等方的 / ヴィットの定理 / ヴィットの消去定理 / ヴィット指数 | 2 次加群 / 計量射 / 零ベクトル（不採用） / — / — / — / — / — | 2026-11-20（nt:page-quadratic-spaces） |
| Chevalley–Warning theorem / power sum | シュヴァレー–ワーニングの定理 / 冪和 | シュバレー・ワーニングの定理 / — | 2026-11-20（nt:page-finite-field-forms） |
| square class / Hasse invariant | 平方類 / ハッセ不変量 | — / ハッセ・ヴィット不変量 | 2026-11-20（nt:page-hilbert-symbol-squares, nt:page-local-forms） |
| Hasse–Minkowski theorem / local-global principle / Meyer's theorem / Davenport–Cassels lemma / three squares theorem / triangular number | ハッセ–ミンコフスキーの定理 / 局所大域原理 / マイヤーの定理 / ダヴェンポート–カッセルスの補題 / 3 平方和定理 / 三角数 | — / ハッセ原理 / — / — / — / — | 2026-11-20（nt:page-hasse-minkowski, nt:page-three-squares） |
| unimodular lattice / index (signature) / even (type II) / odd (type I) / characteristic vector / indivisible vector / stable isomorphism / E8 lattice | ユニモジュラー格子 / 指数 / 偶（II 型） / 奇（I 型） / 特性ベクトル / 分割できないベクトル / 安定同型 / E8 格子 | — / 符号数（τ の意味で） / 偶格子 / 奇格子 / — / 原始ベクトル / — / — | 2026-11-20（nt:page-unimodular-lattices） |
| Milnor's classification of indefinite unimodular lattices | ミルナーの分類定理 | — | 2026-11-20（nt:page-indefinite-lattices） |
| modular group / fundamental domain / modular form / cusp form / weight / Eisenstein series / valence formula / modular invariant j | モジュラー群 / 基本領域 / モジュラー形式 / 尖点形式 / 重さ / アイゼンシュタイン級数 / 次数公式 / モジュラー不変量 j | — / — / 保型形式（広義） / カスプ形式 / ウェイト / — / 価数公式・k/12 公式 / j 不変量 | 2026-11-20（nt:page-modular-group, nt:page-modular-forms） |
| Lipschitz formula / Jacobi product formula / Ramanujan tau function / Hecke operator / Hecke eigenform / theta series / Poisson summation | リプシッツの公式 / ヤコビの積公式 / ラマヌジャンの τ 関数 / ヘッケ作用素 / ヘッケ固有形式 / テータ級数 / ポアソンの和公式 | — / — / — / — / 同時固有形式 / テータ関数 / — | 2026-11-20（nt:page-q-expansions, nt:page-hecke-operators, nt:page-theta-functions） |
| elliptic curve / Weierstrass equation / chord-tangent law / uniformization / j-invariant | 楕円曲線 / ワイエルシュトラス方程式 / 弦と接線の法則 / 一意化 / j 不変量 | — / ワイエルシュトラス標準形 / 割線と接線の方法 / 一意化定理 / — | 2026-11-20（nt:page-complex-tori, nt:page-group-law） |
| torsion point / Nagell–Lutz theorem / naive height / descent / weak Mordell–Weil theorem / Mordell's theorem / rank | 捩れ点 / ナゲル–ルッツの定理 / 高さ / 降下 / 弱モーデル–ヴェイユの定理 / モーデルの定理 / 階数 | ねじれ点 / — / 素朴な高さ / 無限降下法 / — / モーデル–ヴェイユの定理（一般） / ランク | 2026-11-20（nt:page-torsion-points, nt:page-heights-descent, nt:page-mordell） |
| filtration / adapted / progressively measurable / stopping time / continuous martingale | フィルトレーション / 適合過程 / 発展的可測 / 停止時刻 / 連続マルチンゲール | 情報系 / 適合 / — / マルコフ時刻 / — | 2026-11-21（prb:page-continuous-martingales） |
| Itô integral / Itô isometry / simple process / local martingale / Itô process / Itô's formula / exponential martingale | 伊藤積分 / 伊藤の等長性 / 単純過程 / 局所マルチンゲール / 伊藤過程 / 伊藤の公式 / 指数マルチンゲール | 確率積分 / — / 階段過程 / — / — / 伊藤の補題 / ドレアン–ドレイドの指数 | 2026-11-21（prb:page-ito-integral, prb:page-ito-formula） |
| stochastic differential equation / strong solution / pathwise uniqueness / weak solution / geometric Brownian motion / Ornstein–Uhlenbeck process / Girsanov theorem / Cameron–Martin formula / density process | 確率微分方程式 / 強解 / 道ごとの一意性 / 弱解 / 幾何ブラウン運動 / オルンシュタイン–ウーレンベック過程 / ギルサノフの定理 / キャメロン–マルティンの公式 / 密度過程 | — / — / 軌道の一意性 / — / — / OU 過程 / ギルサノフ変換 / — / — | 2026-11-21（prb:page-sde, prb:page-girsanov） |
| large deviations / rate function / good rate function / large deviation principle / logarithmic moment generating function / Legendre transform / Chernoff bound / exponential tilting / Cramér's theorem | 大偏差 / レート関数 / 良いレート関数 / 大偏差原理 / 対数積率母関数 / ルジャンドル変換 / チェルノフの上界 / 指数的な傾け / クラメールの定理 | 大偏差原理 / 速度関数 / — / — / キュムラント母関数 / ルジャンドル–フェンシェル変換 / チェルノフ限界 / エッシャー変換 / — | 2026-11-25（prb:page-cramer, prb:page-ldp） |
| exponential tightness / contraction principle / Varadhan's lemma / empirical measure / type / type class / relative entropy / Sanov's theorem | 指数的緊密性 / 縮約原理 / ヴァラダンの補題 / 経験分布 / 型 / 型類 / 相対エントロピー / サノフの定理 | — / 縮小原理 / ヴァラダンの積分補題 / 経験測度 / タイプ / タイプクラス / カルバック–ライブラー情報量 / — | 2026-11-25（prb:page-ldp, prb:page-sanov） |
| statistical model / sample / statistic / sample mean / sample variance / empirical distribution function / chi-square distribution / Student's t distribution / degrees of freedom | 統計モデル / 標本 / 統計量 / 標本平均 / 標本分散（不偏分散） / 経験分布関数 / χ² 分布 / t 分布 / 自由度 | — / 無作為標本 / — / — / 不偏標本分散 / — / カイ二乗分布 / スチューデントの t 分布 / — | 2026-11-26（stat:page-sampling） |
| estimator / bias / unbiased / mean squared error / method of moments / likelihood / maximum likelihood estimator / score / Fisher information / Cramér–Rao bound / efficient estimator / sufficient statistic / factorization theorem / Rao–Blackwell theorem | 推定量 / 偏り / 不偏 / 平均二乗誤差 / モーメント法 / 尤度 / 最尤推定量 / スコア関数 / フィッシャー情報量 / クラメール–ラオの不等式 / 有効推定量 / 十分統計量 / 分解定理 / ラオ–ブラックウェルの定理 | — / バイアス / — / — / 積率法 / — / — / — / — / クラメール–ラオの下限 / — / — / ネイマンの分解定理 / — | 2026-11-26（stat:page-point-estimation, stat:page-efficiency） |
| consistency / asymptotic normality / Slutsky's theorem / delta method / confidence interval / confidence level / coverage probability / pivotal quantity / Wald interval / Wilson interval / bootstrap | 一致性 / 漸近正規性 / スルツキーの定理 / デルタ法 / 信頼区間 / 信頼係数 / 被覆確率 / 枢軸量 / ワルド区間 / ウィルソンの区間 / ブートストラップ | — / — / — / — / — / 信頼水準 / — / ピボット / — / ウィルソンのスコア区間 / — | 2026-11-26（stat:page-asymptotics, stat:page-confidence-intervals） |
| hypothesis test / null hypothesis / alternative hypothesis / test function / rejection region / size / level / power / type I error / type II error / p-value / test statistic / probability integral transform | 仮説検定 / 帰無仮説 / 対立仮説 / 検定関数 / 棄却域 / 大きさ / 有意水準 / 検出力 / 第 1 種の誤り / 第 2 種の誤り / p 値 / 検定統計量 / 確率積分変換 | — / — / — / — / 危険域 / サイズ / — / 検定力 / 第一種過誤 / 第二種過誤 / 有意確率 / — / — | 2026-11-26（stat:page-testing-framework） |
| most powerful test / Neyman–Pearson lemma / randomized test / monotone likelihood ratio / uniformly most powerful test / Karlin–Rubin theorem / paired t test / pooled variance / F distribution / likelihood ratio test / Wilks' theorem / goodness-of-fit test / Lindeberg replacement | 最強力検定 / ネイマン–ピアソンの補題 / 乱択検定 / 単調尤度比 / 一様最強力検定 / カーリン–ルービンの定理 / 対応のある t 検定 / プールした分散 / F 分布 / 尤度比検定 / ウィルクスの定理 / 適合度検定 / リンデベルグの置き換え法 | — / — / 確率化検定 / — / UMP 検定 / — / 対応のある 2 標本 t 検定 / 合併分散 / — / — / — / — / — | 2026-11-26（stat:page-neyman-pearson ほか） |
| multiple testing / family-wise error rate / false discovery rate / Bonferroni correction / Holm's method / Benjamini–Hochberg procedure | 多重検定 / 族単位の誤り率 / 偽発見率 / ボンフェローニ法 / ホルム法 / ベンジャミニ–ホッホベルク法 | 多重比較 / ファミリーワイズエラー率 / — / ボンフェローニ補正 / ホルムの方法 / BH 法 | 2026-11-26（stat:page-multiple-testing） |
| linear model / design matrix / least squares estimator / normal equations / hat matrix / residual / residual sum of squares / leverage | 線形モデル / 計画行列 / 最小二乗推定量 / 正規方程式 / ハット行列 / 残差 / 残差平方和 / てこ比 | — / デザイン行列 / — / — / 射影行列 / — / — / レバレッジ | 2026-11-26（stat:page-least-squares） |
| best linear unbiased estimator / Gauss–Markov theorem / generalized least squares / Aitken's theorem / coefficient of determination / standard error / nested models | 最良線形不偏推定量 / ガウス–マルコフの定理 / 一般化最小二乗法 / エイトケンの定理 / 決定係数 / 標準誤差 / 入れ子モデル | BLUE / — / — / — / R² / — / — | 2026-11-26（stat:page-gauss-markov, stat:page-normal-linear-model） |
| principal component analysis / principal component score / proportion of variance explained / Ky Fan inequality / Courant–Fischer theorem / Weyl's inequality / ridge regression / lasso / soft thresholding / overfitting / prediction error | 主成分分析 / 主成分得点 / 寄与率 / カイ・ファンの不等式 / クーラント–フィッシャーの定理 / ワイルの不等式 / リッジ回帰 / ラッソ / 軟しきい値 / 過学習 / 予測誤差 | — / — / — / キー・ファンの不等式 / ミニマックス原理 / — / 尾根回帰 / — / ソフトしきい値 / 過適合 / 汎化誤差 | 2026-11-26（stat:page-pca, stat:page-regularization） |
| prior distribution / posterior distribution / marginal likelihood / Bayes risk / Bayes estimator / posterior expected loss / credible interval / highest posterior density region / improper prior | 事前分布 / 事後分布 / 周辺尤度 / ベイズリスク / ベイズ推定量 / 事後期待損失 / 信用区間 / 最高事後密度区域 / 非正則な事前分布 | — / — / エビデンス / — / — / 事後リスク / 確信区間・ベイズ信頼区間 / HPD 区間 / 変則事前分布 | 2026-11-27（stat:page-bayes-theorem） |
| conjugate prior / beta distribution / gamma distribution / predictive distribution / rule of succession / posterior consistency / Bayes factor / Lindley's paradox | 共役事前分布 / ベータ分布 / ガンマ分布 / 予測分布 / 継続の法則 / 事後分布の一致性 / ベイズ因子 / リンドレーの逆説 | 自然共役事前分布 / — / — / 事後予測分布 / 連続の法則 / — / — / ジェフリーズ–リンドレーの逆説 | 2026-11-27（stat:page-conjugate-priors, stat:page-posterior-consistency） |
| Markov chain Monte Carlo / detailed balance / reversible chain / Metropolis–Hastings algorithm / proposal / acceptance probability / ergodic average / Gibbs sampler | マルコフ連鎖モンテカルロ法 / 詳細つり合い / 可逆なマルコフ連鎖 / メトロポリス–ヘイスティングス法 / 提案分布 / 採択確率 / エルゴード平均 / ギブス・サンプラー | MCMC / 詳細釣り合い条件 / — / — / — / 受理確率 / — / ギブスサンプリング | 2026-11-27（stat:page-mcmc） |
| Poisson process / arrival time / counting process / intensity / independent increments / order statistics | ポアソン過程 / 到着時刻 / 計数過程 / 強度 / 独立増分 / 順序統計量 | — / 到着時点 / 計数過程 / 率・到着率 / — / — | 2026-11-27（stat:page-poisson-process） |
| time series / weakly stationary process / autocovariance function / autocorrelation / white noise / autoregressive model / random walk / unit root | 時系列 / 弱定常過程 / 自己共分散関数 / 自己相関 / ホワイトノイズ / 自己回帰モデル / ランダムウォーク / 単位根 | — / 2 次定常過程・共分散定常 / — / — / 白色雑音 / AR モデル / 酔歩 / — | 2026-11-27（stat:page-autoregressive） |
| extreme value distribution / Gumbel distribution / Fréchet distribution / Weibull distribution / max-stable / Mills ratio / return level / heavy tail / regular variation / Pareto distribution / one big jump / subexponential distribution / Hill estimator | 極値分布 / グンベル分布 / フレシェ分布 / ワイブル分布 / 最大安定 / ミルズ比 / 再現レベル / 裾の重い分布 / 正則変動 / パレート分布 / 1 回の大きな跳び / 劣指数分布 / ヒルの推定量 | — / — / — / — / — / — / 再現期待値 / ヘビーテール / — / — / 単一大跳躍原理 / — / — | 2026-11-27（stat:page-extreme-values, stat:page-heavy-tails） |
| preference relation / rational / utility function / lexicographic preference / locally nonsatiated / quasi-concave | 選好関係 / 合理的 / 効用関数 / 辞書式選好 / 局所非飽和 / 準凹 | — / — / — / — / 局所不飽和 / — | 2026-11-27（econ:page-preferences-utility）。手元の日本語の本に経済学書がなく、使用回数は調べられなかった（terms.py で 0 件） |
| Marshallian demand / indirect utility function / expenditure function / Hicksian demand / Slutsky equation / Walras' law | 需要 / 間接効用関数 / 支出関数 / 補償需要 / スルツキー方程式 / ワルラス法則 | マーシャルの需要 / — / — / ヒックスの需要 / — / — | 2026-11-27（econ:page-consumer）。同上 |
| production set / profit function / law of supply / Hotelling's lemma / cost function / conditional factor demand / Shephard's lemma | 生産集合 / 利潤関数 / 供給の法則 / ホテリングの補題 / 費用関数 / 条件付き要素需要 / シェパードの補題 | — / — / — / — / — / — / — | 2026-11-27（econ:page-producer）。「生産関数」は計算可能性の productive function と同じ語なので terms.json の reviewed に「生産関数@*」 |
| partial equilibrium / consumer surplus / total surplus / tax incidence / deadweight loss / elasticity | 部分均衡 / 消費者余剰 / 総余剰 / 税の帰着 / 死荷重 / 弾力性 | — / — / — / — / 死重損失・厚生損失 / — | 2026-11-27（econ:page-partial-equilibrium） |
| exchange economy / endowment / Walrasian equilibrium / excess demand / Gale–Nikaido–Debreu lemma / Pareto efficient / welfare theorems / contract curve | 交換経済 / 初期保有 / ワルラス均衡 / 超過需要 / ゲール–二階堂–ドブリューの補題 / パレート効率的 / 厚生経済学の基本定理 / 契約曲線 | — / 初期賦存 / 競争均衡 / — / — / パレート最適 / — / — | 2026-11-27（econ:page-general-equilibrium, econ:page-welfare-theorems） |
| externality / marginal damage / Pigouvian tax / Coase theorem / disagreement point / Nash bargaining solution / cap-and-trade | 外部性 / 限界被害 / ピグー税 / コースの定理 / 決裂点 / ナッシュ交渉解 / 排出量取引 | 外部効果 / — / — / — / 威嚇点 / — / キャップ・アンド・トレード | 2026-11-28（econ:page-externalities）。経済学の本は手元になく、使用回数は調べられなかった |
| public good / non-rivalry / non-excludability / Samuelson condition / free rider / Lindahl equilibrium / Groves mechanism / Clarke (pivot) mechanism / dominant strategy | 公共財 / 非競合性 / 非排除性 / サミュエルソン条件 / ただ乗り / リンダール均衡 / グローブス・メカニズム / クラーク・メカニズム / 支配戦略 | — / 非競合的 / 排除不可能性 / — / フリーライダー / — / — / ピボット・メカニズム / — | 2026-11-28（econ:page-public-goods） |
| monopoly / marginal revenue / Lerner index / Cournot equilibrium / best response / Bertrand paradox / perfect price discrimination | 独占 / 限界収入 / ラーナー指数 / クールノー均衡 / 最適反応 / ベルトランの逆説 / 完全価格差別 | — / — / — / — / 最適応答 / — / 第 1 種価格差別 | 2026-11-28（econ:page-monopoly-oligopoly） |
| adverse selection / market for lemons / moral hazard / principal–agent problem / participation constraint / incentive compatibility constraint / first best / second best | 逆選択 / レモン市場 / モラルハザード / 依頼人–代理人問題 / 参加制約 / 誘因両立制約 / ファーストベスト / セカンドベスト | 逆淘汰 / — / 道徳的危険 / プリンシパル–エージェント問題 / 個人合理性制約 / インセンティブ両立制約 / 最善 / 次善 | 2026-11-28（econ:page-asymmetric-information） |
| consumption function / marginal propensity to consume / multiplier / balanced budget multiplier / paradox of thrift / IS-LM model / crowding out / liquidity trap / automatic stabilizer | 消費関数 / 限界消費性向 / 乗数 / 均衡予算乗数 / 倹約の逆説 / IS-LM モデル / クラウディング・アウト / 流動性の罠 / 自動安定化装置 | — / — / — / — / 節約のパラドックス / — / 押しのけ効果 / — / ビルト・イン・スタビライザー | 2026-11-28（econ:page-keynesian） |
| social welfare function / utilitarian / maximin / Pigou–Dalton transfer / negative income tax / Laffer curve / optimal taxation | 社会厚生関数 / 功利主義的 / マキシミン / ピグー–ドルトン移転 / 負の所得税 / ラッファー曲線 / 最適課税 | — / — / — / — / — / — / — | 2026-11-28（econ:page-redistribution） |
| input–output analysis / input coefficient matrix / Leontief inverse / productive matrix / embodied labor / linear programming / Farkas lemma / complementary slackness / shadow price / market socialism | 産業連関分析 / 投入係数行列 / レオンチェフ逆行列 / 生産的な行列 / 体化労働 / 線形計画法 / ファルカスの補題 / 相補性条件 / 影の価格 / 市場社会主義 | — / — / — / — / 投下労働 / — / ファルカスの定理 / 相補スラック性 / シャドウ・プライス / — | 2026-11-28（econ:page-planning）。「生産的」は計算可能性の productive set と同じ語なので terms.json の reviewed に「生産的@*」 |
| reproduction scheme / constant capital / variable capital / surplus value / rate of exploitation / prices of production / Fundamental Marxian Theorem / Okishio theorem | 再生産表式 / 不変資本 / 可変資本 / 剰余価値 / 搾取率 / 生産価格 / マルクスの基本定理 / 置塩の定理 | — / — / — / — / 剰余価値率 / — / — / — | 2026-11-28（econ:page-marxian） |
| creative destruction / quality ladder / research arbitrage / single-peaked preferences / median voter theorem / Condorcet winner / Meltzer–Richard model | 創造的破壊 / 品質のはしご / 研究の裁定条件 / 単峰的選好 / 中位投票者定理 / コンドルセ勝者 / メルツァー–リチャードの定理 | — / 品質の梯子 / — / 単峰型選好 / — / — / メルツァー–リチャード・モデル | 2026-11-28（econ:page-endogenous-change） |
| money / medium of exchange / unit of account / store of value / fiat money / commodity money / legal tender / double coincidence of wants / numeraire | 貨幣 / 交換の媒介 / 価値の尺度 / 価値の保存 / 不換紙幣 / 商品貨幣 / 法貨 / 欲望の二重の一致 / 価値尺度財 | — / 交換手段 / 計算単位 / 価値貯蔵手段 / 法定不換紙幣 / — / 法定通貨 / 欲求の二重の一致 / ニューメレール | 2026-12-02（econ:page-money-definition）。法律上の「貨幣」（硬貨）と範囲が違うことをページに注記 |
| overlapping generations model / real balances / stationary monetary equilibrium / golden rule | 世代重複モデル / 実質貨幣残高 / 定常貨幣均衡 / 黄金律 | 重複世代モデル / — / — / — | 2026-12-02（econ:page-overlapping-generations） |
| search model of money / money holder / commodity holder | 貨幣の探索モデル / 貨幣保有者 / 財保有者 | サーチ・モデル / — / — | 2026-12-02（econ:page-kiyotaki-wright） |
| quantity equation / velocity of money / quantity theory / seigniorage / hyperinflation / bubble | 数量方程式 / 流通速度 / 貨幣数量説 / 通貨発行益 / ハイパーインフレ / 泡 | 交換方程式 / 貨幣の回転率 / — / シニョリッジ / — / バブル | 2026-12-02（econ:page-quantity-inflation） |
| monetary base / money multiplier / reserve ratio / bank run / sequential service / suspension of convertibility / deposit insurance | ベースマネー / 貨幣乗数 / 準備率 / 取り付け / 逐次払い戻し / 払い戻しの停止 / 預金保険 | マネタリーベース / 信用乗数 / 預金準備率 / 銀行取り付け / — / 兌換停止 / — | 2026-12-02（econ:page-banking） |
| crypto-asset / halving / double spending / proof of work / gambler's ruin / central bank digital currency | 暗号資産 / 半減期 / 二重支払い / プルーフ・オブ・ワーク / ギャンブラーの破産 / 中央銀行デジタル通貨 | 仮想通貨（2020 年 5 月 1 日以前の法令上の呼称） / — / 二重使用 / 作業証明 / 賭博者の破産 / CBDC | 2026-12-02（econ:page-digital-money）。法令上の呼称は金融庁の頁で 2026-12-02 に確認 |
| task-based model / automation / displacement effect / productivity effect / reinstatement effect / so-so automation | タスクのモデル / 自動化 / 置き換え効果 / 生産性効果 / 復元効果 / そこそこの自動化 | タスク・ベースのモデル / — / 代替効果（消費者理論の代替効果と紛れるので不採用） / — / 再配置効果 / — | 2026-12-03（econ:page-ai-tasks）。経済学の本が手元になく使用回数は未確認 |
| Baumol cost disease / bottleneck / idea production function / finite-time blow-up / semi-endogenous growth | ボーモルのコスト病 / ボトルネック / アイデアの生産関数 / 有限時間の爆発 / 準内生的成長 | — / — / 知識生産関数 / 有限時間特異点 / 半内生的成長 | 2026-12-03（econ:page-ai-growth） |
| universal basic income / sovereign wealth fund / capital income tax | ベーシックインカム / 政府系ファンド / 資本所得税 | 基本所得・ユニバーサル・ベーシックインカム / ソブリン・ウェルス・ファンド / — | 2026-12-03（econ:page-ubi） |
| superstar / winner-take-all / Pólya urn / preferential attachment / power law | スーパースター / 勝者総取り / ポリアの壺 / 優先的選択 / べき則 | — / — / ポリアの壷 / 優先的接続 / 冪乗則 | 2026-12-03（econ:page-oshi-economy） |
| Ramsey rule / Gordon growth model / price–dividend ratio | ラムゼー則 / ゴードンの公式 / 配当倍率 | ラムゼイ・ルール / 配当割引モデル / 株価配当比率 | 2026-12-03（econ:page-ai-finance） |
| no-trade theorem / common prior / common knowledge / momentum trading / algorithmic collusion / monoculture | 無取引定理 / 共通の事前確率 / 共有知識 / モメンタム取引 / アルゴリズムによる共謀 / 単一栽培 | ノー・トレード定理 / 共通事前分布 / 共通知識 / — / アルゴリズム・カルテル / モノカルチャー | 2026-12-03（econ:page-ai-market-stability） |
| arbitrage / equivalent martingale measure / risk-neutral measure / fundamental theorem of asset pricing / replication / complete market / state price / Arrow security | 裁定 / 同値なマルチンゲール測度 / 危険中立測度 / 資産価格の基本定理 / 複製 / 完備市場 / 状態価格 / アロー証券 | 裁定取引・アービトラージ / 同値マルチンゲール測度 / リスク中立測度 / — / — / — / — / アロー・ドブリュー証券 | 2026-12-04（econ:page-ftap） |
| binomial model / self-financing strategy / delta hedge / American option / Snell envelope / early exercise / superhedging | 二項モデル / 自己資金調達的な戦略 / デルタヘッジ / アメリカン・オプション / スネル包絡 / 早期行使 / 超過ヘッジ | CRR モデル / 自己充足的戦略 / — / アメリカ型オプション / スネル包 / — / スーパーヘッジ | 2026-12-04（econ:page-binomial-model, econ:page-american-options） |
| Black–Scholes formula / volatility / Greeks (delta, gamma, vega, theta, rho) / implied volatility / Feynman–Kac formula / digital option | ブラック–ショールズの公式 / ボラティリティ / ギリシャ文字（デルタ・ガンマ・ベガ・セータ・ロー） / インプライド・ボラティリティ / ファインマン–カッツの公式 / デジタル・オプション | — / 変動率 / グリークス / 予想変動率 / — / バイナリー・オプション | 2026-12-04（econ:page-black-scholes, econ:page-greeks-pde） |
| barrier option / knock-in / knock-out / in-out parity / incomplete market / superhedging duality / volatility smile / model risk | バリア・オプション / ノックイン / ノックアウト / イン・アウト・パリティ / 不完備市場 / 超過ヘッジの双対性 / ボラティリティのスマイル / モデルの危険 | — / — / — / — / 非完備市場 / — / ボラティリティ・スマイル / モデル・リスク | 2026-12-04（econ:page-barrier-options, econ:page-incomplete-markets） |
| mean-variance analysis / minimum-variance frontier / two-fund separation / capital market line / tangency portfolio / Sharpe ratio | 平均分散分析 / 最小分散フロンティア / 二基金分離 / 資本市場線 / 接点ポートフォリオ / シャープ比 | — / 効率的フロンティア / 2 ファンド分離定理 / — / 接点ポートフォリオ（市場ポートフォリオ） / シャープ・レシオ | 2026-12-04（econ:page-mean-variance） |
| CAPM / beta / security market line / systematic risk / idiosyncratic risk / arbitrage pricing theory / factor loading / risk premium | CAPM（資本資産価格モデル） / ベータ / 証券市場線 / システマティック・リスク / 個別の危険 / 裁定価格理論 / ファクター負荷 / リスク・プレミアム | — / — / — / 体系的危険 / 非システマティック・リスク・固有リスク / APT / ファクター・ローディング / — | 2026-12-04（econ:page-capm-apt） |
| Kelly criterion / growth-optimal portfolio / Merton fraction | ケリー基準 / 成長最適ポートフォリオ / マートンの割合 | ケリーの公式 / — / マートン比率 | 2026-12-04（econ:page-kelly） |
| value at risk / expected shortfall / coherent risk measure / subadditivity / quantile function | バリュー・アット・リスク（VaR） / 期待ショートフォール / 整合的な危険尺度 / 劣加法性 / 分位点関数 | — / 条件付き VaR（CVaR） / コヒーレント・リスク尺度 / — / 分位関数 | 2026-12-04（econ:page-risk-measures） |
| short rate / zero-coupon bond / yield curve / term structure / mean reversion / Vasicek model | 短期金利 / 割引債 / イールド・カーブ / 金利の期間構造 / 平均回帰 / バシチェック・モデル | 瞬間短期金利 / ゼロクーポン債 / 利回り曲線 / — / — / ヴァシチェク・モデル | 2026-12-04（econ:page-vasicek） |
| credit risk / default / structural model / credit spread / intensity (hazard rate) / reduced-form model | 信用リスク / デフォルト / 構造モデル / 信用スプレッド / 強度（ハザード率） / 誘導型モデル | — / 債務不履行 / — / — / デフォルト強度 / — | 2026-12-04（econ:page-credit-risk） |
| normal-form game / mixed strategy / best response / Nash equilibrium / strictly dominated strategy / prisoner's dilemma / indifference principle | 戦略形ゲーム / 混合戦略 / 最適反応 / ナッシュ均衡 / 強く支配される戦略 / 囚人のジレンマ / 無差別の原理 | 標準形ゲーム / — / 最適応答 / — / 強支配戦略 / — / 無差別条件 | 2026-12-05（econ:page-nash-equilibrium） |
| zero-sum game / minimax theorem / value of a game / saddle point | ゼロ和ゲーム / ミニマックス定理 / ゲームの値 / 鞍点 | 零和ゲーム / ミニマックス原理 / — / — | 2026-12-05（econ:page-minimax） |
| extensive-form game / perfect information / subgame perfect equilibrium / backward induction / non-credible threat | 展開形ゲーム / 完全情報 / 部分ゲーム完全均衡 / 後ろ向き帰納法 / 信用できない脅し | 展開型ゲーム / — / サブゲーム完全均衡 / 逆向き帰納法 / 信憑性のない脅し | 2026-12-05（econ:page-extensive-games） |
| repeated game / one-shot deviation principle / grim trigger / folk theorem | 繰り返しゲーム / 一回逸脱の原理 / トリガー戦略 / フォーク定理 | — / ワンショット・デビエーション原理 / グリム・トリガー / — | 2026-12-05（econ:page-repeated-games） |
| Bayesian game / Bayesian Nash equilibrium / second-price auction / first-price auction / revenue equivalence | ベイズ・ゲーム / ベイズ・ナッシュ均衡 / 第二価格オークション / 第一価格オークション / 収入同値 | 不完備情報ゲーム / — / ヴィックリー・オークション / — / 収入等価定理 | 2026-12-05（econ:page-auctions） |
| mechanism design / revelation principle / strategy-proof / stable matching / deferred acceptance | メカニズムデザイン / 顕示原理 / 耐戦略的 / 安定マッチング / 受け入れ保留方式 | — / 表明原理 / 戦略的操作不可能 / — / 受入保留アルゴリズム・DA | 2026-12-05（econ:page-mechanism-matching） |
| Solow model / steady state / Inada conditions / golden rule / dynamic inefficiency / conditional convergence | ソロー・モデル / 定常状態 / 稲田条件 / 黄金律 / 動学的非効率 / 条件付き収束 | ソロー–スワン・モデル / 定常均衡 / — / 資本蓄積の黄金律 / 動学的非効率性 / — | 2026-12-05（econ:page-solow-model） |
| optimal growth / Euler equation / Bellman equation / value function / modified golden rule / Brock–Mirman model | 最適成長 / オイラー方程式 / ベルマン方程式 / 価値関数 / 修正された黄金律 / ブロック–ミルマンのモデル | — / — / — / — / 修正黄金律 / — | 2026-12-05（econ:page-ramsey-model） |
| Lucas critique / rational expectations / adaptive expectations / Phillips curve / policy ineffectiveness proposition | ルーカス批判 / 合理的期待 / 適応的期待 / フィリップス曲線 / 政策無効命題 | — / 合理的期待形成 / 適応的期待形成 / — / 政策無効性命題 | 2026-12-05（econ:page-lucas-critique） |
| survival function / force of mortality / life expectancy / Gompertz law | 生存関数 / 死力 / 平均余命 / ゴンペルツの法則 | — / 死亡率の瞬間値 / 余命 / — | 2026-12-10（econ:page-life-tables） |
| whole life insurance / life annuity / equivalence principle / policy reserve / Thiele's differential equation | 終身保険 / 生命年金 / 収支相等の原則 / 責任準備金 / ティーレの微分方程式 | — / 終身年金 / — / — / — | 2026-12-10（econ:page-premiums-reserves） |
| Cramér–Lundberg model / ruin probability / net profit condition / safety loading / adjustment coefficient / Lundberg inequality | クラメール–ルンドベリ・モデル / 破産確率 / 純益条件 / 安全付加率 / 調整係数 / ルンドベリの不等式 | — / — / — / — / — / — | 2026-12-10（econ:page-ruin-theory） |
| pay-as-you-go / funded scheme / Aaron condition / dependency ratio / replacement rate / implicit pension debt | 賦課方式 / 積立方式 / アーロンの条件 / 扶養比率 / 置き換え率 / 暗黙の年金債務 | — / — / — / 老年人口指数（定義は異なる） / 所得代替率（定義は異なる） / — | 2026-12-10（econ:page-pension-schemes） |
| reinsurance / quota share / stop-loss / retention / stop-loss transform / convex order | 再保険 / 比例再保険 / ストップロス再保険 / 保有額 / ストップロス変換 / 凸順序 | — / クォータ・シェア / — / — / — / — | 2026-12-10（econ:page-reinsurance） |
| diversification / systematic risk / idiosyncratic risk / single-factor model | 分散投資 / 体系的な危険 / 個別の危険 / 一因子モデル | — / システマティック・リスク / 非システマティック・リスク（固有リスク） / シングル・ファクター・モデル | 2026-12-11（econ:page-diversification） |
| dollar-cost averaging / lump-sum investment / harmonic mean | ドルコスト平均法 / 一括投資 / 調和平均 | 定額購入法 / — / — | 2026-12-11（econ:page-dollar-cost-averaging） |
| rebalancing / buy and hold / diversification return / constant-mix strategy | リバランス / 買い持ち / 分散の利得 / 一定比率の戦略 | リバランシング / バイ・アンド・ホールド / — / — | 2026-12-11（econ:page-rebalancing） |
| proportional fee / front-end load / tax deferral / tax exemption | 信託報酬型の手数料 / 購入時手数料 / 課税の繰り延べ / 非課税 | 運用管理費用 / 販売手数料 / — / — | 2026-12-11（econ:page-costs-taxes） |
| entropy / conditional entropy / mutual information / data-processing inequality / Fano's inequality | エントロピー / 条件付きエントロピー / 相互情報量 / データ処理不等式 / ファノの不等式 | — / — / — / — / — | 2026-12-11（info:page-entropy） |
| prefix code / uniquely decodable / Kraft–McMillan inequality / Huffman code | 語頭符号 / 一意復号可能 / クラフト–マクミランの不等式 / ハフマン符号 | 瞬時符号・接頭符号 / — / — / — | 2026-12-11（info:page-source-coding） |
| asymptotic equipartition property / typical set / fixed-length code / rate | 漸近等分割性 / 典型集合 / 固定長符号 / 符号化率 | AEP / — / — / レート | 2026-12-11（info:page-typical-sequences） |
| discrete memoryless channel / channel capacity / binary symmetric channel / binary erasure channel | 離散無記憶通信路 / 通信路容量 / 二元対称通信路 / 二元消失通信路 | — / — / — / — | 2026-12-11（info:page-channel-capacity） |
| joint typicality / random coding / expurgation / weak converse | 結合典型性 / ランダム符号化 / 符号語の間引き / 弱い逆 | — / — / — / — | 2026-12-11（info:page-channel-coding-theorem） |
| differential entropy / Gaussian channel / power constraint / signal-to-noise ratio | 微分エントロピー / ガウス通信路 / 電力制約 / 信号対雑音比 | — / AWGN 通信路 / — / SN 比 | 2026-12-11（info:page-differential-entropy） |
| Hamming distance / minimum distance / nearest neighbor decoding / perfect code / MDS code | ハミング距離 / 最小距離 / 最近傍復号 / 完全符号 / MDS 符号 | — / — / 最小距離復号 / — / 最大距離分離符号 | 2026-12-12（code:page-block-codes） |
| Hamming bound / Singleton bound / Gilbert–Varshamov bound | ハミング限界 / シングルトン限界 / ギルバート–バルシャモフ限界 | 球充填限界 / — / — | 2026-12-12（code:page-block-codes） |
| linear code / generator matrix / parity-check matrix / dual code / syndrome / coset leader | 線形符号 / 生成行列 / 検査行列 / 双対符号 / シンドローム / 剰余類の代表 | — / — / パリティ検査行列 / — / — / コセット・リーダー | 2026-12-12（code:page-linear-codes） |
| Hamming code / simplex code / weight enumerator / MacWilliams identity | ハミング符号 / シンプレックス符号 / 重み多項式 / マクウィリアムズの恒等式 | — / — / 重み列挙多項式 / — | 2026-12-12（code:page-linear-codes） |
| cyclic code / generator polynomial / check polynomial / cyclotomic coset / defining set | 巡回符号 / 生成多項式 / 検査多項式 / 円分剰余類 / 定義集合 | — / — / パリティ検査多項式 / 円分類 / — | 2026-12-13（code:page-cyclic-codes） |
| BCH bound / BCH code / designed distance / Reed–Solomon code / Berlekamp–Welch decoding | BCH 限界 / BCH 符号 / 設計距離 / リード–ソロモン符号 / バーレカンプ–ウェルチの復号 | — / — / — / RS 符号 / — | 2026-12-13（code:page-bch-reed-solomon） |
| Plotkin bound / Reed–Muller code / extended Golay code / binary Golay code | プロトキン限界 / リード–ムラー符号 / 拡大ゴレイ符号 / 二元ゴレイ符号 | — / RM 符号 / — / — | 2026-12-13（code:page-reed-muller-golay） |
| floating-point number / unit roundoff / standard model / catastrophic cancellation | 浮動小数点数 / 単位丸め誤差 / 標準モデル / 桁落ち | — / マシンイプシロン（定義が 2 倍異なる流儀あり） / — / — | 2026-12-13（num:page-conditioning） |
| induced norm / condition number / backward error / forward error / residual | 誘導ノルム / 条件数 / 後退誤差 / 前進誤差 / 残差 | 作用素ノルム / — / — / — / — | 2026-12-13（num:page-conditioning） |
| pivot / partial pivoting / growth factor / backward stable / Cholesky factorization | ピボット / 部分ピボット選択 / 増大率 / 後退安定 / コレスキー分解 | 枢軸 / 部分ピボッティング / 増大因子 / — / — | 2026-12-13（num:page-gaussian-elimination） |
| least squares / normal equations / Householder reflection / pseudoinverse / minimum-norm solution | 最小二乗問題 / 正規方程式 / ハウスホルダー変換 / 擬似逆行列 / 最小ノルム解 | — / — / ハウスホルダー鏡映 / 一般逆行列（広い意味） / — | 2026-12-13（num:page-least-squares） |
| spectral radius / Jacobi method / Gauss–Seidel method / successive over-relaxation / conjugate gradient method / Krylov subspace | スペクトル半径 / ヤコビ法 / ガウス–ザイデル法 / SOR 法 / 共役勾配法 / クリロフ部分空間 | — / — / — / 逐次過緩和法 / CG 法 / — | 2026-12-13（num:page-iterative-methods） |
| power method / inverse iteration / Rayleigh quotient / Bauer–Fike theorem / QR algorithm | 冪乗法 / 逆反復 / レイリー商 / バウアー–ファイクの定理 / QR 法 | べき乗法 / 逆反復法 / — / — / QR アルゴリズム | 2026-12-13（num:page-eigenvalues） |
| order of convergence / bisection method / fixed-point iteration / secant method / divided difference / multiple root | 収束の次数 / 二分法 / 不動点反復 / 割線法 / 差分商 / 重根 | — / 区間二分法 / 反復法 / はさみうち法とは別 / 差分商（均差） / 多重根 | 2026-12-13（num:page-scalar-equations） |
| Kantorovich theorem / majorizing sequence / quasi-Newton method / secant equation / Broyden's method / Sherman–Morrison formula | カントロヴィッチの定理 / 優数列 / 準ニュートン法 / 割線方程式 / ブロイデン法 / シャーマン–モリソンの公式 | ニュートン–カントロヴィッチの定理 / 優関数列 / — / セカント条件 / — / — | 2026-12-13（num:page-newton-systems） |
| interpolating polynomial / Hermite interpolation / Lebesgue constant / Runge phenomenon / Chebyshev polynomial / Chebyshev nodes | 補間多項式 / エルミート補間 / ルベーグ定数 / ルンゲの現象 / チェビシェフ多項式 / チェビシェフ点 | 補間式 / — / — / ルンゲ現象 / — / チェビシェフ節点 | 2026-12-13（num:page-interpolation） |
| best uniform approximation / equioscillation theorem / weight function / orthogonal polynomials / three-term recurrence / Legendre polynomials | 最良一様近似 / チェビシェフの交代定理 / 重み関数 / 直交多項式 / 3 項漸化式 / ルジャンドル多項式 | 最良近似 / 交代定理 / 重み / — / 三項漸化式 / — | 2026-12-13（num:page-best-approximation） |
| piecewise linear interpolation / cubic spline / natural spline / clamped end condition / minimum curvature property | 区分 1 次補間 / 3 次スプライン / 自然スプライン / 固定端の条件 / 最小曲率性 | 折れ線補間 / 3 次スプライン関数 / — / 完全スプライン / 最小ノルム性 | 2026-12-13（num:page-splines） |
| quadrature rule / degree of exactness / Newton–Cotes rules / trapezoidal rule / Simpson's rule / Peano kernel / Gaussian quadrature | 求積公式 / 正確さの次数 / ニュートン–コーツ則 / 台形則 / シンプソン則 / ペアノ核 / ガウス求積 | 数値積分公式 / 代数的精度 / ニュートン–コーツ公式 / 台形公式 / シンプソン公式 / — / ガウス型積分公式 | 2026-12-13（num:page-quadrature） |
| Bernoulli polynomials / Euler–Maclaurin formula / Richardson extrapolation / Romberg integration | ベルヌーイ多項式 / オイラー–マクローリンの公式 / リチャードソン補外 / ロンバーグ法 | — / オイラー–マクローリン展開 / リチャードソンの補外法 / ロンバーグ積分 | 2026-12-13（num:page-euler-maclaurin） |
| discrete Fourier transform / trigonometric interpolation / aliasing / fast Fourier transform / cyclic convolution | 離散フーリエ変換 / 三角多項式補間 / エイリアシング / 高速フーリエ変換 / 巡回畳み込み | — / 三角補間 / 折り返し / — / 循環畳み込み | 2026-12-13（num:page-fft） |
| one-step method / local truncation error / consistency / stability / explicit Euler method / Heun's method | 一段法 / 局所打ち切り誤差 / 整合性 / 安定性 / オイラー法 / ホイン法 | 1 段法 / 局所離散化誤差 / 適合性 / — / 前進オイラー法 / 改良オイラー法 | 2026-12-13（num:page-one-step） |
| explicit Runge–Kutta method / Butcher tableau / order conditions / stability function / classical Runge–Kutta method | 陽的ルンゲ–クッタ法 / ブッチャー表 / 次数条件 / 安定性関数 / 古典的ルンゲ–クッタ法 | — / ブッチャー配列 / 位数条件 / — / 4 次のルンゲ–クッタ法 | 2026-12-13（num:page-runge-kutta） |
| linear multistep method / root condition / zero-stability / Dahlquist equivalence theorem / Adams–Bashforth method / BDF | 線形多段法 / 根条件 / 零安定性 / ダールキストの同値定理 / アダムス–バッシュフォース法 / 後退差分公式 | 線形多段階法 / — / ゼロ安定性 / — / アダムス・バッシュフォース公式 / BDF 法 | 2026-12-13（num:page-multistep） |
| stiff problem / region of absolute stability / A-stability / L-stability / implicit Euler method / one-sided Lipschitz condition | 硬い問題 / 絶対安定領域 / A 安定 / L 安定 / 陰的オイラー法 / 片側リプシッツ条件 | スティッフな問題 / 絶対安定性領域 / — / — / 後退オイラー法 / — | 2026-12-13（num:page-stiff） |
| linear program / standard form / feasible solution / basic feasible solution / extreme point / fundamental theorem of linear programming | 線形計画問題 / 標準形 / 許容解 / 基底許容解 / 端点 / 線形計画の基本定理 | 線形計画法 / — / 実行可能解 / 実行可能基底解 / 極点 / — | 2026-12-13（opt:page-lp-geometry） |
| simplex method / reduced cost / pivot / ratio test / Bland's rule / cycling / two-phase method / artificial variable | 単体法 / 被約費用 / ピボット / 比率判定 / ブランドの規則 / 巡回 / 2 段階法 / 人工変数 | シンプレックス法 / 相対費用係数 / 掃き出し / 最小比テスト / 最小添字規則 / — / 二段階法 / — | 2026-12-13（opt:page-simplex） |
| dual linear program / weak duality / strong duality / Farkas lemma / complementary slackness / shadow price / sensitivity analysis | 双対問題 / 弱双対性 / 強双対性 / ファルカスの補題 / 相補性条件 / 影の価格 / 感度分析 | 双対線形計画問題 / 弱双対定理 / 強双対定理 / ファルカスの定理 / 相補スラック条件 / シャドウプライス / — | 2026-12-16（opt:page-lp-duality） |
| convex function / strongly convex function / epigraph / subgradient / subdifferential | 凸関数 / 強凸関数 / エピグラフ / 劣勾配 / 劣微分 | — / 強い凸関数 / 上方グラフ（エピグラフ） / 劣勾配 / 劣微分 | 2026-12-16（opt:page-convex-functions） |
| Karush–Kuhn–Tucker conditions / tangent cone / linearized cone / LICQ / Slater's condition / Lagrangian / second-order sufficient condition | KKT 条件 / 接錐 / 線形化錐 / 一次独立制約想定 / スレーター条件 / ラグランジアン / 2 次の十分条件 | カルーシュ・キューン・タッカー条件 / 接錐 / 線形化錐 / 1 次独立制約想定 / スレイター条件 / ラグランジュ関数 / 2 次の十分条件 | 2026-12-16（opt:page-kkt） |
| Lagrangian dual problem / dual function / duality gap / Slater's condition / saddle point theorem | ラグランジュ双対問題 / 双対関数 / 双対ギャップ / スレーター条件 / 鞍点定理 | ラグランジュ双対 / — / 双対間隙 / スレイター条件 / 鞍点定理 | 2026-12-16（opt:page-lagrange-duality） |
| exercises in convex optimization / water-filling / maximum entropy distribution | 演習：凸最適化 / 注水 / 最大エントロピー分布 | — / — / — | 2026-12-16（opt:page-exercises-convex-optimization） |
| gradient descent / L-smooth / descent lemma / Polyak–Łojasiewicz inequality / Armijo backtracking / condition number | 勾配法 / L 平滑 / 降下補題 / ポリャク–ウォヤシェヴィチの不等式 / アルミホのバックトラッキング / 条件数 | 最急降下法 / — / — / PL 不等式 / — / — | 2026-12-16（opt:page-gradient-descent） |
| Newton's method / damped Newton method / quadratic convergence / quasi-Newton method / secant equation / BFGS update / curvature condition | ニュートン法 / 減衰ニュートン法 / 2 次収束 / 準ニュートン法 / セカント条件 / BFGS 公式 / 曲率条件 | — / — / — / — / 割線条件 / — / — | 2026-12-16（opt:page-newton-quasi-newton） |
| projection onto a convex set / nonexpansive map / projected gradient method / subgradient method / quadratic penalty method / augmented Lagrangian method | 凸集合への射影 / 非拡大写像 / 射影勾配法 / 劣勾配法 / 2 次罰金法 / 拡張ラグランジュ法 | 最近点写像 / — / — / — / 罰関数法 / 乗数法 | 2026-12-16（opt:page-projection-subgradient） |
| exercises in optimization algorithms | 演習：最適化の算法 | — | 2026-12-16（opt:page-exercises-optimization-algorithms） |
































































































| electromagnetic field 2-form / current 3-form / Lorentz boost / Lorentz invariance / field invariants | 電磁場の 2 形式 / 電流の 3 形式 / ローレンツブースト / ローレンツ不変性 / 場の不変量 | 電磁場テンソル / 4 元電流 / — / — / — | 2026-12-17（phys:page-covariant-form） |
| electromagnetic wave / plane wave / transverse wave / polarization / circular polarization / standing wave / radiation pressure | 電磁波 / 平面波 / 横波 / 偏光 / 円偏光 / 定在波 / 放射圧 | — / — / — / 偏波 / — / 定常波 / 光圧 | 2026-12-17（phys:page-em-waves） |
| scalar potential / gauge transformation / Lorenz gauge / d'Alembertian / retarded potential / Aharonov–Bohm effect | スカラーポテンシャル / ゲージ変換 / ローレンツゲージ / ダランベール作用素 / 遅延ポテンシャル / アハロノフ–ボーム効果 | — / — / ローレンスゲージ / ダランベルシアン / — / AB 効果 | 2026-12-17（phys:page-potentials-gauge） |
| vector potential / Coulomb gauge / Biot–Savart law / Ampère's circuital law / magnetic dipole moment / magnetic monopole | ベクトルポテンシャル / クーロンゲージ / ビオ–サバールの法則 / アンペールの法則 / 磁気双極子モーメント / 磁気単極子 | — / — / — / — / 磁気モーメント / モノポール | 2026-12-17（phys:page-magnetostatics） |
| electrostatic potential / Coulomb's law / shell theorem / multipole expansion / electric dipole moment | 静電ポテンシャル / クーロンの法則 / 殻定理 / 多重極展開 / 電気双極子モーメント | 電位 / — / — / — / — | 2026-12-17（phys:page-electrostatics） |
| Maxwell's equations / displacement current / continuity equation / Lorentz force / Poynting vector / Faraday's law of induction | マクスウェル方程式 / 変位電流 / 連続の方程式 / ローレンツ力 / ポインティングベクトル / ファラデーの電磁誘導の法則 | — / — / — / — / — / — | 2026-12-17（phys:page-maxwell-axioms） |
| Lagrange–Jacobi identity / vis-viva equation / effective potential / Laplace–Runge–Lenz vector / Rayleigh quotient / canonical angular momentum | ラグランジュ–ヤコビの恒等式 / 活力の式 / 有効ポテンシャル / ラプラス–ルンゲ–レンツベクトル / レイリー商 / 正準角運動量 | — / — / — / ルンゲ–レンツベクトル / — / — | 2026-12-17（phys:page-exercises-classical-mechanics） |
| equilibrium / Lagrange–Dirichlet theorem / normal mode / mass matrix / stiffness matrix | 平衡点 / ラグランジュ–ディリクレの定理 / 基準振動 / 質量行列 / 剛性行列 | — / — / 規準振動 / — / — | 2026-12-17（phys:page-small-oscillations） |
| Legendre transformation / Hamiltonian / phase space / Hamilton's equations / Poisson bracket / Liouville's theorem / Hamiltonian vector field | ルジャンドル変換 / ハミルトニアン / 相空間 / ハミルトン方程式 / ポアソン括弧 / リウヴィルの定理 / ハミルトンベクトル場 | — / — / 位相空間（避ける） / 正準方程式 / — / — / — | 2026-12-16（phys:page-hamiltonian） |
| Noether's theorem / infinitesimal generator / cyclic coordinate / conjugate momentum / energy function | ネーターの定理 / 生成ベクトル場 / 循環座標 / 共役運動量 / エネルギー関数 | — / 無限小変換 / — / 一般化運動量 / — | 2026-12-16（phys:page-noether） |
| Lagrangian / action / Euler–Lagrange equation / fundamental lemma of the calculus of variations / generalized coordinates / d'Alembert's principle | ラグランジアン / 作用 / オイラー–ラグランジュ方程式 / 変分法の基本補題 / 一般化座標 / ダランベールの原理 | — / — / — / — / — / — | 2026-12-16（phys:page-lagrangian） |
| two-body problem / reduced mass / central force / areal velocity / Binet equation / eccentricity / Kepler's laws | 2 体問題 / 換算質量 / 中心力 / 面積速度 / ビネの式 / 離心率 / ケプラーの法則 | — / — / — / — / — / — / — | 2026-12-16（phys:page-central-force） |
| Newtonian system / equations of motion / Galilean transformation / Galilean invariance / conservation of momentum / angular momentum / conservative force | ニュートン系 / 運動方程式 / ガリレイ変換 / ガリレイ不変性 / 運動量保存則 / 角運動量 / 保存力 | — / — / — / — / — / — / — | 2026-12-16（phys:page-newton-axioms） |
