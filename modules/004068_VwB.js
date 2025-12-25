var VwB = U((QwG, KwB) => {
    var {
        defineProperty: r11,
        getOwnPropertyDescriptor: x53,
        getOwnPropertyNames: y53
    } = Object, v53 = Object.prototype.hasOwnProperty, s11 = (A, Q) => r11(A, "name", {
        value: Q,
        configurable: !0
    }), k53 = (A, Q) => {
        for (var B in Q) r11(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, b53 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of y53(Q))
                if (!v53.call(A, Z) && Z !== B) r11(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = x53(Q, Z)) || G.enumerable
                })
        }
        return A
    }, f53 = (A) => b53(r11({}, "__esModule", {
        value: !0
    }), A), BwB = {};
    k53(BwB, {
        AlgorithmId: () => JwB,
        EndpointURLScheme: () => YwB,
        FieldPosition: () => XwB,
        HttpApiKeyAuthLocation: () => ZwB,
        HttpAuthLocation: () => GwB,
        IniSectionType: () => IwB,
        RequestHandlerProtocol: () => WwB,
        SMITHY_CONTEXT_KEY: () => d53,
        getDefaultClientConfiguration: () => u53,
        resolveDefaultRuntimeConfig: () => m53
    });
    KwB.exports = f53(BwB);
    var GwB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(GwB || {}),
        ZwB = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(ZwB || {}),
        YwB = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(YwB || {}),
        JwB = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(JwB || {}),
        h53 = s11((A) => {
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
        g53 = s11((A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        }, "resolveChecksumRuntimeConfig"),
        u53 = s11((A) => {
            return {
                ...h53(A)
            }
        }, "getDefaultClientConfiguration"),
        m53 = s11((A) => {
            return {
                ...g53(A)
            }
        }, "resolveDefaultRuntimeConfig"),
        XwB = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(XwB || {}),
        d53 = "__smithy_context",
        IwB = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(IwB || {}),
        WwB = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(WwB || {})
});
