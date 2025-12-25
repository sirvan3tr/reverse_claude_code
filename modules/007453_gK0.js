var gK0 = U((eN2) => {
    Object.defineProperty(eN2, "__esModule", {
        value: !0
    });
    eN2.buildSamplerFromEnv = eN2.loadDefaultConfig = void 0;
    var hK0 = y9(),
        Zb = O3(),
        oN2 = CY1(),
        fK0 = $Y1(),
        wY1 = kK0(),
        rN2 = bK0(),
        Yb;
    (function(A) {
        A.AlwaysOff = "always_off", A.AlwaysOn = "always_on", A.ParentBasedAlwaysOff = "parentbased_always_off", A.ParentBasedAlwaysOn = "parentbased_always_on", A.ParentBasedTraceIdRatio = "parentbased_traceidratio", A.TraceIdRatio = "traceidratio"
    })(Yb || (Yb = {}));
    var qY1 = 1;

    function lj5() {
        return {
            sampler: tN2(),
            forceFlushTimeoutMillis: 30000,
            generalLimits: {
                attributeValueLengthLimit: (0, Zb.getNumberFromEnv)("OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? 1 / 0,
                attributeCountLimit: (0, Zb.getNumberFromEnv)("OTEL_ATTRIBUTE_COUNT_LIMIT") ?? 128
            },
            spanLimits: {
                attributeValueLengthLimit: (0, Zb.getNumberFromEnv)("OTEL_SPAN_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? 1 / 0,
                attributeCountLimit: (0, Zb.getNumberFromEnv)("OTEL_SPAN_ATTRIBUTE_COUNT_LIMIT") ?? 128,
                linkCountLimit: (0, Zb.getNumberFromEnv)("OTEL_SPAN_LINK_COUNT_LIMIT") ?? 128,
                eventCountLimit: (0, Zb.getNumberFromEnv)("OTEL_SPAN_EVENT_COUNT_LIMIT") ?? 128,
                attributePerEventCountLimit: (0, Zb.getNumberFromEnv)("OTEL_SPAN_ATTRIBUTE_PER_EVENT_COUNT_LIMIT") ?? 128,
                attributePerLinkCountLimit: (0, Zb.getNumberFromEnv)("OTEL_SPAN_ATTRIBUTE_PER_LINK_COUNT_LIMIT") ?? 128
            }
        }
    }
    eN2.loadDefaultConfig = lj5;

    function tN2() {
        let A = (0, Zb.getStringFromEnv)("OTEL_TRACES_SAMPLER") ?? Yb.ParentBasedAlwaysOn;
        switch (A) {
            case Yb.AlwaysOn:
                return new fK0.AlwaysOnSampler;
            case Yb.AlwaysOff:
                return new oN2.AlwaysOffSampler;
            case Yb.ParentBasedAlwaysOn:
                return new wY1.ParentBasedSampler({
                    root: new fK0.AlwaysOnSampler
                });
            case Yb.ParentBasedAlwaysOff:
                return new wY1.ParentBasedSampler({
                    root: new oN2.AlwaysOffSampler
                });
            case Yb.TraceIdRatio:
                return new rN2.TraceIdRatioBasedSampler(sN2());
            case Yb.ParentBasedTraceIdRatio:
                return new wY1.ParentBasedSampler({
                    root: new rN2.TraceIdRatioBasedSampler(sN2())
                });
            default:
                return hK0.diag.error(`OTEL_TRACES_SAMPLER value "${A}" invalid, defaulting to "${Yb.ParentBasedAlwaysOn}".`), new wY1.ParentBasedSampler({
                    root: new fK0.AlwaysOnSampler
                })
        }
    }
    eN2.buildSamplerFromEnv = tN2;

    function sN2() {
        let A = (0, Zb.getNumberFromEnv)("OTEL_TRACES_SAMPLER_ARG");
        if (A == null) return hK0.diag.error(`OTEL_TRACES_SAMPLER_ARG is blank, defaulting to ${qY1}.`), qY1;
        if (A < 0 || A > 1) return hK0.diag.error(`OTEL_TRACES_SAMPLER_ARG=${A} was given, but it is out of range ([0..1]), defaulting to ${qY1}.`), qY1;
        return A
    }
});
