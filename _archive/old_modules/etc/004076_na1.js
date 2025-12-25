var na1 = U((eUG, nUB) => {
    var {
        defineProperty: n11,
        getOwnPropertyDescriptor: I53,
        getOwnPropertyNames: W53
    } = Object, K53 = Object.prototype.hasOwnProperty, a11 = (A, Q) => n11(A, "name", {
        value: Q,
        configurable: !0
    }), V53 = (A, Q) => {
        for (var B in Q) n11(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, H53 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of W53(Q))
                if (!K53.call(A, Z) && Z !== B) n11(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = I53(Q, Z)) || G.enumerable
                })
        }
        return A
    }, D53 = (A) => H53(n11({}, "__esModule", {
        value: !0
    }), A), gUB = {};
    V53(gUB, {
        AlgorithmId: () => pUB,
        EndpointURLScheme: () => dUB,
        FieldPosition: () => cUB,
        HttpApiKeyAuthLocation: () => mUB,
        HttpAuthLocation: () => uUB,
        IniSectionType: () => lUB,
        RequestHandlerProtocol: () => iUB,
        SMITHY_CONTEXT_KEY: () => $53,
        getDefaultClientConfiguration: () => z53,
        resolveDefaultRuntimeConfig: () => C53
    });
    nUB.exports = D53(gUB);
    var uUB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(uUB || {}),
        mUB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(mUB || {}),
        dUB = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(dUB || {}),
        pUB = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(pUB || {}),
        F53 = a11((A) => {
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
                _checksumAlgorithms: Q,
                addChecksumAlgorithm(B) {
                    this._checksumAlgorithms.push(B)
                },
                checksumAlgorithms() {
                    return this._checksumAlgorithms
                }
            }
        }, "getChecksumConfiguration"),
        E53 = a11((A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        }, "resolveChecksumRuntimeConfig"),
        z53 = a11((A) => {
            return {
                ...F53(A)
            }
        }, "getDefaultClientConfiguration"),
        C53 = a11((A) => {
            return {
                ...E53(A)
            }
        }, "resolveDefaultRuntimeConfig"),
        cUB = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(cUB || {}),
        $53 = "__smithy_context",
        lUB = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(lUB || {}),
        iUB = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(iUB || {})
});
