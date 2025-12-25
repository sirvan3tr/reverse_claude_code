var uK0 = U((BL2) => {
    Object.defineProperty(BL2, "__esModule", {
        value: !0
    });
    BL2.reconfigureLimits = BL2.mergeConfig = BL2.DEFAULT_ATTRIBUTE_VALUE_LENGTH_LIMIT = BL2.DEFAULT_ATTRIBUTE_COUNT_LIMIT = void 0;
    var QL2 = gK0(),
        NY1 = O3();
    BL2.DEFAULT_ATTRIBUTE_COUNT_LIMIT = 128;
    BL2.DEFAULT_ATTRIBUTE_VALUE_LENGTH_LIMIT = 1 / 0;

    function nj5(A) {
        let Q = {
                sampler: (0, QL2.buildSamplerFromEnv)()
            },
            B = (0, QL2.loadDefaultConfig)(),
            G = Object.assign({}, B, Q, A);
        return G.generalLimits = Object.assign({}, B.generalLimits, A.generalLimits || {}), G.spanLimits = Object.assign({}, B.spanLimits, A.spanLimits || {}), G
    }
    BL2.mergeConfig = nj5;

    function aj5(A) {
        let Q = Object.assign({}, A.spanLimits);
        return Q.attributeCountLimit = A.spanLimits?.attributeCountLimit ?? A.generalLimits?.attributeCountLimit ?? (0, NY1.getNumberFromEnv)("OTEL_SPAN_ATTRIBUTE_COUNT_LIMIT") ?? (0, NY1.getNumberFromEnv)("OTEL_ATTRIBUTE_COUNT_LIMIT") ?? BL2.DEFAULT_ATTRIBUTE_COUNT_LIMIT, Q.attributeValueLengthLimit = A.spanLimits?.attributeValueLengthLimit ?? A.generalLimits?.attributeValueLengthLimit ?? (0, NY1.getNumberFromEnv)("OTEL_SPAN_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? (0, NY1.getNumberFromEnv)("OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? BL2.DEFAULT_ATTRIBUTE_VALUE_LENGTH_LIMIT, Object.assign({}, A, {
            spanLimits: Q
        })
    }
    BL2.reconfigureLimits = aj5
});
