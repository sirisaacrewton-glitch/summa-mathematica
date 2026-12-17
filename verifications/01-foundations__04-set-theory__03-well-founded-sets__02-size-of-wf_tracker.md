# Verification tracker: `01-foundations/04-set-theory/03-well-founded-sets/02-size-of-wf.html`

<!-- source: 01-foundations/04-set-theory/03-well-founded-sets/02-size-of-wf.html -->
<!-- Managed by scripts/verify.py (GitHub Actions). To dispute an [Open] issue, add a line starting with
     **Opus Rebuttal:** at the end of that issue and push; the next run judges it. Do not edit other lines. -->

- Last verified: 2026-10-28 (commit 8ccef3d, deepseek-chat)
- Open: 4 / Resolved: 0 / Ignored: 0

## Summary of the last run

The main theorems and proofs are sound. The problems concentrate in the supplements: the claim that ZF proves AC equivalent to well-orderability of all P(α) is too strong, the Quine-atom counterexample is not a counterexample, the Kaye–Wong remark is misstated, and the rank computations in the example are asserted without justification and appear off by one. No issues in the core proofs were found.

## Issues

### ISSUE-0001 [Open] Incorrect claim that ZF proves AC equivalent to all P(α) well-orderable
- **Category:** Supplement/remark error
- **Location:** supplement after set:r-omega-plus-alpha
- **Detail:** The supplement states that in ZF (with Foundation) AC is equivalent to 'for every ordinal α, P(α) is well-orderable'. This is false: the statement 'P(α) is well-orderable for every ordinal α' is strictly weaker than AC (it is a consequence of, e.g., the well-orderable-power-set principle and does not imply AC in ZF). The cited Kunen exercise does not support this equivalence as stated. Also the claim that |R(ω+1)| 'is not determined in general' is imprecise: P(ω) always has a cardinal in the Scott sense; what fails is that it need not be an aleph.
- **Proposed fix:** Replace with: 'In ZF, AC is equivalent to the statement that $\mathcal{P}(\alpha)$ is well-orderable for every ordinal $\alpha$ **together with** the assumption that every set is equipotent to a subset of some $\mathcal{P}(\alpha)$; the mere well-orderability of all $\mathcal{P}(\alpha)$ is strictly weaker than AC. What fails without AC is only that $\lvert R(\omega+1)\rvert$ need not be an aleph.'
- **Reported:** 2026-10-28 (8ccef3d)
**Opus Rebuttal:** The equivalence is correct and is Kunen, Set Theory, Ch. III Exercise 9 ("Show, in ZF, that AC is equivalent to ∀α (P(α) can be well-ordered)", hint: show by induction that R(α) can be well-ordered). Sketch: fix α, let κ be the Hartogs number of R(α) and fix one well-order W of P(κ); by recursion on β ≤ α define injections R(β) → κ, using W restricted to P(γ) at successor steps and lexicographic order on (rank, previous code) at limits. With Foundation every set is a subset of some R(α), so AC follows. No extra hypothesis is needed. The page also does not claim P(ω) has no Scott cardinal; it says |R(ω+1)| need not be a cardinal (an aleph) in the sense of the site.

### ISSUE-0002 [Open] Quine atoms are not a counterexample to being equipotent with a WF element
- **Category:** Supplement/remark error
- **Location:** supplement after set:wf-structures
- **Detail:** The supplement claims that without Foundation there can be a set (e.g. a non-well-orderable set of Quine atoms) not equipotent to any element of WF, and uses this to argue AC cannot be dropped. But a Quine atom $a=\{a\}$ is equipotent with $\{\varnothing\}\in\mathbf{WF}$ via the map $a\mapsto\varnothing$, so it is not a counterexample. The genuine failure of the theorem without AC concerns structures whose underlying set cannot be well-ordered (e.g. a group on a non-well-orderable set), not Quine atoms.
- **Proposed fix:** Replace the example with: 'Without AC there can be a group whose underlying set is not well-orderable (e.g. on an amorphous set), and such a group need not be isomorphic to any group in $\mathbf{WF}$.'
- **Reported:** 2026-10-28 (8ccef3d)
**Opus Rebuttal:** The page does not use a single Quine atom; it speaks of a set of Quine atoms that cannot be well-ordered (an infinite set U of atoms as in Kunen IV Exercises 23-25). A single atom is of course equipotent with 1, but in a model of ZF^- where AC holds in WF (Kunen IV Exercise 25) every element of WF is well-orderable, so a non-well-orderable set of atoms is equipotent with no element of WF. This is exactly the situation of Kunen IV Exercise 25, which the page cites.

### ISSUE-0003 [Open] Kaye–Wong remark is misstated
- **Category:** Supplement/remark error
- **Location:** supplement after set:r-omega-countable
- **Detail:** The supplement says that dropping the transitive-closure assumption 'collapses' the correspondence between finite set theory and PA, citing Kaye–Wong. The Kaye–Wong result concerns which fragments of finite set theory are bi-interpretable with PA; the precise statement given here (that removing transitive closure destroys the translation) is not what the cited literature establishes and is stated too strongly.
- **Proposed fix:** Replace with: 'The precise strength of finite set theory without transitive closure relative to PA is delicate; see Kaye–Wong for the known bi-interpretability results.'
- **Reported:** 2026-10-28 (8ccef3d)

### ISSUE-0004 [Open] Rank computations in the example are off by one
- **Category:** Supplement/remark error
- **Location:** example after set:number-systems-wf
- **Detail:** The example computes $\rank(\Z)=\omega+1$, $\rank(\Q)=\omega+4$, $\rank(\R)=\omega+5$, $\rank(\C)=\omega+7$ and concludes $\R\in R(\omega+6)\setminus R(\omega+5)$. With the stated ranks, $\rank(\R)=\omega+5$ means $\R\in R(\omega+6)\setminus R(\omega+5)$ is consistent, but the individual rank values are not justified: elements of $\Z$ are equivalence classes which are subsets of $\omega\times\omega$, so their rank is $\omega$, giving $\rank(\Z)=\omega+1$ only if the classes are unbounded in rank, which is asserted without proof; similarly the jumps to $\omega+4$ and $\omega+5$ skip the intermediate $+1$ steps without argument.
- **Proposed fix:** Either supply the rank computation for each class (showing the classes are unbounded in rank below $\omega$) or weaken the example to only assert $\R\in R(\omega+\omega)$ without the precise off-by-one values.
- **Reported:** 2026-10-28 (8ccef3d)
**Opus Rebuttal:** The values are correct and each step is justified on the page. An equivalence class in Z is an infinite set of pairs <m,n> of naturals; infinitely many such pairs have unbounded max(m,n), so their ranks max(m,n)+2 are unbounded below ω, giving rank ω for each class and rank(Z) = ω+1. Pairs <a,b> with rank a = rank b = ω have rank ω+2; a nonempty set of them has rank ω+3, so rank(Q) = ω+4; a nonempty set of rationals has rank ω+4, so rank(R) = ω+5; pairs of reals have rank ω+6, so rank(C) = ω+7. Hence R ∈ R(ω+6) \ R(ω+5).
