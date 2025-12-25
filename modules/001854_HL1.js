var HL1 = U((v8Q) => {
    Object.defineProperty(v8Q, "__esModule", {
        value: !0
    });
    var VL1 = CQ();

    function BH4(A, Q, B, G, Z) {
        let Y = {
            sent_at: new Date().toISOString()
        };
        if (B && B.sdk) Y.sdk = {
            name: B.sdk.name,
            version: B.sdk.version
        };
        if (!!G && !!Z) Y.dsn = VL1.dsnToString(Z);
        if (Q) Y.trace = VL1.dropUndefinedKeys(Q);
        let J = GH4(A);
        return VL1.createEnvelope(Y, [J])
    }

    function GH4(A) {
        return [{
            type: "check_in"
        }, A]
    }
    v8Q.createCheckInEnvelope = BH4
});
