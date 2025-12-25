function PI1(A, Q, B) {
    let G = A.sessionHooks[Q];
    if (!G) return new Map;
    let Z = new Map;
    if (B) {
        let Y = G.hooks[B];
        if (Y) Z.set(B, Bu2(Y));
        return Z
    }
    for (let Y of $WA) {
        let J = G.hooks[Y];
        if (J) Z.set(Y, Bu2(J))
    }
    return Z
}

