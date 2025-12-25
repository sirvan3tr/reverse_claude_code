function Ce(A, Q, B) {
    if (!B.formattingOptions) return [Q];
    let G = fmA(A, Q),
        Z = Q.offset,
        Y = Q.offset + Q.content.length;
    if (Q.length === 0 || Q.content.length === 0) {
        while (Z > 0 && !mzA(G, Z - 1)) Z--;
        while (Y < G.length && !mzA(G, Y)) Y++
    }
    let J = Jq1(G, {
        offset: Z,
        length: Y - Z
    }, {
        ...B.formattingOptions,
        keepLines: !1
    });
    for (let I = J.length - 1; I >= 0; I--) {
        let W = J[I];
        G = fmA(G, W), Z = Math.min(Z, W.offset), Y = Math.max(Y, W.offset + W.length), Y += W.content.length - W.length
    }
    let X = A.length - (G.length - Y) - Z;
    return [{
        offset: Z,
        length: X,
        content: G.substring(Z, Y)
    }]
}

