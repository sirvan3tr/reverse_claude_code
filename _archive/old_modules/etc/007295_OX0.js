var OX0 = U((yV2) => {
    Object.defineProperty(yV2, "__esModule", {
        value: !0
    });
    yV2.toLogAttributes = yV2.createExportLogsServiceRequest = void 0;
    var aH5 = kG1(),
        fG1 = bG1();

    function oH5(A, Q) {
        let B = (0, aH5.getOtlpEncoder)(Q);
        return {
            resourceLogs: sH5(A, B)
        }
    }
    yV2.createExportLogsServiceRequest = oH5;

    function rH5(A) {
        let Q = new Map;
        for (let B of A) {
            let {
                resource: G,
                instrumentationScope: {
                    name: Z,
                    version: Y = "",
                    schemaUrl: J = ""
                }
            } = B, X = Q.get(G);
            if (!X) X = new Map, Q.set(G, X);
            let I = `${Z}@${Y}:${J}`,
                W = X.get(I);
            if (!W) W = [], X.set(I, W);
            W.push(B)
        }
        return Q
    }

    function sH5(A, Q) {
        let B = rH5(A);
        return Array.from(B, ([G, Z]) => {
            let Y = (0, fG1.createResource)(G);
            return {
                resource: Y,
                scopeLogs: Array.from(Z, ([, J]) => {
                    return {
                        scope: (0, fG1.createInstrumentationScope)(J[0].instrumentationScope),
                        logRecords: J.map((X) => tH5(X, Q)),
                        schemaUrl: J[0].instrumentationScope.schemaUrl
                    }
                }),
                schemaUrl: Y.schemaUrl
            }
        })
    }

    function tH5(A, Q) {
        return {
            timeUnixNano: Q.encodeHrTime(A.hrTime),
            observedTimeUnixNano: Q.encodeHrTime(A.hrTimeObserved),
            severityNumber: eH5(A.severityNumber),
            severityText: A.severityText,
            body: (0, fG1.toAnyValue)(A.body),
            eventName: A.eventName,
            attributes: xV2(A.attributes),
            droppedAttributesCount: A.droppedAttributesCount,
            flags: A.spanContext?.traceFlags,
            traceId: Q.encodeOptionalSpanContext(A.spanContext?.traceId),
            spanId: Q.encodeOptionalSpanContext(A.spanContext?.spanId)
        }
    }

    function eH5(A) {
        return A
    }

    function xV2(A) {
        return Object.keys(A).map((Q) => (0, fG1.toKeyValue)(Q, A[Q]))
    }
    yV2.toLogAttributes = xV2
});
