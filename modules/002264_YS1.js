var YS1 = U((HG6) => {
    HG6.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(HG6.HttpAuthLocation || (HG6.HttpAuthLocation = {}));
    HG6.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(HG6.HttpApiKeyAuthLocation || (HG6.HttpApiKeyAuthLocation = {}));
    HG6.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(HG6.EndpointURLScheme || (HG6.EndpointURLScheme = {}));
    HG6.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(HG6.AlgorithmId || (HG6.AlgorithmId = {}));
    var XG6 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => HG6.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => HG6.AlgorithmId.MD5,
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
        IG6 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        WG6 = (A) => {
            return XG6(A)
        },
        KG6 = (A) => {
            return IG6(A)
        };
    HG6.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(HG6.FieldPosition || (HG6.FieldPosition = {}));
    var VG6 = "__smithy_context";
    HG6.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(HG6.IniSectionType || (HG6.IniSectionType = {}));
    HG6.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(HG6.RequestHandlerProtocol || (HG6.RequestHandlerProtocol = {}));
    HG6.SMITHY_CONTEXT_KEY = VG6;
    HG6.getDefaultClientConfiguration = WG6;
    HG6.resolveDefaultRuntimeConfig = KG6
});
