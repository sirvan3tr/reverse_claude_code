function os2(A, Q = 20) {
    let B = new Map;
    for (let Z of A) B.set(Z, (B.get(Z) || 0) + 1);
    return Array.from(B.entries()).sort((Z, Y) => Y[1] - Z[1]).slice(0, Q).map(([Z, Y]) => `${Y.toString().padStart(6)} ${Z}`).join(`
`)
}
