function LvB(A, Q, B, G) {
    let Z = kU3(Q, B, G),
        Y = !1,
        J = NvB(A, Z);
    if (Q.path) {
        let W = NvB(Q.path, Z);
        if (Q.path === "/{nextLink}" && W.startsWith("/")) W = W.substring(1);
        if (bU3(W)) J = W, Y = !0;
        else J = fU3(J, W)
    }
    let {
        queryParams: X,
        sequenceParams: I
    } = hU3(Q, B, G);
    return J = uU3(J, X, I, Y), J
}

