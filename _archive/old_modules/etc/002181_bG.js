var bG = U((HEQ) => {
    var UlA = GR1(),
        AEQ = TE(),
        mc4 = CR1(),
        H_1 = L$A(),
        dc4 = LU(),
        pc4 = (A) => A[UlA.SMITHY_CONTEXT_KEY] || (A[UlA.SMITHY_CONTEXT_KEY] = {}),
        cc4 = (A, Q) => {
            if (!Q || Q.length === 0) return A;
            let B = [];
            for (let G of Q)
                for (let Z of A)
                    if (Z.schemeId.split("#")[1] === G) B.push(Z);
            for (let G of A)
                if (!B.find(({
                        schemeId: Z
                    }) => Z === G.schemeId)) B.push(G);
            return B
        };

    function lc4(A) {
        let Q = new Map;
        for (let B of A) Q.set(B.schemeId, B);
        return Q
    }
    var D_1 = (A, Q) => (B, G) => async (Z) => {
        let Y = A.httpAuthSchemeProvider(await Q.httpAuthSchemeParametersProvider(A, G, Z.input)),
            J = A.authSchemePreference ? await A.authSchemePreference() : [],
            X = cc4(Y, J),
            I = lc4(A.httpAuthSchemes),
            W = AEQ.getSmithyContext(G),
            K = [];
        for (let V of X) {
            let H = I.get(V.schemeId);
            if (!H) {
                K.push(`HttpAuthScheme \`${V.schemeId}\` was not enabled for this service.`);
                continue
            }
            let D = H.identityProvider(await Q.identityProviderConfigProvider(A));
            if (!D) {
                K.push(`HttpAuthScheme \`${V.schemeId}\` did not have an IdentityProvider configured.`);
                continue
            }
            let {
                identityProperties: F = {},
                signingProperties: E = {}
            } = V.propertiesExtractor?.(A, G) || {};
            V.identityProperties = Object.assign(V.identityProperties || {}, F), V.signingProperties = Object.assign(V.signingProperties || {}, E), W.selectedHttpAuthScheme = {
                httpAuthOption: V,
                identity: await D(V.identityProperties),
                signer: H.signer
            };
            break
        }
        if (!W.selectedHttpAuthScheme) throw Error(K.join(`
`));
        return B(Z)
    }, QEQ = {
        step: "serialize",
        tags: ["HTTP_AUTH_SCHEME"],
        name: "httpAuthSchemeMiddleware",
        override: !0,
        relation: "before",
        toMiddleware: "endpointV2Middleware"
    }, ic4 = (A, {
        httpAuthSchemeParametersProvider: Q,
        identityProviderConfigProvider: B
    }) => ({
        applyToStack: (G) => {
            G.addRelativeTo(D_1(A, {
                httpAuthSchemeParametersProvider: Q,
                identityProviderConfigProvider: B
            }), QEQ)
        }
    }), BEQ = {
        step: "serialize",
        tags: ["HTTP_AUTH_SCHEME"],
        name: "httpAuthSchemeMiddleware",
        override: !0,
        relation: "before",
        toMiddleware: mc4.serializerMiddlewareOption.name
    }, nc4 = (A, {
        httpAuthSchemeParametersProvider: Q,
        identityProviderConfigProvider: B
    }) => ({
        applyToStack: (G) => {
            G.addRelativeTo(D_1(A, {
                httpAuthSchemeParametersProvider: Q,
                identityProviderConfigProvider: B
            }), BEQ)
        }
    }), ac4 = (A) => (Q) => {
        throw Q
    }, oc4 = (A, Q) => {}, GEQ = (A) => (Q, B) => async (G) => {
        if (!H_1.HttpRequest.isInstance(G.request)) return Q(G);
        let Y = AEQ.getSmithyContext(B).selectedHttpAuthScheme;
        if (!Y) throw Error("No HttpAuthScheme was selected: unable to sign request");
        let {
            httpAuthOption: {
                signingProperties: J = {}
            },
            identity: X,
            signer: I
        } = Y, W = await Q({
            ...G,
            request: await I.sign(G.request, X, J)
        }).catch((I.errorHandler || ac4)(J));
        return (I.successHandler || oc4)(W.response, J), W
    }, ZEQ = {
        step: "finalizeRequest",
        tags: ["HTTP_SIGNING"],
        name: "httpSigningMiddleware",
        aliases: ["apiKeyMiddleware", "tokenMiddleware", "awsAuthMiddleware"],
        override: !0,
        relation: "after",
        toMiddleware: "retryMiddleware"
    }, rc4 = (A) => ({
        applyToStack: (Q) => {
            Q.addRelativeTo(GEQ(), ZEQ)
        }
    }), sc4 = (A) => {
        if (typeof A === "function") return A;
        let Q = Promise.resolve(A);
        return () => Q
    }, tc4 = async (A, Q, B, G = (Y) => Y, ...Z) => {
        let Y = new A(B);
        return Y = G(Y) ?? Y, await Q.send(Y, ...Z)
    };

    function ec4(A, Q, B, G, Z) {
        return async function*(J, X, ...I) {
            let W = X,
                K = J.startingToken ?? W[B],
                V = !0,
                H;
            while (V) {
                if (W[B] = K, Z) W[Z] = W[Z] ?? J.pageSize;
                if (J.client instanceof A) H = await tc4(Q, J.client, X, J.withCommand, ...I);
                else throw Error(`Invalid client, expected instance of ${A.name}`);
                yield H;
                let D = K;
                K = Al4(H, G), V = !!(K && (!J.stopOnSameToken || K !== D))
            }
            return
        }
    }
    var Al4 = (A, Q) => {
        let B = A,
            G = Q.split(".");
        for (let Z of G) {
            if (!B || typeof B !== "object") return;
            B = B[Z]
        }
        return B
    };

    function Ql4(A, Q, B) {
        if (!A.__smithy_context) A.__smithy_context = {
            features: {}
        };
        else if (!A.__smithy_context.features) A.__smithy_context.features = {};
        A.__smithy_context.features[Q] = B
    }
    class YEQ {
        authSchemes = new Map;
        constructor(A) {
            for (let [Q, B] of Object.entries(A))
                if (B !== void 0) this.authSchemes.set(Q, B)
        }
        getIdentityProvider(A) {
            return this.authSchemes.get(A)
        }
    }
    class JEQ {
        async sign(A, Q, B) {
            if (!B) throw Error("request could not be signed with `apiKey` since the `name` and `in` signer properties are missing");
            if (!B.name) throw Error("request could not be signed with `apiKey` since the `name` signer property is missing");
            if (!B.in) throw Error("request could not be signed with `apiKey` since the `in` signer property is missing");
            if (!Q.apiKey) throw Error("request could not be signed with `apiKey` since the `apiKey` is not defined");
            let G = H_1.HttpRequest.clone(A);
            if (B.in === UlA.HttpApiKeyAuthLocation.QUERY) G.query[B.name] = Q.apiKey;
            else if (B.in === UlA.HttpApiKeyAuthLocation.HEADER) G.headers[B.name] = B.scheme ? `${B.scheme} ${Q.apiKey}` : Q.apiKey;
            else throw Error("request can only be signed with `apiKey` locations `query` or `header`, but found: `" + B.in + "`");
            return G
        }
    }
    class XEQ {
        async sign(A, Q, B) {
            let G = H_1.HttpRequest.clone(A);
            if (!Q.token) throw Error("request could not be signed with `token` since the `token` is not defined");
            return G.headers.Authorization = `Bearer ${Q.token}`, G
        }
    }
    class IEQ {
        async sign(A, Q, B) {
            return A
        }
    }
    var WEQ = (A) => function(B) {
            return VEQ(B) && B.expiration.getTime() - Date.now() < A
        },
        KEQ = 300000,
        Bl4 = WEQ(KEQ),
        VEQ = (A) => A.expiration !== void 0,
        Gl4 = (A, Q, B) => {
            if (A === void 0) return;
            let G = typeof A !== "function" ? async () => Promise.resolve(A): A, Z, Y, J, X = !1, I = async (W) => {
                if (!Y) Y = G(W);
                try {
                    Z = await Y, J = !0, X = !1
                } finally {
                    Y = void 0
                }
                return Z
            };
            if (Q === void 0) return async (W) => {
                if (!J || W?.forceRefresh) Z = await I(W);
                return Z
            };
            return async (W) => {
                if (!J || W?.forceRefresh) Z = await I(W);
                if (X) return Z;
                if (!B(Z)) return X = !0, Z;
                if (Q(Z)) return await I(W), Z;
                return Z
            }
        };
    Object.defineProperty(HEQ, "requestBuilder", {
        enumerable: !0,
        get: function() {
            return dc4.requestBuilder
        }
    });
    HEQ.DefaultIdentityProviderConfig = YEQ;
    HEQ.EXPIRATION_MS = KEQ;
    HEQ.HttpApiKeyAuthSigner = JEQ;
    HEQ.HttpBearerAuthSigner = XEQ;
    HEQ.NoAuthSigner = IEQ;
    HEQ.createIsIdentityExpiredFunction = WEQ;
    HEQ.createPaginator = ec4;
    HEQ.doesIdentityRequireRefresh = VEQ;
    HEQ.getHttpAuthSchemeEndpointRuleSetPlugin = ic4;
    HEQ.getHttpAuthSchemePlugin = nc4;
    HEQ.getHttpSigningPlugin = rc4;
    HEQ.getSmithyContext = pc4;
    HEQ.httpAuthSchemeEndpointRuleSetMiddlewareOptions = QEQ;
    HEQ.httpAuthSchemeMiddleware = D_1;
    HEQ.httpAuthSchemeMiddlewareOptions = BEQ;
    HEQ.httpSigningMiddleware = GEQ;
    HEQ.httpSigningMiddlewareOptions = ZEQ;
    HEQ.isIdentityExpired = Bl4;
    HEQ.memoizeIdentityProvider = Gl4;
    HEQ.normalizeProvider = sc4;
    HEQ.setFeature = Ql4
});
