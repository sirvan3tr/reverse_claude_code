var vT1 = U((xQ6) => {
    xQ6.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(xQ6.HttpAuthLocation || (xQ6.HttpAuthLocation = {}));
    xQ6.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(xQ6.HttpApiKeyAuthLocation || (xQ6.HttpApiKeyAuthLocation = {}));
    xQ6.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(xQ6.EndpointURLScheme || (xQ6.EndpointURLScheme = {}));
    xQ6.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(xQ6.AlgorithmId || (xQ6.AlgorithmId = {}));
    var _Q6 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => xQ6.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => xQ6.AlgorithmId.MD5,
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
        },
        jQ6 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        TQ6 = (A) => {
            return _Q6(A)
        },
        PQ6 = (A) => {
            return jQ6(A)
        };
    xQ6.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(xQ6.FieldPosition || (xQ6.FieldPosition = {}));
    var SQ6 = "__smithy_context";
    xQ6.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(xQ6.IniSectionType || (xQ6.IniSectionType = {}));
    xQ6.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(xQ6.RequestHandlerProtocol || (xQ6.RequestHandlerProtocol = {}));
    xQ6.SMITHY_CONTEXT_KEY = SQ6;
    xQ6.getDefaultClientConfiguration = TQ6;
    xQ6.resolveDefaultRuntimeConfig = PQ6
});
