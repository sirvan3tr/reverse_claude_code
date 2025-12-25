async function ne9(A) {
    let {
        instance: Q,
        allowStale: B,
        timeout: G,
        skipCache: Z
    } = A, Y = FzA(Q), J = yU1(Q), X = new Date, I = new Date(X.getTime() - qE.maxAge + qE.staleTTL);
    await ae9();
    let W = !qE.disableCache && !Z ? tf.get(J) : void 0;
    if (W && (B || W.staleAt > X) && W.staleAt > I) {
        if (W.sse) f3A.add(Y);
        if (W.staleAt < X) xU1(Q);
        else vU1(Q);
        return {
            data: W.data,
            success: !0,
            source: "cache"
        }
    } else return await puA(xU1(Q), G) || {
        data: null,
        success: !1,
        source: "timeout",
        error: Error("Timeout")
    }
}

