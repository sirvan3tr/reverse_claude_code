function $J9() {
    if (us === null) return null;
    let A = CM0(zM0()),
        Q = JSON.stringify(us),
        B = JSON.stringify(A);
    if (Q === B) return null;
    let G = [],
        Z = new Set(Object.keys(us || {})),
        Y = new Set(Object.keys(A || {}));
    for (let J of Y)
        if (!Z.has(J)) G.push(`Added hooks for event: ${J}`);
    for (let J of Z)
        if (!Y.has(J)) G.push(`Removed all hooks for event: ${J}`);
    for (let J of Z)
        if (Y.has(J)) {
            let X = us?.[J] || [],
                I = A?.[J] || [];
            if (JSON.stringify(X) !== JSON.stringify(I)) {
                let W = [],
                    K = new Map(X.map((H) => [H.matcher || "", H])),
                    V = new Map(I.map((H) => [H.matcher || "", H]));
                for (let [H] of V)
                    if (!K.has(H)) W.push(`  - Added matcher: ${H||"(no matcher)"}`);
                for (let [H] of K)
                    if (!V.has(H)) W.push(`  - Removed matcher: ${H||"(no matcher)"}`);
                for (let [H, D] of V)
                    if (K.has(H)) {
                        let F = K.get(H);
                        if (JSON.stringify(F.hooks) !== JSON.stringify(D.hooks)) W.push(`  - Modified hooks for matcher: ${H||"(no matcher)"}`)
                    } if (W.length > 0) G.push(`Modified hooks for event: ${J}`), G.push(...W);
                else G.push(`Modified hooks for event: ${J}`)
            }
        } return G.length > 0 ? G.join(`
`) : "Hooks configuration has been modified"
}

