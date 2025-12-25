function amB(A, Q) {
    let B = A.trimEnd();
    if (!B) return "";
    let {
        aboveTheFold: G,
        remainingLines: Z
    } = aT3(B, Math.max(Q - nT3, 10));
    return [G, Z > 0 ? V1.dim(`… +${Z} lines ${imB()}`) : ""].filter(Boolean).join(`
`)
}
