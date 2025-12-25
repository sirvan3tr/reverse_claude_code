async function HP(A) {
    if (!RR(A)) return A;
    let {
        leafUuid: Q,
        fullPath: B
    } = A;
    try {
        let {
            messages: G,
            fileHistorySnapshots: Z
        } = await Jm(B);
        if (G.size === 0) return A;
        let Y = Q ? G.get(Q) : void 0;
        if (!Y) {
            let X = [...G.values()],
                I = new Set(X.map((H) => H.parentUuid)),
                K = X.filter((H) => !I.has(H.uuid)).sort((H, D) => new Date(D.timestamp).getTime() - new Date(H.timestamp).getTime())[0];
            if (!K) return A;
            let V = VWA(G, K);
            return {
                ...A,
                messages: n81(V),
                fileHistorySnapshots: _TA(Z, V)
            }
        }
        let J = VWA(G, Y);
        return {
            ...A,
            messages: n81(J),
            fileHistorySnapshots: _TA(Z, J)
        }
    } catch {
        return A
    }
}
