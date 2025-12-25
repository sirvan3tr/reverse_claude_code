var _$Q = U((M$Q) => {
    Object.defineProperty(M$Q, "__esModule", {
        value: !0
    });
    M$Q.getEndpointUrlConfig = void 0;
    var N$Q = Ky(),
        L$Q = "AWS_ENDPOINT_URL",
        O$Q = "endpoint_url",
        RA6 = (A) => ({
            environmentVariableSelector: (Q) => {
                let B = A.split(" ").map((Y) => Y.toUpperCase()),
                    G = Q[[L$Q, ...B].join("_")];
                if (G) return G;
                let Z = Q[L$Q];
                if (Z) return Z;
                return
            },
            configFileSelector: (Q, B) => {
                if (B && Q.services) {
                    let Z = B[["services", Q.services].join(N$Q.CONFIG_PREFIX_SEPARATOR)];
                    if (Z) {
                        let Y = A.split(" ").map((X) => X.toLowerCase()),
                            J = Z[[Y.join("_"), O$Q].join(N$Q.CONFIG_PREFIX_SEPARATOR)];
                        if (J) return J
                    }
                }
                let G = Q[O$Q];
                if (G) return G;
                return
            },
            default: void 0
        });
    M$Q.getEndpointUrlConfig = RA6
});
