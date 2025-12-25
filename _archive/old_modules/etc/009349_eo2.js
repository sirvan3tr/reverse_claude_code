function eo2({
    message: {
        retryAttempt: A,
        error: Q,
        retryInMs: B,
        maxRetries: G
    }
}) {
    let [Z, Y] = CK1.useState(0);
    if (s7(() => Y((X) => X + 1000), 1000), CK1.useEffect(() => Y(0), [A]), A < 4) return null;
    let J = Math.max(0, Math.round((B - Z) / 1000));
    return kd.createElement(k0, null, kd.createElement(T, {
        flexDirection: "column"
    }, kd.createElement(C, {
        color: "error"
    }, IY2(Q)), kd.createElement(C, {
        dimColor: !0
    }, "Retrying in ", J, " ", J === 1 ? "second" : "seconds", "… (attempt", " ", A, "/", G, ")", process.env.API_TIMEOUT_MS ? ` · API_TIMEOUT_MS=${process.env.API_TIMEOUT_MS}ms, try increasing it` : "")))
}
