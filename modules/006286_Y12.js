async function Y12(A) {
    let Q = q50(A),
        B = L12(A),
        G = new Map;
    if (Q)
        for (let J of Q.entries) G.set(J.sessionId, J);
    let Z = [],
        Y = new Set([...G.keys(), ...B.keys()]);
    for (let J of Y) {
        let X = B.get(J),
            I = G.get(J);
        if (!X) continue;
        if (!I || X.mtime > I.fileMtime) {
            try {
                let K = await ps3(X.path);
                if (K && a81(K)) Z.push(K)
            } catch {
                k(`Failed to load session file: ${X.path}`)
            }
            continue
        }
        if (a81(I, {
                isLite: !0
            })) Z.push(ds3(I, 0)), k(`Using cached index entry for session: ${J}`)
    }
    return f8A(Z).map((J, X) => ({
        ...J,
        value: X
    }))
}
