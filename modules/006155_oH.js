function oH(A) {
    if (!A) return "IDE";
    let Q = WWA[A];
    if (Q) return Q.displayName;
    let B = _A2[A.toLowerCase().trim()];
    if (B) return B;
    let G = A.split(" ")[0],
        Z = G ? er3(G).toLowerCase() : null;
    if (Z) {
        let Y = _A2[Z];
        if (Y) return Y;
        return Ge(Z)
    }
    return Ge(A)
}

