var K$Q = U((ie4) => {
    ie4.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(ie4.HttpAuthLocation || (ie4.HttpAuthLocation = {}));
    ie4.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(ie4.HttpApiKeyAuthLocation || (ie4.HttpApiKeyAuthLocation = {}));
    ie4.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(ie4.EndpointURLScheme || (ie4.EndpointURLScheme = {}));
    ie4.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(ie4.AlgorithmId || (ie4.AlgorithmId = {}));
    var me4 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => ie4.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => ie4.AlgorithmId.MD5,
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
        de4 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        pe4 = (A) => {
            return me4(A)
        },
        ce4 = (A) => {
            return de4(A)
        };
    ie4.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(ie4.FieldPosition || (ie4.FieldPosition = {}));
    var le4 = "__smithy_context";
    ie4.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(ie4.IniSectionType || (ie4.IniSectionType = {}));
    ie4.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(ie4.RequestHandlerProtocol || (ie4.RequestHandlerProtocol = {}));
    ie4.SMITHY_CONTEXT_KEY = le4;
    ie4.getDefaultClientConfiguration = pe4;
    ie4.resolveDefaultRuntimeConfig = ce4
});
