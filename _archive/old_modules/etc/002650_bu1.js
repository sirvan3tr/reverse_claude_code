var bu1 = U((nU8) => {
    nU8.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(nU8.HttpAuthLocation || (nU8.HttpAuthLocation = {}));
    nU8.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(nU8.HttpApiKeyAuthLocation || (nU8.HttpApiKeyAuthLocation = {}));
    nU8.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(nU8.EndpointURLScheme || (nU8.EndpointURLScheme = {}));
    nU8.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(nU8.AlgorithmId || (nU8.AlgorithmId = {}));
    var dU8 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => nU8.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => nU8.AlgorithmId.MD5,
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
        pU8 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        cU8 = (A) => {
            return dU8(A)
        },
        lU8 = (A) => {
            return pU8(A)
        };
    nU8.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(nU8.FieldPosition || (nU8.FieldPosition = {}));
    var iU8 = "__smithy_context";
    nU8.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(nU8.IniSectionType || (nU8.IniSectionType = {}));
    nU8.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(nU8.RequestHandlerProtocol || (nU8.RequestHandlerProtocol = {}));
    nU8.SMITHY_CONTEXT_KEY = iU8;
    nU8.getDefaultClientConfiguration = cU8;
    nU8.resolveDefaultRuntimeConfig = lU8
});
