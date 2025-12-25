function g63(A) {
    let Q = $JA(A);
    if (!F11(Q)) return 0;
    let B = VCB(Q),
        G = 0;
    for (let Z of B) {
        if (!Z.endsWith(".json")) continue;
        let Y = parseInt(Z.replace(".json", ""), 10);
        if (!isNaN(Y) && Y > G) G = Y
    }
    return G
}

