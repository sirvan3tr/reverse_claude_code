function lY2(A, Q, B, G = !1) {
    let Z = G ? (J, X, I) => J.replaceAll(X, () => I) : (J, X, I) => J.replace(X, () => I);
    if (B !== "") return Z(A, Q, B);
    return !Q.endsWith(`
`) && A.includes(Q + `
`) ? Z(A, Q + `
`, B) : Z(A, Q, B)
}

