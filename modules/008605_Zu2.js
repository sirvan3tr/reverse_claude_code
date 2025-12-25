function Zu2(A, Q, B) {
    let G = A.sessionHooks[Q];
    if (!G) return new Map;
    let Z = new Map,
        Y = (J) => {
            return J.map((X) => ({
                matcher: X.matcher,
                hooks: X.hooks.map((I) => I.hook).filter((I) => I.type === "function")
            })).filter((X) => X.hooks.length > 0)
        };
    if (B) {
        let J = G.hooks[B];
        if (J) {
            let X = Y(J);
            if (X.length > 0) Z.set(B, X)
        }
        return Z
    }
    for (let J of $WA) {
        let X = G.hooks[J];
        if (X) {
            let I = Y(X);
            if (I.length > 0) Z.set(J, I)
        }
    }
    return Z
}

