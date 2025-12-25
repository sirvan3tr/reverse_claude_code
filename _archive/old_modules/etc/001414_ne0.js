function ne0(A, Q, B) {
    let G = B.dateUpdated || "",
        Z = new Date(Date.now() + qE.staleTTL),
        Y = !qE.disableCache ? tf.get(Q) : void 0;
    if (Y && G && Y.version === G) {
        Y.staleAt = Z, de0();
        return
    }
    if (!qE.disableCache) tf.set(Q, {
        data: B,
        version: G,
        staleAt: Z,
        sse: f3A.has(A)
    }), ie0();
    de0();
    let J = k3A.get(A);
    J && J.forEach((X) => oe9(X, B))
}
