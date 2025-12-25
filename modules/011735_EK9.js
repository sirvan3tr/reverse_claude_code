function EK9(A, Q, B) {
    let G = DK9(A),
        Z = jA();
    if (!Z.existsSync(G)) Z.mkdirSync(G);
    let Y = Object.fromEntries(Object.entries(Q).filter(([J, X]) => JSON.stringify(X) !== JSON.stringify(B[J])));
    dR(A, JSON.stringify(Y, null, 2), {
        encoding: "utf-8",
        mode: !Z.existsSync(A) ? 384 : void 0
    })
}

