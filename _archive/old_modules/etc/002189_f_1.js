var f_1 = U((An4) => {
    An4.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(An4.HttpAuthLocation || (An4.HttpAuthLocation = {}));
    An4.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(An4.HttpApiKeyAuthLocation || (An4.HttpApiKeyAuthLocation = {}));
    An4.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(An4.EndpointURLScheme || (An4.EndpointURLScheme = {}));
    An4.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(An4.AlgorithmId || (An4.AlgorithmId = {}));
    var oi4 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => An4.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => An4.AlgorithmId.MD5,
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
        ri4 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        si4 = (A) => {
            return oi4(A)
        },
        ti4 = (A) => {
            return ri4(A)
        };
    An4.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(An4.FieldPosition || (An4.FieldPosition = {}));
    var ei4 = "__smithy_context";
    An4.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(An4.IniSectionType || (An4.IniSectionType = {}));
    An4.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(An4.RequestHandlerProtocol || (An4.RequestHandlerProtocol = {}));
    An4.SMITHY_CONTEXT_KEY = ei4;
    An4.getDefaultClientConfiguration = si4;
    An4.resolveDefaultRuntimeConfig = ti4
});
