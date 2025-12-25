var Tq2 = U((_q2) => {
    Object.defineProperty(_q2, "__esModule", {
        value: !0
    });
    _q2.getOtlpGrpcDefaultConfiguration = _q2.mergeOtlpGrpcConfigurationWithDefaults = _q2.validateAndNormalizeUrl = void 0;
    var Mq2 = mk(),
        jxA = _xA(),
        P_5 = LA("url"),
        Lq2 = y9();

    function Rq2(A) {
        if (A = A.trim(), !A.match(/^([\w]{1,8}):\/\//)) A = `https://${A}`;
        let B = new P_5.URL(A);
        if (B.protocol === "unix:") return A;
        if (B.pathname && B.pathname !== "/") Lq2.diag.warn("URL path should not be set when using grpc, the path part of the URL will be ignored.");
        if (B.protocol !== "" && !B.protocol?.match(/^(http)s?:$/)) Lq2.diag.warn("URL protocol should be http(s)://. Using http://.");
        return B.host
    }
    _q2.validateAndNormalizeUrl = Rq2;

    function Oq2(A, Q) {
        for (let [B, G] of Object.entries(Q.getMap()))
            if (A.get(B).length < 1) A.set(B, G)
    }

    function S_5(A, Q, B) {
        let G = A.url ?? Q.url ?? B.url;
        return {
            ...(0, Mq2.mergeOtlpSharedConfigurationWithDefaults)(A, Q, B),
            metadata: () => {
                let Z = B.metadata();
                return Oq2(Z, A.metadata?.().clone() ?? (0, jxA.createEmptyMetadata)()), Oq2(Z, Q.metadata?.() ?? (0, jxA.createEmptyMetadata)()), Z
            },
            url: Rq2(G),
            credentials: A.credentials ?? Q.credentials?.(G) ?? B.credentials(G),
            userAgent: A.userAgent
        }
    }
    _q2.mergeOtlpGrpcConfigurationWithDefaults = S_5;

    function x_5() {
        return {
            ...(0, Mq2.getSharedConfigurationDefaults)(),
            metadata: () => (0, jxA.createEmptyMetadata)(),
            url: "http://localhost:4317",
            credentials: (A) => {
                if (A.startsWith("http://")) return () => (0, jxA.createInsecureCredentials)();
                else return () => (0, jxA.createSslCredentials)()
            }
        }
    }
    _q2.getOtlpGrpcDefaultConfiguration = x_5
});
