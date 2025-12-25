async function eZ2(A, Q, {
    limit: B,
    offset: G
}, Z, Y) {
    let J = Q,
        X = A;
    if (_D1(A)) {
        let {
            baseDir: F,
            relativePattern: E
        } = NX7(A);
        if (F) J = F, X = E
    }
    let I = xKA(yKA(Y), J),
        W = ["--files", "--glob", X, "--sort=modified", "--no-ignore", "--hidden"];
    for (let F of I) W.push("--glob", `!${F}`);
    let V = (await xx(W, J, Z)).map((F) => _D1(F) ? F : xFA(J, F)),
        H = V.length > G + B;
    return {
        files: V.slice(G, G + B),
        truncated: H
    }
}

