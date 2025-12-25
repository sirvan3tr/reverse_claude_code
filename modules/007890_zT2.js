function zT2() {
    let A = EHA(),
        Q = A - vH0,
        B = process.env.CLAUDE_AUTOCOMPACT_PCT_OVERRIDE;
    if (B) {
        let G = parseFloat(B);
        if (!isNaN(G) && G > 0 && G <= 100) {
            let Z = Math.floor(A * (G / 100));
            return Math.min(Z, Q)
        }
    }
    return Q
}

