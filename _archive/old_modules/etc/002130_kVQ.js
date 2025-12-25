var kVQ = U((af4) => {
    af4.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(af4.HttpAuthLocation || (af4.HttpAuthLocation = {}));
    af4.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(af4.HttpApiKeyAuthLocation || (af4.HttpApiKeyAuthLocation = {}));
    af4.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(af4.EndpointURLScheme || (af4.EndpointURLScheme = {}));
    af4.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(af4.AlgorithmId || (af4.AlgorithmId = {}));
    var pf4 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => af4.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => af4.AlgorithmId.MD5,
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
        cf4 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        lf4 = (A) => {
            return pf4(A)
        },
        if4 = (A) => {
            return cf4(A)
        };
    af4.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(af4.FieldPosition || (af4.FieldPosition = {}));
    var nf4 = "__smithy_context";
    af4.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(af4.IniSectionType || (af4.IniSectionType = {}));
    af4.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(af4.RequestHandlerProtocol || (af4.RequestHandlerProtocol = {}));
    af4.SMITHY_CONTEXT_KEY = nf4;
    af4.getDefaultClientConfiguration = lf4;
    af4.resolveDefaultRuntimeConfig = if4
});
