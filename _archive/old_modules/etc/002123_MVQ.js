var MVQ = U((ob4) => {
    ob4.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(ob4.HttpAuthLocation || (ob4.HttpAuthLocation = {}));
    ob4.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(ob4.HttpApiKeyAuthLocation || (ob4.HttpApiKeyAuthLocation = {}));
    ob4.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(ob4.EndpointURLScheme || (ob4.EndpointURLScheme = {}));
    ob4.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(ob4.AlgorithmId || (ob4.AlgorithmId = {}));
    var cb4 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => ob4.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => ob4.AlgorithmId.MD5,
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
        lb4 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        ib4 = (A) => {
            return cb4(A)
        },
        nb4 = (A) => {
            return lb4(A)
        };
    ob4.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(ob4.FieldPosition || (ob4.FieldPosition = {}));
    var ab4 = "__smithy_context";
    ob4.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(ob4.IniSectionType || (ob4.IniSectionType = {}));
    ob4.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(ob4.RequestHandlerProtocol || (ob4.RequestHandlerProtocol = {}));
    ob4.SMITHY_CONTEXT_KEY = ab4;
    ob4.getDefaultClientConfiguration = ib4;
    ob4.resolveDefaultRuntimeConfig = nb4
});
