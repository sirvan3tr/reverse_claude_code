function uo5(A = 1, Q = 3) {
    let B = new Map,
        G = Math.pow(10, Q);
    return {
        get(Z) {
            let Y = Z.match(go5).length;
            if (B.has(Y)) return B.get(Y);
            let J = 1 / Math.pow(Y, 0.5 * A),
                X = parseFloat(Math.round(J * G) / G);
            return B.set(Y, X), X
        },
        clear() {
            B.clear()
        }
    }
}
