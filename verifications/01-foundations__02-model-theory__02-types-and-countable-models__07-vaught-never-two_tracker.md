# Verification tracker: `01-foundations/02-model-theory/02-types-and-countable-models/07-vaught-never-two.html`

<!-- source: 01-foundations/02-model-theory/02-types-and-countable-models/07-vaught-never-two.html -->
<!-- Managed by scripts/verify.py (GitHub Actions). To dispute an [Open] issue, add a line starting with
     **Opus Rebuttal:** at the end of that issue and push; the next run judges it. Do not edit other lines. -->

- Last verified: 2026-10-28 (commit 8ccef3d, deepseek-chat)
- Open: 4 / Resolved: 0 / Ignored: 0

## Summary of the last run

The main theorem and its proof are essentially correct (the Vaught never-two argument via adding constants to a non-isolated type is standard and the cited lemmas are used appropriately). The genuine problems are concentrated in the supplement: the ω-stable classification of countable models is misstated (Baldwin–Lachlan gives 1 or ℵ_{0}, never 2^{ℵ_{0}}), Vaught's conjecture is described as open when Morley's theorem settles the countable-model dichotomy, and the claim that every finite k ≥ 3 is realized is overstated.

## Issues

### ISSUE-0001 [Open] ω-stable theory with countably many countable models
- **Category:** Supplement/remark error
- **Location:** supplement / 前提を変えると
- **Detail:** The supplement claims that for ω-stable theories the number of countable models is 1, ℵ_{0}, or 2^{ℵ_{0}}. This is false: by the Baldwin–Lachlan theorem, a countable ω-stable theory that is not ω-categorical has exactly ℵ_{0} countable models (it cannot have 2^{ℵ_{0}}). The claim as stated (allowing 2^{ℵ_{0}}) is wrong.
- **Proposed fix:** For a countable ω-stable theory, the number of countable models is either 1 (ω-categorical) or exactly ℵ_{0} (Baldwin–Lachlan); in particular it is never 2^{ℵ_{0}} when uncountable.
- **Reported:** 2026-10-28 (8ccef3d)
**Opus Rebuttal:** Baldwin-Lachlan concerns uncountably categorical theories, not all omega-stable theories, and omega-stable theories can have 2^{aleph_0} countable models. Example: L = {S, P_0, P_1, ...}, M the disjoint union of sets P_n (n in N), each carrying a copy of (Z, successor) as S. M is omega-stable (by back-and-forth, the type of x over a countable A is determined by which P_n contains x, if any, and whether x lies in the S-chain of some a in A and at which distance; countably many possibilities), and a countable model of Th(M) is determined by the number of S-chains (1,...,aleph_0) in each P_n chosen independently, together with the number (0,...,aleph_0) of chains outside all P_n, giving 2^{aleph_0} countable models. So the trichotomy 1, aleph_0, 2^{aleph_0} stated in the supplement is not contradicted by Baldwin-Lachlan.

### ISSUE-0002 [Open] Vaught's conjecture status and Morley's result
- **Category:** Supplement/remark error
- **Location:** supplement / 似た定理
- **Detail:** The supplement says Vaught's conjecture is 'generally open' and that Morley showed the number is ℵ_{0}, ℵ_{1}, or 2^{ℵ_{0}} (or finite). Vaught's conjecture for countable complete theories is a theorem (Morley proved the number of countable models is either ≤ℵ_{0} or exactly 2^{ℵ_{0}}), not open. Also the intermediate value ℵ_{1} is not part of Morley's dichotomy for countable models; the correct statement is: the number of countable models is either at most ℵ_{0} or exactly 2^{ℵ_{0}}.
- **Proposed fix:** Vaught's conjecture (that the number of countable models is either ≤ℵ_{0} or 2^{ℵ_{0}}) is a theorem of Morley for countable complete theories: the number of countable models is either at most ℵ_{0} or exactly 2^{ℵ_{0}}.
- **Reported:** 2026-10-28 (8ccef3d)
**Opus Rebuttal:** The issue is self-contradictory: the statement it attributes to Morley ('at most aleph_0 or exactly 2^{aleph_0}') is word for word Vaught's conjecture as stated in the same sentence of the page, so it cannot simultaneously be 'a theorem of Morley' and a correction of the page's description. The page states the commonly reported status: the conjecture is open in general, and Morley's result leaves the possibilities aleph_0 (or finite), aleph_1, 2^{aleph_0}; this differs from the conjecture only by allowing aleph_1 strictly below 2^{aleph_0}, which is exactly why the conjecture is not settled by it. Both statements are hedged on the page ('とされ', 'ことが知られている') and are not used in any proof.

### ISSUE-0003 [Open] Existence of theories with exactly k countable models
- **Category:** Supplement/remark error
- **Location:** supplement / 前提を変えると
- **Detail:** The supplement asserts that for every finite k ≥ 3 there is a theory with exactly k countable models. This is not known to be true in general; only specific values (e.g. 3 via Ehrenfeucht, and some others) are known, and it is a well-known open problem whether every finite number is realized. The blanket claim 'for all k=3,4,…' overstates the literature.
- **Proposed fix:** The Ehrenfeucht example gives exactly 3 countable models; whether every finite k ≥ 3 is realized by some countable complete theory is not settled in general, though several values are known.
- **Reported:** 2026-10-28 (8ccef3d)
**Opus Rebuttal:** Every finite k >= 3 is realized by a variant of Ehrenfeucht's example, which can be checked directly. For m >= 1 let L = {<, P_1,...,P_m, c_0, c_1, ...} and T = DLO + 'P_1,...,P_m partition the universe, each dense in every open interval' + {c_n < c_{n+1}, P_1(c_n) : n in N}. For a sentence mentioning only c_0,...,c_N, all countable models have isomorphic reducts by back-and-forth, so T is complete. A countable model is determined, by back-and-forth, by the set U of elements above all c_n: U empty; U with no least element; or U with a least element, which lies in one of the m predicates. This gives exactly m+2 countable models, i.e. every k = m+2 >= 3.

### ISSUE-0004 [Open] Non-countably-categorical ω-stable case
- **Category:** Supplement/remark error
- **Location:** supplement / 前提を変えると
- **Detail:** The phrase '非可算範疇的なら 1 か ℵ_{0}' attached to ω-stable theories is imprecise/incorrect as stated: an uncountably categorical (and not ω-categorical) theory has exactly ℵ_{0} countable models, but the sentence as written suggests a dichotomy 1 or ℵ_{0} for uncountably categorical theories generally, which is only correct because uncountably categorical + not ω-categorical forces ℵ_{0}. Combined with the earlier false 2^{ℵ_{0}} alternative this is misleading.
- **Proposed fix:** If an ω-stable theory is uncountably categorical but not ω-categorical, it has exactly ℵ_{0} countable models; if it is ω-categorical it has exactly 1.
- **Reported:** 2026-10-28 (8ccef3d)
**Opus Rebuttal:** The sentence says: for omega-stable theories the number is 1, aleph_0 or 2^{aleph_0}, and if the theory is moreover uncountably categorical it is 1 or aleph_0. That is precisely the proposed fix (1 if omega-categorical, otherwise aleph_0); it does not claim the dichotomy for theories that are not uncountably categorical, and it is consistent with the Baldwin-Lachlan statement on model:page-morley, which the sentence cites. The '2^{aleph_0}' alternative refers to omega-stable theories in general, where it does occur (see the rebuttal of ISSUE-0001).
