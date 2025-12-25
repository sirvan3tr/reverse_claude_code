var XUB = U((uUG, JUB) => {
    var {
        defineProperty: g11,
        getOwnPropertyDescriptor: o83,
        getOwnPropertyNames: r83
    } = Object, s83 = Object.prototype.hasOwnProperty, u11 = (A, Q) => g11(A, "name", {
        value: Q,
        configurable: !0
    }), t83 = (A, Q) => {
        for (var B in Q) g11(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, e83 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of r83(Q))
                if (!s83.call(A, Z) && Z !== B) g11(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = o83(Q, Z)) || G.enumerable
                })
        }
        return A
    }, A33 = (A) => e83(g11({}, "__esModule", {
        value: !0
    }), A), t$B = {};
    t83(t$B, {
        AlgorithmId: () => BUB,
        EndpointURLScheme: () => QUB,
        FieldPosition: () => GUB,
        HttpApiKeyAuthLocation: () => AUB,
        HttpAuthLocation: () => e$B,
        IniSectionType: () => ZUB,
        RequestHandlerProtocol: () => YUB,
        SMITHY_CONTEXT_KEY: () => Y33,
        getDefaultClientConfiguration: () => G33,
        resolveDefaultRuntimeConfig: () => Z33
    });
    JUB.exports = A33(t$B);
    var e$B = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(e$B || {}),
        AUB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(AUB || {}),
        QUB = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(QUB || {}),
        BUB = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(BUB || {}),
        Q33 = u11((A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(B) {
                    Q.push(B)
                },
                checksumAlgorithms() {
                    return Q
                }
            }
        }, "getChecksumConfiguration"),
        B33 = u11((A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        }, "resolveChecksumRuntimeConfig"),
        G33 = u11((A) => {
            return Q33(A)
        }, "getDefaultClientConfiguration"),
        Z33 = u11((A) => {
            return B33(A)
        }, "resolveDefaultRuntimeConfig"),
        GUB = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(GUB || {}),
        Y33 = "__smithy_context",
        ZUB = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(ZUB || {}),
        YUB = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(YUB || {})
});
