function uU3(A, Q, B, G = !1) {
    if (Q.size === 0) return A;
    let Z = new URL(A),
        Y = gU3(Z.search);
    for (let [X, I] of Q) {
        let W = Y.get(X);
        if (Array.isArray(W))
            if (Array.isArray(I)) {
                W.push(...I);
                let K = new Set(W);
                Y.set(X, Array.from(K))
            } else W.push(I);
        else if (W) {
            if (Array.isArray(I)) I.unshift(W);
            else if (B.has(X)) Y.set(X, [W, I]);
            if (!G) Y.set(X, I)
        } else Y.set(X, I)
    }
    let J = [];
    for (let [X, I] of Y)
        if (typeof I === "string") J.push(`${X}=${I}`);
        else if (Array.isArray(I))
        for (let W of I) J.push(`${X}=${W}`);
    else J.push(`${X}=${I}`);
    return Z.search = J.length ? `?${J.join("&")}` : "", Z.toString()
}
