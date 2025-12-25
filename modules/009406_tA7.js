async function tA7() {
    let A = t1(),
        Q = qK1(A, "package-lock.json");
    try {
        let Y = await NK1(Q, "utf-8"),
            J = R5(Y);
        if (J) {
            let X = eA7(J, Q);
            if (X) return X
        }
    } catch {}
    let B = qK1(A, "yarn.lock");
    try {
        let Y = await NK1(B, "utf-8"),
            J = A17(Y, B);
        if (J) return J
    } catch {}
    let G = qK1(A, "pnpm-lock.yaml");
    try {
        let Y = await NK1(G, "utf-8"),
            J = Q17(Y, G);
        if (J) return J
    } catch {}
    let Z = qK1(A, "bun.lock");
    try {
        let Y = await NK1(Z, "utf-8"),
            J = R5(Y);
        if (J) {
            let X = B17(J, Z);
            if (X) return X
        }
    } catch {}
    return {
        detected: !1,
        package: null,
        packageName: null,
        version: null,
        packageManager: null,
        lockFilePath: null
    }
}

