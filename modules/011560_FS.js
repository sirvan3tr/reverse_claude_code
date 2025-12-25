function FS(A) {
    let Q = [],
        B = sI(A, (I) => `$${I}`);
    if (!B.success) return {
        commandWithoutRedirections: A,
        redirections: []
    };
    let G = B.tokens,
        Z = new Set,
        Y = [];
    G.forEach((I, W) => {
        if (sV(I, "(")) {
            let K = G[W - 1],
                V = W === 0 || K && typeof K === "object" && "op" in K && ["&&", "||", ";", "|"].includes(K.op);
            Y.push({
                index: W,
                isStart: !!V
            })
        } else if (sV(I, ")") && Y.length > 0) {
            let K = Y.pop(),
                V = G[W + 1];
            if (K.isStart && (sV(V, ">") || sV(V, ">>"))) Z.add(K.index).add(W)
        }
    });
    let J = [],
        X = 0;
    for (let I = 0; I < G.length; I++) {
        let W = G[I];
        if (!W) continue;
        let [K, V] = [G[I - 1], G[I + 1]];
        if ((sV(W, "(") || sV(W, ")")) && Z.has(I)) continue;
        if (sV(W, "(") && K && typeof K === "string" && K.endsWith("$")) X++;
        else if (sV(W, ")") && X > 0) X--;
        if (X === 0) {
            let {
                skip: H
            } = WJ7(W, K, V, G[I + 2], G[I + 3], Q, J);
            if (H > 0) {
                I += H;
                continue
            }
        }
        J.push(W)
    }
    return {
        commandWithoutRedirections: VJ7(J, A),
        redirections: Q
    }
}

