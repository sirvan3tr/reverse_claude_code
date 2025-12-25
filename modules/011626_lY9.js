async function lY9(A, Q, B = "", G = "userSettings") {
    let Y = (gB(G) ?? {}).hooks ?? {},
        J = Y[A] ?? [],
        X = J.findIndex((V) => V.matcher === B),
        I;
    if (X >= 0) {
        I = [...J];
        let V = I[X];
        I[X] = {
            matcher: V.matcher,
            hooks: [...V.hooks, Q]
        }
    } else I = [...J, {
        matcher: B,
        hooks: [Q]
    }];
    let W = {
            ...Y,
            [A]: I
        },
        {
            error: K
        } = nB(G, {
            hooks: W
        });
    if (K) throw Error(K.message);
    abA()
}
