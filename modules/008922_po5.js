function po5(A, Q, B, {
    location: G = P6.location,
    distance: Z = P6.distance,
    threshold: Y = P6.threshold,
    findAllMatches: J = P6.findAllMatches,
    minMatchCharLength: X = P6.minMatchCharLength,
    includeMatches: I = P6.includeMatches,
    ignoreLocation: W = P6.ignoreLocation
} = {}) {
    if (Q.length > D4A) throw Error(So5(D4A));
    let K = Q.length,
        V = A.length,
        H = Math.max(0, Math.min(G, V)),
        D = Y,
        F = H,
        E = X > 1 || I,
        z = E ? Array(V) : [],
        $;
    while (($ = A.indexOf(Q, F)) > -1) {
        let P = yW1(Q, {
            currentLocation: $,
            expectedLocation: H,
            distance: Z,
            ignoreLocation: W
        });
        if (D = Math.min(P, D), F = $ + K, E) {
            let b = 0;
            while (b < K) z[$ + b] = 1, b += 1
        }
    }
    F = -1;
    let L = [],
        N = 1,
        M = K + V,
        R = 1 << K - 1;
    for (let P = 0; P < K; P += 1) {
        let b = 0,
            S = M;
        while (b < S) {
            if (yW1(Q, {
                    errors: P,
                    currentLocation: H + S,
                    expectedLocation: H,
                    distance: Z,
                    ignoreLocation: W
                }) <= D) b = S;
            else M = S;
            S = Math.floor((M - b) / 2 + b)
        }
        M = S;
        let u = Math.max(1, H - S + 1),
            g = J ? V : Math.min(H + S, V) + K,
            s = Array(g + 2);
        s[g + 1] = (1 << P) - 1;
        for (let v = g; v >= u; v -= 1) {
            let d = v - 1,
                e = B[A.charAt(d)];
            if (E) z[d] = +!!e;
            if (s[v] = (s[v + 1] << 1 | 1) & e, P) s[v] |= (L[v + 1] | L[v]) << 1 | 1 | L[v + 1];
            if (s[v] & R) {
                if (N = yW1(Q, {
                        errors: P,
                        currentLocation: d,
                        expectedLocation: H,
                        distance: Z,
                        ignoreLocation: W
                    }), N <= D) {
                    if (D = N, F = d, F <= H) break;
                    u = Math.max(1, 2 * H - F)
                }
            }
        }
        if (yW1(Q, {
                errors: P + 1,
                currentLocation: H,
                expectedLocation: H,
                distance: Z,
                ignoreLocation: W
            }) > D) break;
        L = s
    }
    let j = {
        isMatch: F >= 0,
        score: Math.max(0.001, N)
    };
    if (E) {
        let P = do5(z, X);
        if (!P.length) j.isMatch = !1;
        else if (I) j.indices = P
    }
    return j
}

