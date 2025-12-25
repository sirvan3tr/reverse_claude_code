function FX5(A, Q) {
    let B = Date.now() / 1000,
        G = A - Q,
        Z = B - G;
    return Math.max(0, Math.min(1, Z / Q))
}

