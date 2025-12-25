var DEQ = U((Pl4) => {
    Pl4.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(Pl4.HttpAuthLocation || (Pl4.HttpAuthLocation = {}));
    Pl4.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(Pl4.HttpApiKeyAuthLocation || (Pl4.HttpApiKeyAuthLocation = {}));
    Pl4.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(Pl4.EndpointURLScheme || (Pl4.EndpointURLScheme = {}));
    Pl4.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(Pl4.AlgorithmId || (Pl4.AlgorithmId = {}));
    var Ml4 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => Pl4.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => Pl4.AlgorithmId.MD5,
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
        Rl4 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        _l4 = (A) => {
            return Ml4(A)
        },
        jl4 = (A) => {
            return Rl4(A)
        };
    Pl4.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(Pl4.FieldPosition || (Pl4.FieldPosition = {}));
    var Tl4 = "__smithy_context";
    Pl4.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(Pl4.IniSectionType || (Pl4.IniSectionType = {}));
    Pl4.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(Pl4.RequestHandlerProtocol || (Pl4.RequestHandlerProtocol = {}));
    Pl4.SMITHY_CONTEXT_KEY = Tl4;
    Pl4.getDefaultClientConfiguration = _l4;
    Pl4.resolveDefaultRuntimeConfig = jl4
});
