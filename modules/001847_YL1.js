var YL1 = U((z8Q) => {
    Object.defineProperty(z8Q, "__esModule", {
        value: !0
    });
    var j5A = CQ();

    function cK4(A, Q) {
        if (!Q) return A;
        return A.sdk = A.sdk || {}, A.sdk.name = A.sdk.name || Q.name, A.sdk.version = A.sdk.version || Q.version, A.sdk.integrations = [...A.sdk.integrations || [], ...Q.integrations || []], A.sdk.packages = [...A.sdk.packages || [], ...Q.packages || []], A
    }

    function lK4(A, Q, B, G) {
        let Z = j5A.getSdkMetadataForEnvelopeHeader(B),
            Y = {
                sent_at: new Date().toISOString(),
                ...Z && {
                    sdk: Z
                },
                ...!!G && Q && {
                    dsn: j5A.dsnToString(Q)
                }
            },
            J = "aggregates" in A ? [{
                type: "sessions"
            }, A] : [{
                type: "session"
            }, A.toJSON()];
        return j5A.createEnvelope(Y, [J])
    }

    function iK4(A, Q, B, G) {
        let Z = j5A.getSdkMetadataForEnvelopeHeader(B),
            Y = A.type && A.type !== "replay_event" ? A.type : "event";
        cK4(A, B && B.sdk);
        let J = j5A.createEventEnvelopeHeaders(A, Z, G, Q);
        delete A.sdkProcessingMetadata;
        let X = [{
            type: Y
        }, A];
        return j5A.createEnvelope(J, [X])
    }
    z8Q.createEventEnvelope = iK4;
    z8Q.createSessionEnvelope = lK4
});
