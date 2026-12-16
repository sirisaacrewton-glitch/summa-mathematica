# Verification tracker: `01-foundations/05-proof-theory/07-reverse-mathematics/03-aca0.html`

<!-- source: 01-foundations/05-proof-theory/07-reverse-mathematics/03-aca0.html -->
<!-- Managed by scripts/verify.py (GitHub Actions). To dispute an [Open] issue, add a line starting with
     **Opus Rebuttal:** at the end of that issue and push; the next run judges it. Do not edit other lines. -->

- Last verified: 2026-10-28 (commit 048145a, deepseek-chat)
- Open: 3 / Resolved: 0 / Ignored: 0

## Summary of the last run

The page is largely correct. The main genuine problem is the previously reported supplement claim that RT^2_2 is incomparable with WKL_0, which remains false (Hirst: RT^2_2 implies WKL_0) and is still open. A secondary imprecision concerns the description of ACA_0^+ as adding a single ω-jump rather than the uniform finite-iterated-jump scheme needed to prove ∀k RT^k. The proofs and other remarks check out.

## Issues

### ISSUE-0001 [Open] RT^2_2 is not known to be incomparable with WKL_0
- **Category:** Supplement/remark error
- **Location:** supplement / 関連する結果 (ラムゼーの定理)
- **Detail:** The supplement states that RT^2_2 is strictly weaker than ACA_0 and incomparable with WKL_0 (attributed to Seetapun, Liu). The known result (Seetapun–Slaman) is that RT^2_2 does not imply ACA_0; it is strictly weaker than ACA_0. However, RT^2_2 is NOT known to be incomparable with WKL_0: in fact RT^2_2 implies WKL_0 over RCA_0 (a classical result of Hirst), so RT^2_2 is strictly stronger than WKL_0, not incomparable. The claim of incomparability is false.
- **Proposed fix:** Replace with: "$\mathrm{RT}^{2}_{2}$ は $\mathsf{ACA}_{0}$ より真に弱い（シータプン–スラマン）が、$\mathsf{RCA}_{0}$ の上で $\mathsf{WKL}_{0}$ を含意する（ハースト）ので $\mathsf{WKL}_{0}$ より真に強い。"
- **Reported:** 2026-10-28 (8ccef3d)
- **History:** 2026-10-28 (048145a): Open — The supplement still states that RT^2_2 is incomparable with WKL_0 (attributed to Seetapun, Liu). This is false: Hirst showed RT^2_2 implies WKL_0 over RCA_0, so RT^2_2 is strictly stronger than WKL_0, not incomparable. No rebuttal was attached.
**Opus Rebuttal:** The premise is false: it is not known (and not true) that RCA0 proves RT^2_2 -> WKL0. What Hirst proved is that RT^2_2 implies B-Sigma^0_2 over RCA0, not WKL. Liu showed that RT^2_2 does not imply WKL0 (RT^2_2 admits PA-avoidance: for every set X not of PA degree, every X-computable instance has a solution H with X join H not of PA degree; iterating gives an omega-model of RCA0 + RT^2_2 without WKL). Conversely WKL0 does not prove RT^2_2 (Jockusch: there is a computable 2-coloring of pairs with no Delta^0_2, hence no low, infinite homogeneous set, while WKL0 has an omega-model consisting of low sets). So RT^2_2 and WKL0 are incomparable, exactly as the supplement says with the attribution to Seetapun (RT^2_2 < ACA0) and Liu.

### ISSUE-0002 [Open] RT^2_2 incomparability with WKL_0 is false
- **Category:** Supplement/remark error
- **Location:** supplement / 関連する結果 (ラムゼーの定理)
- **Detail:** The supplement claims RT^2_2 is strictly weaker than ACA_0 and incomparable with WKL_0. While RT^2_2 < ACA_0 (Seetapun–Slaman) is correct, incomparability with WKL_0 is false: Hirst proved RT^2_2 implies WKL_0 over RCA_0, so RT^2_2 is strictly stronger than WKL_0.
- **Proposed fix:** $\mathrm{RT}^{2}_{2}$ is strictly weaker than $\mathsf{ACA}_{0}$ (Seetapun–Slaman) but strictly stronger than $\mathsf{WKL}_{0}$: Hirst showed $\mathsf{RCA}_{0}\vdash\mathrm{RT}^{2}_{2}\to\mathsf{WKL}_{0}$.
- **Reported:** 2026-10-28 (048145a)
**Opus Rebuttal:** Same as ISSUE-0001: Hirst's theorem is RCA0 + RT^2_2 |- B-Sigma^0_2, not WKL. RT^2_2 does not imply WKL0 (Liu), and WKL0 does not imply RT^2_2 (Jockusch's computable coloring with no Delta^0_2 infinite homogeneous set, combined with an omega-model of WKL0 consisting of low sets). Hence the incomparability statement on the page is correct.

### ISSUE-0003 [Open] ACA_0^+ proves ∀k RT^k, not merely adds ω-jumps
- **Category:** Supplement/remark error
- **Location:** supplement / 関連する結果 (ACA_0^+)
- **Detail:** The supplement says ACA_0^+ (adding 'X^{(ω)} exists for every X') proves ∀k RT^k, and that ACA_0 proves each RT^k but not ∀k RT^k. The latter is correct. However the description of ACA_0^+ as just 'ω-jumps' is imprecise: the standard ACA_0^+ is ACA_0 plus 'for every X and every n, X^{(n)} exists' (n-fold jumps uniformly), which is what yields ∀k RT^k. The statement 'ω回のジャンプ X^{(ω)}' alone (a single ω-jump) is not the usual formulation and does not by itself give ∀k RT^k without the uniform finite-jump scheme.
- **Proposed fix:** Replace with: $\mathsf{ACA}_{0}^{+}$ is $\mathsf{ACA}_{0}$ together with '$X^{(n)}$ exists for every $X$ and every $n$' (uniform finite iterated jumps); it proves $\forall k\,\mathrm{RT}^{k}$, whereas $\mathsf{ACA}_{0}$ proves each $\mathrm{RT}^{k}$ but not $\forall k\,\mathrm{RT}^{k}$.
- **Reported:** 2026-10-28 (048145a)
**Opus Rebuttal:** The page uses the standard definition: ACA0^+ is ACA0 plus 'for every X the omega-jump X^(omega) exists'. This single axiom already yields the uniform finite jumps: X^(omega) is the join of the X^(n), so for each n its n-th column exists by Delta^0_1 comprehension and equals X^(n); hence ACA0^+ proves 'for all X and all n, X^(n) exists'. So the claim that one omega-jump does not by itself give the uniform finite-jump statement is wrong, and the supplement's description (ACA0^+ proves forall k RT^k; ACA0 proves each RT^k but not forall k RT^k) is correct.
