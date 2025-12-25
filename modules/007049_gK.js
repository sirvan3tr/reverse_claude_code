function gK(A) {
    let Q = A.length - 1;
    while (Q >= 0) {
        let B = A[Q],
            G = B ? jo(B) : void 0;
        if (G) return GSA(G);
        Q--
    }
    return 0
}

