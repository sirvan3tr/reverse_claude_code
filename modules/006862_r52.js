function r52(A, Q) {
    let B = [],
        G = 0,
        Z = 0;
    try {
        let Y = jA(),
            J = Q && zKA(Q),
            X = Y.existsSync(A),
            I = J && Y.existsSync(J);
        if (!X && !I) return {
            filesChanged: B,
            insertions: G,
            deletions: Z
        };
        B.push(A);
        let W = X ? Y.readFileSync(A, {
                encoding: "utf-8"
            }) : "",
            K = I ? Y.readFileSync(J, {
                encoding: "utf-8"
            }) : "";
        $91(W, K).forEach((H) => {
            if (H.added) G += H.count || 0;
            if (H.removed) Z += H.count || 0
        })
    } catch (Y) {
        t(Error(`FileHistory: Error generating diffStats: ${Y}`))
    }
    return {
        filesChanged: B,
        insertions: G,
        deletions: Z
    }
}

