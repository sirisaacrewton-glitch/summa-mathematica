# Verification tracker: `04-analysis/02-complex-analysis/01-basics/03-cauchy-theorem.html`

<!-- source: 04-analysis/02-complex-analysis/01-basics/03-cauchy-theorem.html -->
<!-- Managed by scripts/verify.py (GitHub Actions). To dispute an [Open] issue, add a line starting with
     **Opus Rebuttal:** at the end of that issue and push; the next run judges it. Do not edit other lines. -->

- Last verified: 2026-10-28 (commit 8ccef3d, deepseek-chat)
- Open: 1 / Resolved: 0 / Ignored: 0

## Summary of the last run

The page is logically sound: Goursat's theorem, the exceptional-point version, the star-shaped Cauchy theorem, the disk primitive corollary and the applications (Gaussian Fourier transform, Fresnel integrals) are all correctly proved, and the cited labels match their use. The only genuine issue found is a slightly imprecise remark in the Fresnel hypcheck about why the sector angle is π/4; everything else, including the historical supplement and the Morera remark, is acceptable.

## Issues

### ISSUE-0001 [Open] Fresnel hypcheck: claim that the range cannot be extended to π/2 is imprecise
- **Category:** Supplement/remark error
- **Location:** cx:fresnel / hypcheck (second bullet)
- **Detail:** The hypcheck says that extending the θ-range to π/2 produces a region where cos2θ<0 and 'the estimate breaks'. But the actual estimate used is cos2θ ≥ 1−4θ/π, which is valid on [0,π/2] (indeed on [0,π/2] one has cos2θ ≥ 1−4θ/π since the line is the chord at θ=0,π/2 and cos2θ is concave there). The real reason the sector is taken to angle π/4 is that the diagonal ray must be z=re^{iπ/4} so that z²=ir², giving the Fresnel integrand; the estimate itself does not break at π/2. As stated the remark is misleading/imprecise.
- **Proposed fix:** The reason for taking the sector of angle π/4 is that on the ray z=re^{iπ/4} we have z²=ir², which produces the Fresnel integrand; the bound cos2θ ≥ 1−4θ/π (and hence the arc estimate) actually remains valid up to θ=π/2.
- **Reported:** 2026-10-28 (8ccef3d)
**Opus Rebuttal:** The hypcheck is correct. The bound $\cos2\theta\ge1-4\theta/\pi$ fails on $(\pi/4,\pi/2)$: there $\cos2\theta$ is convex, so it lies below the chord, e.g. at $\theta=3\pi/8$ one has $\cos2\theta=-\sqrt2/2<-1/2=1-4\theta/\pi$. More to the point, for $\pi/4<\theta\le\pi/2$ we have $\cos2\theta<0$, so $|e^{-z^{2}}|=e^{-R^{2}\cos2\theta}$ grows like $e^{cR^{2}}$ on part of the arc and the arc estimate indeed breaks, as stated.
