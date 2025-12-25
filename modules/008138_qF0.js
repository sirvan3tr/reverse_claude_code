function qF0(A) {
    let Q, B, G = [];
    for (let J of A) {
        if (!J) continue;
        if (J.startsWith("x-anthropic-billing-header")) Q = J;
        else if (dzB.has(J)) B = J;
        else G.push(J)
    }
    let Z = [];
    if (Q) Z.push(Q);
    if (B) Z.push(B);
    let Y = G.join(`
`);
    if (Y) Z.push(Y);
    return Z
}

