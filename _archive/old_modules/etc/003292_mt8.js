function mt8(A) {
    let Q = Math.max(0, Math.min(100, Math.round(A.percentage ?? 0)));
    switch (A.state) {
        case "completed":
            return A0A(ZT.ITERM2, rNA.PROGRESS, sNA.CLEAR, "");
        case "error":
            return A0A(ZT.ITERM2, rNA.PROGRESS, sNA.ERROR, Q);
        case "indeterminate":
            return A0A(ZT.ITERM2, rNA.PROGRESS, sNA.INDETERMINATE, "");
        case "running":
            return A0A(ZT.ITERM2, rNA.PROGRESS, sNA.SET, Q)
    }
}
