var R8Q = U((M8Q) => {
    Object.defineProperty(M8Q, "__esModule", {
        value: !0
    });
    var O8Q = CQ(),
        mV4 = qCA();

    function dV4(A, Q, B, G) {
        let Z = {
            sent_at: new Date().toISOString()
        };
        if (B && B.sdk) Z.sdk = {
            name: B.sdk.name,
            version: B.sdk.version
        };
        if (!!G && Q) Z.dsn = O8Q.dsnToString(Q);
        let Y = pV4(A);
        return O8Q.createEnvelope(Z, [Y])
    }

    function pV4(A) {
        let Q = mV4.serializeMetricBuckets(A);
        return [{
            type: "statsd",
            length: Q.length
        }, Q]
    }
    M8Q.createMetricEnvelope = dV4
});
