async function YB7(A) {
    let Q = ma(),
        B = Object.keys(Q.plugins),
        G = nQ();
    if (B.length === 0) return [];
    return (await Promise.allSettled(B.map(async (Y) => {
        let {
            marketplace: J
        } = TWA(Y);
        if (!J || !A.has(J.toLowerCase())) return null;
        let X = Q.plugins[Y];
        if (!X || X.length === 0) return null;
        let I = X.filter((W) => W.scope === "user" || W.scope === "managed" || W.projectPath === G);
        if (I.length === 0) return null;
        return ZB7(Y, I)
    }))).filter((Y) => Y.status === "fulfilled" && Y.value !== null).map((Y) => Y.value)
}

