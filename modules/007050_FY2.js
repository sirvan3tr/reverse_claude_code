function FY2(A) {
    let Q = A.length - 1;
    while (Q >= 0) {
        let B = A[Q],
            G = B ? jo(B) : void 0;
        if (G) return G.output_tokens;
        Q--
    }
    return 0
}

