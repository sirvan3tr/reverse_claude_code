var dwQ = U((_46) => {
    var VP1 = OlA(),
        Fl = bG(),
        xwQ = KK(),
        $46 = OU(),
        ywQ = t_1(),
        vwQ = (A) => VP1.HttpResponse.isInstance(A) ? A.headers?.date ?? A.headers?.Date : void 0,
        HP1 = (A) => new Date(Date.now() + A),
        U46 = (A, Q) => Math.abs(HP1(Q).getTime() - A) >= 300000,
        kwQ = (A, Q) => {
            let B = Date.parse(A);
            if (U46(B, Q)) return B - Date.now();
            return Q
        },
        XUA = (A, Q) => {
            if (!Q) throw Error(`Property \`${A}\` is not resolved for AWS SDK SigV4Auth`);
            return Q
        },
        DP1 = async (A) => {
            let Q = XUA("context", A.context),
                B = XUA("config", A.config),
                G = Q.endpointV2?.properties?.authSchemes?.[0],
                Y = await XUA("signer", B.signer)(G),
                J = A?.signingRegion,
                X = A?.signingRegionSet,
                I = A?.signingName;
            return {
                config: B,
                signer: Y,
                signingRegion: J,
                signingRegionSet: X,
                signingName: I
            }
        };
    class BiA {
        async sign(A, Q, B) {
            if (!VP1.HttpRequest.isInstance(A)) throw Error("The request is not an instance of `HttpRequest` and cannot be signed");
            let G = await DP1(B),
                {
                    config: Z,
                    signer: Y
                } = G,
                {
                    signingRegion: J,
                    signingName: X
                } = G,
                I = B.context;
            if (I?.authSchemes?.length ?? !1) {
                let [K, V] = I.authSchemes;
                if (K?.name === "sigv4a" && V?.name === "sigv4") J = V?.signingRegion ?? J, X = V?.signingName ?? X
            }
            return await Y.sign(A, {
                signingDate: HP1(Z.systemClockOffset),
                signingRegion: J,
                signingService: X
            })
        }
        errorHandler(A) {
            return (Q) => {
                let B = Q.ServerTime ?? vwQ(Q.$response);
                if (B) {
                    let G = XUA("config", A.config),
                        Z = G.systemClockOffset;
                    if (G.systemClockOffset = kwQ(B, G.systemClockOffset), G.systemClockOffset !== Z && Q.$metadata) Q.$metadata.clockSkewCorrected = !0
                }
                throw Q
            }
        }
        successHandler(A, Q) {
            let B = vwQ(A);
            if (B) {
                let G = XUA("config", Q.config);
                G.systemClockOffset = kwQ(B, G.systemClockOffset)
            }
        }
    }
    var w46 = BiA;
    class gwQ extends BiA {
        async sign(A, Q, B) {
            if (!VP1.HttpRequest.isInstance(A)) throw Error("The request is not an instance of `HttpRequest` and cannot be signed");
            let {
                config: G,
                signer: Z,
                signingRegion: Y,
                signingRegionSet: J,
                signingName: X
            } = await DP1(B), W = (await G.sigv4aSigningRegionSet?.() ?? J ?? [Y]).join(",");
            return await Z.sign(A, {
                signingDate: HP1(G.systemClockOffset),
                signingRegion: W,
                signingService: X
            })
        }
    }
    var bwQ = (A) => typeof A === "string" && A.length > 0 ? A.split(",").map((Q) => Q.trim()) : [],
        uwQ = (A) => `AWS_BEARER_TOKEN_${A.replace(/[\s-]/g,"_").toUpperCase()}`,
        fwQ = "AWS_AUTH_SCHEME_PREFERENCE",
        hwQ = "auth_scheme_preference",
        q46 = {
            environmentVariableSelector: (A, Q) => {
                if (Q?.signingName) {
                    if (uwQ(Q.signingName) in A) return ["httpBearerAuth"]
                }
                if (!(fwQ in A)) return;
                return bwQ(A[fwQ])
            },
            configFileSelector: (A) => {
                if (!(hwQ in A)) return;
                return bwQ(A[hwQ])
            },
            default: []
        },
        N46 = (A) => {
            return A.sigv4aSigningRegionSet = Fl.normalizeProvider(A.sigv4aSigningRegionSet), A
        },
        L46 = {
            environmentVariableSelector(A) {
                if (A.AWS_SIGV4A_SIGNING_REGION_SET) return A.AWS_SIGV4A_SIGNING_REGION_SET.split(",").map((Q) => Q.trim());
                throw new xwQ.ProviderError("AWS_SIGV4A_SIGNING_REGION_SET not set in env.", {
                    tryNextLink: !0
                })
            },
            configFileSelector(A) {
                if (A.sigv4a_signing_region_set) return (A.sigv4a_signing_region_set ?? "").split(",").map((Q) => Q.trim());
                throw new xwQ.ProviderError("sigv4a_signing_region_set not set in profile.", {
                    tryNextLink: !0
                })
            },
            default: void 0
        },
        mwQ = (A) => {
            let Q = A.credentials,
                B = !!A.credentials,
                G = void 0;
            Object.defineProperty(A, "credentials", {
                set(W) {
                    if (W && W !== Q && W !== G) B = !0;
                    Q = W;
                    let K = M46(A, {
                            credentials: Q,
                            credentialDefaultProvider: A.credentialDefaultProvider
                        }),
                        V = R46(A, K);
                    if (B && !V.attributed) G = async (H) => V(H).then((D) => $46.setCredentialFeature(D, "CREDENTIALS_CODE", "e")), G.memoized = V.memoized, G.configBound = V.configBound, G.attributed = !0;
                    else G = V
                },
                get() {
                    return G
                },
                enumerable: !0,
                configurable: !0
            }), A.credentials = Q;
            let {
                signingEscapePath: Z = !0,
                systemClockOffset: Y = A.systemClockOffset || 0,
                sha256: J
            } = A, X;
            if (A.signer) X = Fl.normalizeProvider(A.signer);
            else if (A.regionInfoProvider) X = () => Fl.normalizeProvider(A.region)().then(async (W) => [await A.regionInfoProvider(W, {
                useFipsEndpoint: await A.useFipsEndpoint(),
                useDualstackEndpoint: await A.useDualstackEndpoint()
            }) || {}, W]).then(([W, K]) => {
                let {
                    signingRegion: V,
                    signingService: H
                } = W;
                A.signingRegion = A.signingRegion || V || K, A.signingName = A.signingName || H || A.serviceId;
                let D = {
                    ...A,
                    credentials: A.credentials,
                    region: A.signingRegion,
                    service: A.signingName,
                    sha256: J,
                    uriEscapePath: Z
                };
                return new(A.signerConstructor || ywQ.SignatureV4)(D)
            });
            else X = async (W) => {
                W = Object.assign({}, {
                    name: "sigv4",
                    signingName: A.signingName || A.defaultSigningName,
                    signingRegion: await Fl.normalizeProvider(A.region)(),
                    properties: {}
                }, W);
                let {
                    signingRegion: K,
                    signingName: V
                } = W;
                A.signingRegion = A.signingRegion || K, A.signingName = A.signingName || V || A.serviceId;
                let H = {
                    ...A,
                    credentials: A.credentials,
                    region: A.signingRegion,
                    service: A.signingName,
                    sha256: J,
                    uriEscapePath: Z
                };
                return new(A.signerConstructor || ywQ.SignatureV4)(H)
            };
            return Object.assign(A, {
                systemClockOffset: Y,
                signingEscapePath: Z,
                signer: X
            })
        },
        O46 = mwQ;

    function M46(A, {
        credentials: Q,
        credentialDefaultProvider: B
    }) {
        let G;
        if (Q)
            if (!Q?.memoized) G = Fl.memoizeIdentityProvider(Q, Fl.isIdentityExpired, Fl.doesIdentityRequireRefresh);
            else G = Q;
        else if (B) G = Fl.normalizeProvider(B(Object.assign({}, A, {
            parentClientConfig: A
        })));
        else G = async () => {
            throw Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.")
        };
        return G.memoized = !0, G
    }

    function R46(A, Q) {
        if (Q.configBound) return Q;
        let B = async (G) => Q({
            ...G,
            callerClientConfig: A
        });
        return B.memoized = Q.memoized, B.configBound = !0, B
    }
    _46.AWSSDKSigV4Signer = w46;
    _46.AwsSdkSigV4ASigner = gwQ;
    _46.AwsSdkSigV4Signer = BiA;
    _46.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS = q46;
    _46.NODE_SIGV4A_CONFIG_OPTIONS = L46;
    _46.getBearerTokenEnvKey = uwQ;
    _46.resolveAWSSDKSigV4Config = O46;
    _46.resolveAwsSdkSigV4AConfig = N46;
    _46.resolveAwsSdkSigV4Config = mwQ;
    _46.validateSigningProperties = DP1
});
