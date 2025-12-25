var FVQ = U((Hb4) => {
    Hb4.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(Hb4.HttpAuthLocation || (Hb4.HttpAuthLocation = {}));
    Hb4.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(Hb4.HttpApiKeyAuthLocation || (Hb4.HttpApiKeyAuthLocation = {}));
    Hb4.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(Hb4.EndpointURLScheme || (Hb4.EndpointURLScheme = {}));
    Hb4.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(Hb4.AlgorithmId || (Hb4.AlgorithmId = {}));
    var Xb4 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => Hb4.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => Hb4.AlgorithmId.MD5,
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
        Ib4 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        Wb4 = (A) => {
            return Xb4(A)
        },
        Kb4 = (A) => {
            return Ib4(A)
        };
    Hb4.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(Hb4.FieldPosition || (Hb4.FieldPosition = {}));
    var Vb4 = "__smithy_context";
    Hb4.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(Hb4.IniSectionType || (Hb4.IniSectionType = {}));
    Hb4.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(Hb4.RequestHandlerProtocol || (Hb4.RequestHandlerProtocol = {}));
    Hb4.SMITHY_CONTEXT_KEY = Vb4;
    Hb4.getDefaultClientConfiguration = Wb4;
    Hb4.resolveDefaultRuntimeConfig = Kb4
});
