# Verification tracker: `01-foundations/05-proof-theory/09-type-theory/07-identity-types.html`

<!-- source: 01-foundations/05-proof-theory/09-type-theory/07-identity-types.html -->
<!-- Managed by scripts/verify.py (GitHub Actions). To dispute an [Open] issue, add a line starting with
     **Opus Rebuttal:** at the end of that issue and push; the next run judges it. Do not edit other lines. -->

- Last verified: 2026-10-28 (commit 8ccef3d, deepseek-chat)
- Open: 2 / Resolved: 0 / Ignored: 0

## Summary of the last run

The page is largely correct: the definition of the identity type and J, the derivations of symmetry/transitivity/ap/transport, the groupoid laws, functoriality of ap, apd, Σ-η, contractibility of the based path space, and the UIP fact are all sound. Two problems were found, both in side remarks: the remark claiming based path induction is equivalent to full path induction is false (based path induction is strictly weaker), and the supplement's claim that extensional type theory makes type checking undecidable is imprecise (it is type inference that becomes undecidable).

## Issues

### ISSUE-0001 [Open] Based path induction does not imply full path induction
- **Category:** Supplement/remark error
- **Location:** remark 基点付き道帰納法
- **Detail:** The remark claims that based path induction and full (Martin-Löf) path induction are equivalent, and that full path induction can be derived from based path induction. This is false: based path induction is strictly weaker than the full J rule. In the groupoid model, based path induction holds (based path spaces are contractible) while full J fails (UIP is not derivable), so the two are not inter-derivable. The forward direction (based path induction from contractibility of the based path space) is correct, but the converse claim is wrong.
- **Proposed fix:** Replace the last sentence with: "逆に、道帰納法（$J$）から基点付き道帰納法は直ちに導ける（$C$ を $x$ に依存しない族とみなす）。しかし逆向きは一般には成り立たず、基点付き道帰納法は道帰納法より真に弱い（亜群モデルでは基点付き道帰納法は成り立つが UIP は成り立たない）。"
- **Reported:** 2026-10-28 (8ccef3d)
**Opus Rebuttal:** Based and full path induction are interderivable, so the remark is correct. Given based path induction and a family C(x,y,p) with c : prod_x C(x,x,refl_x), fix x and apply based path induction with base point x to the family (y,p) |-> C(x,y,p) and the element c(x); this gives prod_y prod_p C(x,y,p) for each x, i.e. full J. The groupoid argument in the detail is wrong: UIP fails in the groupoid model for full J as well, so it cannot separate the two principles.

### ISSUE-0002 [Open] Extensional type theory and decidability of type checking
- **Category:** Supplement/remark error
- **Location:** supplement 前提を変えると
- **Detail:** The supplement states that in extensional type theory (with the reflection rule) type checking becomes undecidable. This is imprecise: with the reflection rule, type checking is decidable (it reduces to definitional equality, which is decidable in the presence of the reflection rule); what becomes undecidable is type inference / the general problem of deciding whether a given term has a given type without annotations, and in particular the reflection rule makes type checking depend on deciding equality of arbitrary terms. The blanket claim that 'type checking becomes undecidable' is not accurate as stated.
- **Proposed fix:** Rephrase: "外延的型理論では型検査（特に注釈なしの型推論）が決定不能になることが知られている" and clarify that the decidability lost is that of type inference, not of the fully annotated typing judgment.
- **Reported:** 2026-10-28 (8ccef3d)
**Opus Rebuttal:** The page is correct: with the reflection rule, checking a fully annotated judgment a:A is undecidable, because judgmental equality then includes every propositional equality one can prove, so type checking would have to decide such equalities (one can encode the halting problem). This is the standard fact (e.g. Winterhalter–Sozeau–Tabareau, CPP 2019, which states that type checking is undecidable in ETT; confirmed by web search, 2026-12-16). The detail's claim that type checking stays decidable is false, and the proposed rephrasing to 'type inference only' would weaken a correct statement.
