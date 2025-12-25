var Lj = U((dA6) => {
    var x$Q = P$Q(),
        S$Q = dO(),
        PA6 = bG(),
        nlA = TE(),
        SA6 = CR1(),
        xA6 = async (A) => {
            let Q = A?.Bucket || "";
            if (typeof A.Bucket === "string") A.Bucket = Q.replace(/#/g, encodeURIComponent("#")).replace(/\?/g, encodeURIComponent("?"));
            if (fA6(Q)) {
                if (A.ForcePathStyle === !0) throw Error("Path-style addressing cannot be used with ARN buckets")
            } else if (!bA6(Q) || Q.indexOf(".") !== -1 && !String(A.Endpoint).startsWith("http:") || Q.toLowerCase() !== Q || Q.length < 3) A.ForcePathStyle = !0;
            if (A.DisableMultiRegionAccessPoints) A.disableMultiRegionAccessPoints = !0, A.DisableMRAP = !0;
            return A
        }, yA6 = /^[a-z0-9][a-z0-9\.\-]{1,61}[a-z0-9]$/, vA6 = /(\d+\.){3}\d+/, kA6 = /\.\./, bA6 = (A) => yA6.test(A) && !vA6.test(A) && !kA6.test(A), fA6 = (A) => {
            let [Q, B, G, , , Z] = A.split(":"), Y = Q === "arn" && A.split(":").length >= 6, J = Boolean(Y && B && G && Z);
            if (Y && !J) throw Error(`Invalid ARN: ${A} was an invalid ARN.`);
            return J
        }, hA6 = (A, Q, B) => {
            let G = async () => {
                let Z = B[A] ?? B[Q];
                if (typeof Z === "function") return Z();
                return Z
            };
            if (A === "credentialScope" || Q === "CredentialScope") return async () => {
                let Z = typeof B.credentials === "function" ? await B.credentials() : B.credentials;
                return Z?.credentialScope ?? Z?.CredentialScope
            };
            if (A === "accountId" || Q === "AccountId") return async () => {
                let Z = typeof B.credentials === "function" ? await B.credentials() : B.credentials;
                return Z?.accountId ?? Z?.AccountId
            };
            if (A === "endpoint" || Q === "endpoint") return async () => {
                if (B.isCustomEndpoint === !1) return;
                let Z = await G();
                if (Z && typeof Z === "object") {
                    if ("url" in Z) return Z.url.href;
                    if ("hostname" in Z) {
                        let {
                            protocol: Y,
                            hostname: J,
                            port: X,
                            path: I
                        } = Z;
                        return `${Y}//${J}${X?":"+X:""}${I}`
                    }
                }
                return Z
            };
            return G
        }, JT1 = (A) => {
            if (typeof A === "object") {
                if ("url" in A) return S$Q.parseUrl(A.url);
                return A
            }
            return S$Q.parseUrl(A)
        }, y$Q = async (A, Q, B, G) => {
            if (!B.isCustomEndpoint) {
                let J;
                if (B.serviceConfiguredEndpoint) J = await B.serviceConfiguredEndpoint();
                else J = await x$Q.getEndpointFromConfig(B.serviceId);
                if (J) B.endpoint = () => Promise.resolve(JT1(J)), B.isCustomEndpoint = !0
            }
            let Z = await v$Q(A, Q, B);
            if (typeof B.endpointProvider !== "function") throw Error("config.endpointProvider is not set.");
            return B.endpointProvider(Z, G)
        }, v$Q = async (A, Q, B) => {
            let G = {},
                Z = Q?.getEndpointParameterInstructions?.() || {};
            for (let [Y, J] of Object.entries(Z)) switch (J.type) {
                case "staticContextParams":
                    G[Y] = J.value;
                    break;
                case "contextParams":
                    G[Y] = A[J.name];
                    break;
                case "clientContextParams":
                case "builtInParams":
                    G[Y] = await hA6(J.name, Y, B)();
                    break;
                case "operationContextParams":
                    G[Y] = J.get(A);
                    break;
                default:
                    throw Error("Unrecognized endpoint parameter instruction: " + JSON.stringify(J))
            }
            if (Object.keys(Z).length === 0) Object.assign(G, B);
            if (String(B.serviceId).toLowerCase() === "s3") await xA6(G);
            return G
        }, k$Q = ({
            config: A,
            instructions: Q
        }) => {
            return (B, G) => async (Z) => {
                if (A.isCustomEndpoint) PA6.setFeature(G, "ENDPOINT_OVERRIDE", "N");
                let Y = await y$Q(Z.input, {
                    getEndpointParameterInstructions() {
                        return Q
                    }
                }, {
                    ...A
                }, G);
                G.endpointV2 = Y, G.authSchemes = Y.properties?.authSchemes;
                let J = G.authSchemes?.[0];
                if (J) {
                    G.signing_region = J.signingRegion, G.signing_service = J.signingName;
                    let I = nlA.getSmithyContext(G)?.selectedHttpAuthScheme?.httpAuthOption;
                    if (I) I.signingProperties = Object.assign(I.signingProperties || {}, {
                        signing_region: J.signingRegion,
                        signingRegion: J.signingRegion,
                        signing_service: J.signingName,
                        signingName: J.signingName,
                        signingRegionSet: J.signingRegionSet
                    }, J.properties)
                }
                return B({
                    ...Z
                })
            }
        }, b$Q = {
            step: "serialize",
            tags: ["ENDPOINT_PARAMETERS", "ENDPOINT_V2", "ENDPOINT"],
            name: "endpointV2Middleware",
            override: !0,
            relation: "before",
            toMiddleware: SA6.serializerMiddlewareOption.name
        }, gA6 = (A, Q) => ({
            applyToStack: (B) => {
                B.addRelativeTo(k$Q({
                    config: A,
                    instructions: Q
                }), b$Q)
            }
        }), uA6 = (A) => {
            let Q = A.tls ?? !0,
                {
                    endpoint: B,
                    useDualstackEndpoint: G,
                    useFipsEndpoint: Z
                } = A,
                Y = B != null ? async () => JT1(await nlA.normalizeProvider(B)()): void 0, X = Object.assign(A, {
                    endpoint: Y,
                    tls: Q,
                    isCustomEndpoint: !!B,
                    useDualstackEndpoint: nlA.normalizeProvider(G ?? !1),
                    useFipsEndpoint: nlA.normalizeProvider(Z ?? !1)
                }), I = void 0;
            return X.serviceConfiguredEndpoint = async () => {
                if (A.serviceId && !I) I = x$Q.getEndpointFromConfig(A.serviceId);
                return I
            }, X
        }, mA6 = (A) => {
            let {
                endpoint: Q
            } = A;
            if (Q === void 0) A.endpoint = async () => {
                throw Error("@smithy/middleware-endpoint: (default endpointRuleSet) endpoint is not set - you must configure an endpoint.")
            };
            return A
        };
    dA6.endpointMiddleware = k$Q;
    dA6.endpointMiddlewareOptions = b$Q;
    dA6.getEndpointFromInstructions = y$Q;
    dA6.getEndpointPlugin = gA6;
    dA6.resolveEndpointConfig = uA6;
    dA6.resolveEndpointRequiredConfig = mA6;
    dA6.resolveParams = v$Q;
    dA6.toEndpointV1 = JT1
});
