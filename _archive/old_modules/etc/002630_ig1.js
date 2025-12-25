var ig1 = U((IF8) => {
    IF8.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(IF8.HttpAuthLocation || (IF8.HttpAuthLocation = {}));
    IF8.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(IF8.HttpApiKeyAuthLocation || (IF8.HttpApiKeyAuthLocation = {}));
    IF8.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(IF8.EndpointURLScheme || (IF8.EndpointURLScheme = {}));
    IF8.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(IF8.AlgorithmId || (IF8.AlgorithmId = {}));
    var GF8 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => IF8.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => IF8.AlgorithmId.MD5,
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
        ZF8 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        YF8 = (A) => {
            return GF8(A)
        },
        JF8 = (A) => {
            return ZF8(A)
        };
    IF8.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(IF8.FieldPosition || (IF8.FieldPosition = {}));
    var XF8 = "__smithy_context";
    IF8.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(IF8.IniSectionType || (IF8.IniSectionType = {}));
    IF8.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(IF8.RequestHandlerProtocol || (IF8.RequestHandlerProtocol = {}));
    IF8.SMITHY_CONTEXT_KEY = XF8;
    IF8.getDefaultClientConfiguration = YF8;
    IF8.resolveDefaultRuntimeConfig = JF8
});
