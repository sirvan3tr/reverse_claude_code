function OJ7(A) {
    let Q = {},
        B = aW9();
    if (B)
        for (let [Z, Y] of Object.entries(B)) Q[Z] = Y.map((J) => ({
            matcher: J.matcher,
            hooks: J.hooks
        }));
    let G = ihA();
    if (G) {
        let Z = yo();
        for (let [Y, J] of Object.entries(G)) {
            if (!Q[Y]) Q[Y] = [];
            for (let X of J) {
                if (Z && X.pluginName) continue;
                Q[Y].push({
                    matcher: X.matcher,
                    hooks: X.hooks
                })
            }
        }
    }
    if (A) {
        let Z = h0(),
            Y = PI1(A, Z);
        for (let [X, I] of Y.entries()) {
            if (!Q[X]) Q[X] = [];
            for (let W of I) Q[X].push({
                matcher: W.matcher,
                hooks: W.hooks
            })
        }
        let J = Zu2(A, Z);
        for (let [X, I] of J.entries()) {
            if (!Q[X]) Q[X] = [];
            for (let W of I) Q[X].push({
                matcher: W.matcher,
                hooks: W.hooks
            })
        }
    }
    return Q
}

