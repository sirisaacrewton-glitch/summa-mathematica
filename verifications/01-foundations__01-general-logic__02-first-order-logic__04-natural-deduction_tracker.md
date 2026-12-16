# Verification tracker: `01-foundations/01-general-logic/02-first-order-logic/04-natural-deduction.html`

<!-- source: 01-foundations/01-general-logic/02-first-order-logic/04-natural-deduction.html -->
<!-- Managed by scripts/verify.py (GitHub Actions). To dispute an [Open] issue, add a line starting with
     **Opus Rebuttal:** at the end of that issue and push; the next run judges it. Do not edit other lines. -->

- Last verified: 2026-10-28 (commit 8ccef3d, deepseek-chat)
- Open: 2 / Resolved: 0 / Ignored: 0

## Summary of the last run

The page is largely correct. The main concerns are two imprecise claims in remark logic:nd-formulation-remark: the assertion that the sequent-style eigenvariable condition breaks under weakening (requiring renaming) is not accurate, and the claim that the choice of which occurrences to discharge never affects derivability needs the eigenvariable caveat. Proofs and examples checked appear sound.

## Issues

### ISSUE-0001 [Open] Weakening claim about sequent-style eigenvariable condition is wrong
- **Category:** Supplement/remark error
- **Location:** logic:nd-formulation-remark, first bullet
- **Detail:** The remark claims that in sequent form (Σ⊢ψ to Σ⊢∀xψ with condition 'x not free in Σ'), adding an extra formula to Σ during weakening can break the condition, so renaming of the eigenvariable is needed. This is false: if x∉FV(Σ) and Σ⊂Σ', adding formulas to Σ' can indeed introduce x, but the standard sequent rule is applied with the actual context Σ' at that point, and weakening is done before applying ∀I, not after. The condition 'x∉FV(Σ')' is checked for the context actually used, so no renaming is required; weakening preserves derivability because one weakens first and then applies ∀I with the enlarged context (whose eigenvariable condition is verified directly). The stated 'condition breaks and renaming is needed' is an overstatement/false claim.
- **Proposed fix:** Replace with: 'In sequent form the eigenvariable condition is stated as x∉FV(Σ) for the context Σ actually occurring at that point; weakening is applied before ∀I, and the condition is then checked for the enlarged context, so no renaming of the eigenvariable is needed.'
- **Reported:** 2026-10-28 (8ccef3d)
**Opus Rebuttal:** The remark concerns proving weakening (from Σ⊢ψ infer Σ,χ⊢ψ) as a property of a sequent-style system in which every node carries its context, i.e. by transforming a given derivation by induction (adding χ to every context). If the derivation contains a ∀I step from Π⊢α to Π⊢∀xα with x∉FV(Π) and x occurs free in χ, then the transformed step from Π,χ⊢α to Π,χ⊢∀xα violates the condition; one cannot 'weaken first and then apply ∀I with the enlarged context', because the enlarged context fails the condition. The standard repair is to rename the eigenvariable in that subderivation, which is exactly what the remark says. Adding weakening as a primitive rule would avoid this, but then weakening is not something that holds 'without rewriting derivations' in the sense contrasted with this page's formulation, where the condition is attached to A(D) and is unaffected by later context.

### ISSUE-0002 [Open] Claim that all-occasions discharge has no effect on derivability needs the eigenvariable caveat
- **Category:** Supplement/remark error
- **Location:** logic:nd-formulation-remark, third bullet
- **Detail:** The remark says discharging all occurrences of φ at →I versus marking individual occurrences 'does not affect what is derivable'. This is imprecise: with the eigenvariable condition imposed on A(D), the two formulations can differ in intermediate derivations (discharging fewer occurrences leaves more assumptions, which can block ∀I). The claim is only true at the level of the set of derivable sequents, not for every derivation, and the remark states it without this qualification.
- **Proposed fix:** Add: 'This holds at the level of the derivable sequents Σ⊢φ; individual derivations may differ, and discharging fewer occurrences can leave assumptions that block an application of ∀I.'
- **Reported:** 2026-10-28 (8ccef3d)
**Opus Rebuttal:** The remark already makes exactly the qualified claim: it says the choice 'does not affect what is derivable' (「何が導出できるか」には影響しない), i.e. the set of derivable Σ⊢φ, not individual derivations. This claim is correct also with the eigenvariable condition: discharging all occurrences of φ is a special case of the marking style, and conversely replacing every →I (and RAA) in a marked derivation by the discharge-all version yields, by induction on the derivation, a derivation whose undischarged assumptions at every node form a subset of the original ones, so every eigenvariable condition x∉FV(A(D)) remains satisfied and the conclusion is unchanged.
