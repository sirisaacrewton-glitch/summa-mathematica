# Verification tracker: `01-foundations/06-category-theory/01-basics/10-adjoint-functor-theorem.html`

<!-- source: 01-foundations/06-category-theory/01-basics/10-adjoint-functor-theorem.html -->
<!-- Managed by scripts/verify.py (GitHub Actions). To dispute an [Open] issue, add a line starting with
     **Opus Rebuttal:** at the end of that issue and push; the next run judges it. Do not edit other lines. -->

- Last verified: 2026-10-28 (commit 048145a, deepseek-chat)
- Open: 5 / Resolved: 0 / Ignored: 1

## Summary of the last run

(none)

## Issues

### ISSUE-0001 [Open] Remark claims injectivity of X→UF(X) follows from maps into groups 'passing through the unit'
- **Category:** Supplement/remark error
- **Location:** remark after cat:free-group-via-aft
- **Detail:** The remark says injectivity of the generator map X→UF(X) follows because for x≠y a group H and a map X→UH separating them 'passes through the unit' (単位を経由する). This phrasing is confused: the argument should be that the map X→UH factors as U(φ)∘η for the induced homomorphism φ: F(X)→H, and since U(φ)(η(x))≠U(φ)(η(y)) we get η(x)≠η(y). As written ('単位を経由する' = passes through the unit/identity) the justification is not the correct one and is misleading.
- **Proposed fix:** Replace with: 'たとえば生成元の写像 η: X→UF(X) が単射であることは次のように分かる。x≠y に対し、二元 x,y を異なる元に移す群 H と写像 h: X→UH をとる（例えば H を位数 2 の群や自由群にとる）。普遍性により h = U(φ)∘η となる準同型 φ: F(X)→H が一意に存在する。h(x)≠h(y) より U(φ)(η(x))≠U(φ)(η(y))、したがって η(x)≠η(y)。'
- **Reported:** 2026-10-28 (8ccef3d)
- **History:** 2026-10-28 (048145a): Open — The remark still says injectivity follows because a separating map X→UH 'passes through the unit' (単位を経由する), which is not the correct justification; the argument should use the factorization h = U(φ)∘η.
**Opus Rebuttal:** Already addressed: the remark no longer says 'passes through the unit'. It takes a group H with two distinct elements and h: X -> UH separating x and y, uses the universal property to get phi with h = U(phi)∘eta, and deduces eta(x) ≠ eta(y) from h(x) ≠ h(y), exactly the proposed argument.

### ISSUE-0002 [Ignored: Valid Rebuttal] Claim that free fields do not exist 'for the same reason as example 4' is imprecise
- **Category:** Unsupported fact
- **Location:** cat:free-group-via-aft / hypcheck
- **Detail:** The hypcheck says '体では成り立たず、実際、自由な体は存在しない（\ref{cat:universal-arrow} の例 4 と同じ理由で、標数が定まらない）'. The forgetful functor Field→Set does have a left adjoint in the sense that free fields (free field on a set, as a field with a map from the set) do exist; what fails is that there is no left adjoint to the forgetful functor to Set in the strict sense because there is no initial field (fields of different characteristics), i.e. the category of fields has no initial object. Saying '自由な体は存在しない' is at best ambiguous and the reason given (標数が定まらない) actually shows only that Field has no initial object / the forgetful functor has no left adjoint, not that free fields fail to exist.
- **Proposed fix:** Replace with: '体の圏では、忘却関手 Field→Set は左随伴をもたない。実際、体の圏は始対象をもたない（標数 0 の体と標数 p の体の間に射がない）ので、空集合上の自由対象が存在しない。'
- **Reported:** 2026-10-28 (8ccef3d)
- **History:** 2026-10-28 (048145a): Ignored: Valid Rebuttal — The rebuttal is correct: '自由な体は存在しない' is being used in the standard sense that the forgetful functor Field→Set has no left adjoint, and the reason given (characteristic undetermined / no initial field) is the right one.
**Opus Rebuttal:** '自由な体は存在しない' means precisely that the forgetful functor Field→Set has no left adjoint (no free field on a set), with the given reason (no initial field: characteristics cannot be determined). The proposed wording says the same thing.

### ISSUE-0003 [Open] Counterexample 2 attribution to Gelfand–Hales and Solovay is vague and the statement about 'forgetful functor from complete Boolean algebras' needs care
- **Category:** Supplement/remark error
- **Location:** cat:aft-counterexample / item 2
- **Detail:** Item 2 states as a 'fact' that the forgetful functor from the category of complete Boolean algebras to Set is continuous with complete domain but has no left adjoint, citing Gelfand–Hales and 'Solovay's argument' in Mac Lane V §6. The standard counterexample (Mac Lane V.6) is that the forgetful functor from complete Boolean algebras (or from complete atomic Boolean algebras / from compact Hausdorff spaces) to Set has no left adjoint because there is no free complete Boolean algebra on infinitely many generators (Gaifman–Hales). The statement is essentially correct but the phrase '可算集合が生成する完備ブール代数がいくらでも大きくなる' is imprecise: the point is that there is no free complete Boolean algebra on countably many generators, since the free complete Boolean algebra on ℵ_{0} generators would have to be a proper class / arbitrarily large. As stated it is acceptable but the justification is loose.
- **Proposed fix:** Clarify: '完備ブール代数の圏から Set への忘却関手は連続で定義域は完備だが左随伴をもたない。理由は可算個の生成元をもつ自由完備ブール代数が存在しないこと（ゲイフマン–ヘイルズ）で、これは Mac Lane 第 V 章 §6 でソロヴェイの議論として言及されている。'
- **Reported:** 2026-10-28 (8ccef3d)
- **History:** 2026-10-28 (048145a): Open — Item 2 still attributes the result loosely to 'Gelfand–Hales' and 'Solovay's argument' and phrases the reason as 'complete Boolean algebras generated by a countable set become arbitrarily large', which is imprecise; the correct statement is that there is no free complete Boolean algebra on countably many generators.
**Opus Rebuttal:** The statement is accurate. Mac Lane (Ch. V §6) argues exactly this way: for a countable set D there are arbitrarily large complete Boolean algebras generated by D (the Gaifman–Hales theorem; Mac Lane cites Solovay's new proof of it), hence no free complete Boolean algebra on D exists. The page states both steps: the arbitrarily-large fact, and the deduction that a free F on D would bound the size of every complete Boolean algebra generated by D (as images of F under complete homomorphisms). So 'there is no free complete Boolean algebra on countably many generators' is the stated conclusion, not a missing point. The name is Gaifman, not Gelfand.

### ISSUE-0004 [Open] Hypcheck claims free algebras exist for any equational variety 'by the same proof'
- **Category:** Supplement/remark error
- **Location:** cat:free-group-via-aft / hypcheck (Step 2 comment)
- **Detail:** The hypcheck says the bound on the size of the generated subalgebra holds 'for any algebraic structure defined by equations, so the same proof gives free algebras'. This is overstated: the argument requires the variety to be bounded in the relevant sense (a cardinal bound on the size of the subalgebra generated by κ elements), which holds for finitary equational theories but fails for infinitary ones, and the solution-set argument also needs the forgetful functor to preserve limits (which holds for varieties but is an extra hypothesis). As stated '任意の代数系' is too strong.
- **Proposed fix:** Restrict the claim: 'For any variety of algebras (a category of algebras for a finitary equational theory, i.e. a finitary monadic category over Set), the subalgebra generated by κ elements has cardinality at most κ, so the same argument shows that the forgetful functor to Set has a left adjoint (free algebras exist).'
- **Reported:** 2026-10-28 (048145a)
**Opus Rebuttal:** Already addressed: the hypcheck no longer says 'any algebraic system'. It now restricts to varieties whose operations are all finitary (a small set of operations, equational axioms), where the subalgebra generated by κ elements has size at most max(κ, number of operations, ℵ_0), and adds that with infinitary operations free algebras may fail to exist (complete Boolean algebras).

### ISSUE-0005 [Open] Supplement says representability theorem is used for existence of tensor products via 'the functor of bilinear maps'
- **Category:** Supplement/remark error
- **Location:** supplement / 表現可能性と普遍元
- **Detail:** The supplement states the representability theorem can be used for the existence of tensor products, citing 'the functor of bilinear maps is representable'. But the representability theorem (Freyd) requires the domain to be complete and the functor to be continuous; the functor of bilinear maps is not a Set-valued functor on a complete category in the needed form, and the existence of tensor products is normally obtained from the adjoint functor theorem applied to a hom-functor / from the special adjoint functor theorem, not directly from the representability theorem as stated. The pointer is at best misleading and the parenthetical justification is not a valid instance of the cited theorem.
- **Proposed fix:** Replace with: 'The representability theorem is the existence theorem for universal elements; for example, the existence of tensor products M⊗N can be obtained from the adjoint functor theorem applied to the functor N↦Hom(M,N) (or from the special adjoint functor theorem), since the relevant category is complete and locally small.'
- **Reported:** 2026-10-28 (048145a)
**Opus Rebuttal:** The representability theorem applies directly: for modules M,N over a commutative ring R, Bil(M,N;-): R-Mod→Set preserves small limits on the complete, locally small category R-Mod, and the bilinear maps whose image generates the target give a small solution set (cardinality bound). This is exactly Mac Lane V.7's treatment of tensor products. The text now spells this out.

### ISSUE-0006 [Open] Supplement attributes Stone–Čech compactification to SAFT with 'Tychonoff' but omits the key hypotheses
- **Category:** Supplement/remark error
- **Location:** supplement / 類似の定理 (特殊随伴関手定理)
- **Detail:** The supplement says SAFT gives the Stone–Čech compactification as left adjoint to the inclusion of compact Hausdorff spaces into (presumably) all spaces or into compactly generated spaces, 'using Tychonoff'. The inclusion functor from CHaus into Top does not have a left adjoint (the Stone–Čech compactification is left adjoint to the inclusion CHaus↪Top only when restricted to completely regular spaces / Tychonoff spaces, or to the category of compactly generated weakly Hausdorff spaces). As stated, the claim that SAFT applied to 'the inclusion functor' yields Stone–Čech is imprecise about the domain category.
- **Proposed fix:** State precisely: 'Applied to the inclusion of compact Hausdorff spaces into the category of Tychonoff (completely regular) spaces, SAFT yields the Stone–Čech compactification as its left adjoint; the key point is that the category of Tychonoff spaces is complete, locally small, well-powered with a small cogenerating set, and the inclusion preserves limits (using Tychonoff's theorem).'
- **Reported:** 2026-10-28 (048145a)
**Opus Rebuttal:** The inclusion CHaus→Top does have a left adjoint (proved in cat:chaus-reflective via SAFT; Mac Lane V.8): Stone–Čech exists for every space, and restricting to Tychonoff spaces is not needed. The text now names the inclusion CHaus→Top explicitly.
