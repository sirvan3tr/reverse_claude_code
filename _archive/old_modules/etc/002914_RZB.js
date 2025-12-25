var RZB = U((OZB) => {
    Object.defineProperty(OZB, "__esModule", {
        value: !0
    });
    OZB.reconfigureLimits = OZB.loadDefaultConfig = void 0;
    var iZA = O3();

    function ja8() {
        return {
            forceFlushTimeoutMillis: 30000,
            logRecordLimits: {
                attributeValueLengthLimit: (0, iZA.getNumberFromEnv)("OTEL_LOGRECORD_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? 1 / 0,
                attributeCountLimit: (0, iZA.getNumberFromEnv)("OTEL_LOGRECORD_ATTRIBUTE_COUNT_LIMIT") ?? 128
            },
            includeTraceContext: !0
        }
    }
    OZB.loadDefaultConfig = ja8;

    function Ta8(A) {
        return {
            attributeCountLimit: A.attributeCountLimit ?? (0, iZA.getNumberFromEnv)("OTEL_LOGRECORD_ATTRIBUTE_COUNT_LIMIT") ?? (0, iZA.getNumberFromEnv)("OTEL_ATTRIBUTE_COUNT_LIMIT") ?? 128,
            attributeValueLengthLimit: A.attributeValueLengthLimit ?? (0, iZA.getNumberFromEnv)("OTEL_LOGRECORD_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? (0, iZA.getNumberFromEnv)("OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? 1 / 0
        }
    }
    OZB.reconfigureLimits = Ta8
});
