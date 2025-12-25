var dOA = U((d4) => {
    var PD3 = d4 && d4.__createBinding || (Object.create ? function(A, Q, B, G) {
            if (G === void 0) G = B;
            var Z = Object.getOwnPropertyDescriptor(Q, B);
            if (!Z || ("get" in Z ? !Q.__esModule : Z.writable || Z.configurable)) Z = {
                enumerable: !0,
                get: function() {
                    return Q[B]
                }
            };
            Object.defineProperty(A, G, Z)
        } : function(A, Q, B, G) {
            if (G === void 0) G = B;
            A[G] = Q[B]
        }),
        SD3 = d4 && d4.__exportStar || function(A, Q) {
            for (var B in A)
                if (B !== "default" && !Object.prototype.hasOwnProperty.call(Q, B)) PD3(Q, A, B)
        };
    Object.defineProperty(d4, "__esModule", {
        value: !0
    });
    d4.gcpResidencyCache = d4.METADATA_SERVER_DETECTION = d4.HEADERS = d4.HEADER_VALUE = d4.HEADER_NAME = d4.SECONDARY_HOST_ADDRESS = d4.HOST_ADDRESS = d4.BASE_PATH = void 0;
    d4.instance = fD3;
    d4.project = hD3;
    d4.universe = gD3;
    d4.bulk = uD3;
    d4.isAvailable = dD3;
    d4.resetIsAvailableCache = pD3;
    d4.getGCPResidency = ar1;
    d4.setGCPResidency = FjB;
    d4.requestTimeout = EjB;
    var ir1 = TT(),
        xD3 = o_B(),
        yD3 = dr1(),
        vD3 = HjB();
    d4.BASE_PATH = "/computeMetadata/v1";
    d4.HOST_ADDRESS = "http://169.254.169.254";
    d4.SECONDARY_HOST_ADDRESS = "http://metadata.google.internal.";
    d4.HEADER_NAME = "Metadata-Flavor";
    d4.HEADER_VALUE = "Google";
    d4.HEADERS = Object.freeze({
        [d4.HEADER_NAME]: d4.HEADER_VALUE
    });
    var DjB = vD3.log("gcp metadata");
    d4.METADATA_SERVER_DETECTION = Object.freeze({
        "assume-present": "don't try to ping the metadata server, but assume it's present",
        none: "don't try to ping the metadata server, but don't try to use it either",
        "bios-only": "treat the result of a BIOS probe as canonical (don't fall back to pinging)",
        "ping-only": "skip the BIOS probe, and go straight to pinging"
    });

    function nr1(A) {
        if (!A) A = process.env.GCE_METADATA_IP || process.env.GCE_METADATA_HOST || d4.HOST_ADDRESS;
        if (!/^https?:\/\//.test(A)) A = `http://${A}`;
        return new URL(d4.BASE_PATH, A).href
    }

    function kD3(A) {
        Object.keys(A).forEach((Q) => {
            switch (Q) {
                case "params":
                case "property":
                case "headers":
                    break;
                case "qs":
                    throw Error("'qs' is not a valid configuration option. Please use 'params' instead.");
                default:
                    throw Error(`'${Q}' is not a valid configuration option.`)
            }
        })
    }
    async function mOA(A, Q = {}, B = 3, G = !1) {
        let Z = "",
            Y = {},
            J = {};
        if (typeof A === "object") {
            let K = A;
            Z = K.metadataKey, Y = K.params || Y, J = K.headers || J, B = K.noResponseRetries || B, G = K.fastFail || G
        } else Z = A;
        if (typeof Q === "string") Z += `/${Q}`;
        else {
            if (kD3(Q), Q.property) Z += `/${Q.property}`;
            J = Q.headers || J, Y = Q.params || Y
        }
        let X = G ? bD3 : ir1.request,
            I = {
                url: `${nr1()}/${Z}`,
                headers: {
                    ...d4.HEADERS,
                    ...J
                },
                retryConfig: {
                    noResponseRetries: B
                },
                params: Y,
                responseType: "text",
                timeout: EjB()
            };
        DjB.info("instance request %j", I);
        let W = await X(I);
        if (DjB.info("instance metadata is %s", W.data), W.headers[d4.HEADER_NAME.toLowerCase()] !== d4.HEADER_VALUE) throw Error(`Invalid response from metadata service: incorrect ${d4.HEADER_NAME} header. Expected '${d4.HEADER_VALUE}', got ${W.headers[d4.HEADER_NAME.toLowerCase()]?`'${W.headers[d4.HEADER_NAME.toLowerCase()]}'`:"no header"}`);
        if (typeof W.data === "string") try {
            return xD3.parse(W.data)
        } catch (K) {}
        return W.data
    }
    async function bD3(A) {
        var Q;
        let B = {
                ...A,
                url: (Q = A.url) === null || Q === void 0 ? void 0 : Q.toString().replace(nr1(), nr1(d4.SECONDARY_HOST_ADDRESS))
            },
            G = !1,
            Z = (0, ir1.request)(A).then((J) => {
                return G = !0, J
            }).catch((J) => {
                if (G) return Y;
                else throw G = !0, J
            }),
            Y = (0, ir1.request)(B).then((J) => {
                return G = !0, J
            }).catch((J) => {
                if (G) return Z;
                else throw G = !0, J
            });
        return Promise.race([Z, Y])
    }

    function fD3(A) {
        return mOA("instance", A)
    }

    function hD3(A) {
        return mOA("project", A)
    }

    function gD3(A) {
        return mOA("universe", A)
    }
    async function uD3(A) {
        let Q = {};
        return await Promise.all(A.map((B) => {
            return (async () => {
                let G = await mOA(B),
                    Z = B.metadataKey;
                Q[Z] = G
            })()
        })), Q
    }

    function mD3() {
        return process.env.DETECT_GCP_RETRIES ? Number(process.env.DETECT_GCP_RETRIES) : 0
    }
    var VQ1;
    async function dD3() {
        if (process.env.METADATA_SERVER_DETECTION) {
            let A = process.env.METADATA_SERVER_DETECTION.trim().toLocaleLowerCase();
            if (!(A in d4.METADATA_SERVER_DETECTION)) throw RangeError(`Unknown \`METADATA_SERVER_DETECTION\` env variable. Got \`${A}\`, but it should be \`${Object.keys(d4.METADATA_SERVER_DETECTION).join("`, `")}\`, or unset`);
            switch (A) {
                case "assume-present":
                    return !0;
                case "none":
                    return !1;
                case "bios-only":
                    return ar1();
                case "ping-only":
            }
        }
        try {
            if (VQ1 === void 0) VQ1 = mOA("instance", void 0, mD3(), !(process.env.GCE_METADATA_IP || process.env.GCE_METADATA_HOST));
            return await VQ1, !0
        } catch (A) {
            let Q = A;
            if (process.env.DEBUG_AUTH) console.info(Q);
            if (Q.type === "request-timeout") return !1;
            if (Q.response && Q.response.status === 404) return !1;
            else {
                if (!(Q.response && Q.response.status === 404) && (!Q.code || !["EHOSTDOWN", "EHOSTUNREACH", "ENETUNREACH", "ENOENT", "ENOTFOUND", "ECONNREFUSED"].includes(Q.code))) {
                    let B = "UNKNOWN";
                    if (Q.code) B = Q.code;
                    process.emitWarning(`received unexpected error = ${Q.message} code = ${B}`, "MetadataLookupWarning")
                }
                return !1
            }
        }
    }

    function pD3() {
        VQ1 = void 0
    }
    d4.gcpResidencyCache = null;

    function ar1() {
        if (d4.gcpResidencyCache === null) FjB();
        return d4.gcpResidencyCache
    }

    function FjB(A = null) {
        d4.gcpResidencyCache = A !== null ? A : (0, yD3.detectGCPResidency)()
    }

    function EjB() {
        return ar1() ? 0 : 3000
    }
    SD3(dr1(), d4)
});
