async function w50(A, Q, B, G = !1) {
    let Z = jA(),
        Y = [];
    for (let X of A) try {
        let W = Z.readdirSync(X).filter((K) => K.isFile() && K.name.endsWith(".jsonl")).map((K) => LR(X, K.name));
        if (B) W = W.sort((K, V) => {
            let H = Z.statSync(K);
            return Z.statSync(V).mtime.getTime() - H.mtime.getTime()
        }).slice(0, B);
        for (let K of W) {
            let {
                messages: V,
                summaries: H,
                customTitles: D,
                tags: F,
                fileHistorySnapshots: E
            } = await Jm(K);
            if (V.size === 0) continue;
            let z = [...V.values()],
                $ = new Set(z.map((N) => N.parentUuid)),
                L = z.filter((N) => !$.has(N.uuid));
            for (let N of L) {
                let M = VWA(V, N);
                if (M.length === 0) continue;
                let R = H.get(N.uuid),
                    j = N.sessionId,
                    P = D.get(j),
                    b = F.get(j),
                    S = _TA(E, M),
                    u = V12(M, 0, R, P, S, b);
                Y.push(u)
            }
        }
    } catch {
        continue
    }
    let J = Y.filter((X) => a81(X, {
        includeSidechains: G,
        includeAgentSessions: Q
    }));
    return f8A(J).map((X, I) => ({
        ...X,
        value: I
    }))
}
