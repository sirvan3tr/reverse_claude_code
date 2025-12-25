function r5(A, Q, B = !1) {
    let G = A;
    if (B) {
        let Z = A.indexOf(`
`);
        if (Z !== -1) {
            if (G = A.substring(0, Z), G.length + 1 > Q) return `${G.substring(0,Q-1)}…`;
            return `${G}…`
        }
    }
    if (G.length <= Q) return G;
    return `${G.substring(0,Q-1)}…`
}

