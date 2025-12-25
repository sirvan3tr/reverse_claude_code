function OK1(A) {
    let Q = A.match(/^(\d+)\.(\d+)\.(\d+)(?:-canary\.(\d+))?/);
    if (!Q?.[1] || !Q[2] || !Q[3]) return !1;
    let B = parseInt(Q[1], 10),
        G = parseInt(Q[2], 10),
        Z = parseInt(Q[3], 10),
        Y = Q[4] ? parseInt(Q[4], 10) : null;
    if (B <= 13) return !1;
    if (B === 14) {
        if (Y !== null && G === 3 && Z === 0) return Y >= 77;
        return !1
    }
    if (B === 15 && Y !== null) {
        if (G === 6 && Z === 0) return Y < 58;
        return !0
    }
    if (B === 16 && Y !== null) {
        if (G === 1 && Z === 0) return Y < 12;
        return G === 0
    }
    if (B >= 17) return !1;
    let J = `${B}.${G}`,
        X = Or2[J];
    if (X === void 0) {
        let I = Object.keys(Or2).filter((K) => K.startsWith(`${B}.`)).map((K) => parseInt(K.split(".")[1], 10)),
            W = Math.max(...I, 0);
        return G <= W
    }
    return Z < X
}
