var vdA = U((c6Q) => {
    Object.defineProperty(c6Q, "__esModule", {
        value: !0
    });
    var _W4 = vO();

    function jW4(A) {
        if (typeof __SENTRY_TRACING__ === "boolean" && !__SENTRY_TRACING__) return !1;
        let Q = _W4.getClient(),
            B = A || Q && Q.getOptions();
        return !!B && (B.enableTracing || ("tracesSampleRate" in B) || ("tracesSampler" in B))
    }
    c6Q.hasTracingEnabled = jW4
});
