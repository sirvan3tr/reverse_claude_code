var BP1 = U((d26) => {
    d26.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(d26.HttpAuthLocation || (d26.HttpAuthLocation = {}));
    d26.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(d26.HttpApiKeyAuthLocation || (d26.HttpApiKeyAuthLocation = {}));
    d26.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(d26.EndpointURLScheme || (d26.EndpointURLScheme = {}));
    d26.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(d26.AlgorithmId || (d26.AlgorithmId = {}));
    var f26 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => d26.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => d26.AlgorithmId.MD5,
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
        h26 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        g26 = (A) => {
            return f26(A)
        },
        u26 = (A) => {
            return h26(A)
        };
    d26.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(d26.FieldPosition || (d26.FieldPosition = {}));
    var m26 = "__smithy_context";
    d26.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(d26.IniSectionType || (d26.IniSectionType = {}));
    d26.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(d26.RequestHandlerProtocol || (d26.RequestHandlerProtocol = {}));
    d26.SMITHY_CONTEXT_KEY = m26;
    d26.getDefaultClientConfiguration = g26;
    d26.resolveDefaultRuntimeConfig = u26
});
