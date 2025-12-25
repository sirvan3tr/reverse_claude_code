var _e = U((R6Q) => {
    Object.defineProperty(R6Q, "__esModule", {
        value: !0
    });
    var zI4 = CQ(),
        CI4 = C5A(),
        O6Q = vO(),
        $I4 = U5A(),
        cN1 = DU();

    function M6Q(A, Q, B) {
        let G = Q.getOptions(),
            {
                publicKey: Z
            } = Q.getDsn() || {},
            {
                segment: Y
            } = B && B.getUser() || {},
            J = zI4.dropUndefinedKeys({
                environment: G.environment || CI4.DEFAULT_ENVIRONMENT,
                release: G.release,
                user_segment: Y,
                public_key: Z,
                trace_id: A
            });
        return Q.emit && Q.emit("createDsc", J), J
    }

    function UI4(A) {
        let Q = O6Q.getClient();
        if (!Q) return {};
        let B = M6Q(cN1.spanToJSON(A).trace_id || "", Q, O6Q.getCurrentScope()),
            G = $I4.getRootSpan(A);
        if (!G) return B;
        let Z = G && G._frozenDynamicSamplingContext;
        if (Z) return Z;
        let {
            sampleRate: Y,
            source: J
        } = G.metadata;
        if (Y != null) B.sample_rate = `${Y}`;
        let X = cN1.spanToJSON(G);
        if (J && J !== "url") B.transaction = X.description;
        return B.sampled = String(cN1.spanIsSampled(G)), Q.emit && Q.emit("createDsc", B), B
    }
    R6Q.getDynamicSamplingContextFromClient = M6Q;
    R6Q.getDynamicSamplingContextFromSpan = UI4
});
