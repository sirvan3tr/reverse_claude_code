async function nr2() {
    if (jK1) return jK1;
    let A = h0();
    return jK1 = gBA(10).then((Q) => {
        return LkA = Q.filter((B) => {
            if (B.isSidechain) return !1;
            if (B.leafUuid === A) return !1;
            if (B.summary?.includes("I apologize")) return !1;
            let G = B.summary && B.summary !== "No prompt",
                Z = B.firstPrompt && B.firstPrompt !== "No prompt";
            return G || Z
        }).slice(0, 3), LkA
    }).catch(() => {
        return LkA = [], LkA
    }), jK1
}

