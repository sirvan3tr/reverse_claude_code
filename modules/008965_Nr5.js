function Nr5(A, Q) {
    if (A.length === 0) return;
    let B = nQ(),
        G = Sc2(A, Q, B),
        Z = U$0(G);
    if (svA && ovA.length > 0) {
        let Y = U$0(ovA),
            J = [...ovA, ...Y, ...G, ...Z];
        try {
            svA.loadFromFileList(J), k(`[FileIndex] rebuilt Rust index with ${ovA.length} tracked + ${G.length} untracked files`)
        } catch (X) {
            k(`[FileIndex] failed to rebuild Rust index: ${X}`)
        }
    } else {
        let Y = [...G, ...Z],
            J = new Set(tvA);
        for (let X of Y)
            if (!J.has(X)) tvA.push(X);
        k(`[FileIndex] merged ${G.length} untracked files into JS cache`)
    }
}

