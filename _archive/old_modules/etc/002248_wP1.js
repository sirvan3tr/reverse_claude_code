var wP1 = U((p46) => {
    p46.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(p46.HttpAuthLocation || (p46.HttpAuthLocation = {}));
    p46.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(p46.HttpApiKeyAuthLocation || (p46.HttpApiKeyAuthLocation = {}));
    p46.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(p46.EndpointURLScheme || (p46.EndpointURLScheme = {}));
    p46.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(p46.AlgorithmId || (p46.AlgorithmId = {}));
    var h46 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => p46.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => p46.AlgorithmId.MD5,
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
        g46 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        u46 = (A) => {
            return h46(A)
        },
        m46 = (A) => {
            return g46(A)
        };
    p46.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(p46.FieldPosition || (p46.FieldPosition = {}));
    var d46 = "__smithy_context";
    p46.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(p46.IniSectionType || (p46.IniSectionType = {}));
    p46.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(p46.RequestHandlerProtocol || (p46.RequestHandlerProtocol = {}));
    p46.SMITHY_CONTEXT_KEY = d46;
    p46.getDefaultClientConfiguration = u46;
    p46.resolveDefaultRuntimeConfig = m46
});
