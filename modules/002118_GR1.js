var GR1 = U((Mf4) => {
    Mf4.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(Mf4.HttpAuthLocation || (Mf4.HttpAuthLocation = {}));
    Mf4.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(Mf4.HttpApiKeyAuthLocation || (Mf4.HttpApiKeyAuthLocation = {}));
    Mf4.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(Mf4.EndpointURLScheme || (Mf4.EndpointURLScheme = {}));
    Mf4.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(Mf4.AlgorithmId || (Mf4.AlgorithmId = {}));
    var wf4 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => Mf4.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => Mf4.AlgorithmId.MD5,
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
        qf4 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        Nf4 = (A) => {
            return wf4(A)
        },
        Lf4 = (A) => {
            return qf4(A)
        };
    Mf4.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(Mf4.FieldPosition || (Mf4.FieldPosition = {}));
    var Of4 = "__smithy_context";
    Mf4.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(Mf4.IniSectionType || (Mf4.IniSectionType = {}));
    Mf4.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(Mf4.RequestHandlerProtocol || (Mf4.RequestHandlerProtocol = {}));
    Mf4.SMITHY_CONTEXT_KEY = Of4;
    Mf4.getDefaultClientConfiguration = Nf4;
    Mf4.resolveDefaultRuntimeConfig = Lf4
});
