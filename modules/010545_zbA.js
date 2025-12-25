function zbA(A) {
    let Q = A.split(`
`),
        B = 0;
    while (B < Q.length && Q[B]?.trim() === "") B++;
    let G = Q.length - 1;
    while (G >= 0 && Q[G]?.trim() === "") G--;
    if (B > G) return "";
    return Q.slice(B, G + 1).join(`
`)
}

