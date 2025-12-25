var PH2 = U((jH2) => {
    Object.defineProperty(jH2, "__esModule", {
        value: !0
    });
    jH2.getHttpConfigurationDefaults = jH2.mergeOtlpHttpConfigurationWithDefaults = void 0;
    var _H2 = PSA(),
        eD5 = RH2();

    function AF5(A, Q, B) {
        return async () => {
            let G = {
                    ...await B()
                },
                Z = {};
            if (Q != null) Object.assign(Z, await Q());
            if (A != null) Object.assign(Z, (0, eD5.validateAndNormalizeHeaders)(await A()));
            return Object.assign(Z, G)
        }
    }

    function QF5(A) {
        if (A == null) return;
        try {
            let Q = globalThis.location?.href;
            return new URL(A, Q).href
        } catch {
            throw Error(`Configuration: Could not parse user-provided export URL: '${A}'`)
        }
    }

    function BF5(A, Q, B) {
        return {
            ...(0, _H2.mergeOtlpSharedConfigurationWithDefaults)(A, Q, B),
            headers: AF5(A.headers, Q.headers, B.headers),
            url: QF5(A.url) ?? Q.url ?? B.url
        }
    }
    jH2.mergeOtlpHttpConfigurationWithDefaults = BF5;

    function GF5(A, Q) {
        return {
            ...(0, _H2.getSharedConfigurationDefaults)(),
            headers: async () => A,
            url: "http://localhost:4318/" + Q
        }
    }
    jH2.getHttpConfigurationDefaults = GF5
});
