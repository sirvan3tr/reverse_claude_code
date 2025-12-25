function bj2(A, Q, B) {
    let G = [];
    try {
        if (!AS(A, B.toolPermissionContext)) return G;
        let Z = new Set,
            Y = nQ(),
            J = uY2(A, Z);
        G.push(...NH0(J, Q));
        let {
            nestedDirs: X,
            cwdLevelDirs: I
        } = yx5(A, Y);
        for (let W of X) {
            let K = mY2(W, A, Z);
            G.push(...NH0(K, Q))
        }
        for (let W of I) {
            let K = dY2(W, A, Z);
            G.push(...NH0(K, Q))
        }
    } catch (Z) {
        t(Z)
    }
    return G
}
