var sP1 = U((rP1) => {
    var ONQ = wh(),
        C56 = qh(),
        $56 = Nh(),
        MNQ = Wy(),
        U56 = AW(),
        iP1 = bG(),
        BN = vJ(),
        w56 = xh(),
        PNQ = Lj(),
        RNQ = rD(),
        Cl = FC(),
        _NQ = jP1(),
        q56 = zNQ(),
        jNQ = Oj(),
        TNQ = KiA(),
        N56 = (A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "sso-oauth"
            })
        },
        L56 = {
            UseFIPS: {
                type: "builtInParams",
                name: "useFipsEndpoint"
            },
            Endpoint: {
                type: "builtInParams",
                name: "endpoint"
            },
            Region: {
                type: "builtInParams",
                name: "region"
            },
            UseDualStack: {
                type: "builtInParams",
                name: "useDualstackEndpoint"
            }
        },
        O56 = (A) => {
            let {
                httpAuthSchemes: Q,
                httpAuthSchemeProvider: B,
                credentials: G
            } = A;
            return {
                setHttpAuthScheme(Z) {
                    let Y = Q.findIndex((J) => J.schemeId === Z.schemeId);
                    if (Y === -1) Q.push(Z);
                    else Q.splice(Y, 1, Z)
                },
                httpAuthSchemes() {
                    return Q
                },
                setHttpAuthSchemeProvider(Z) {
                    B = Z
                },
                httpAuthSchemeProvider() {
                    return B
                },
                setCredentials(Z) {
                    G = Z
                },
                credentials() {
                    return G
                }
            }
        },
        M56 = (A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        },
        R56 = (A, Q) => {
            let B = Object.assign(jNQ.getAwsRegionExtensionConfiguration(A), Cl.getDefaultExtensionConfiguration(A), TNQ.getHttpHandlerExtensionConfiguration(A), O56(A));
            return Q.forEach((G) => G.configure(B)), Object.assign(A, jNQ.resolveAwsRegionExtensionConfiguration(B), Cl.resolveDefaultRuntimeConfig(B), TNQ.resolveHttpHandlerRuntimeConfig(B), M56(B))
        };
    class nP1 extends Cl.Client {
        config;
        constructor(...[A]) {
            let Q = q56.getRuntimeConfig(A || {});
            super(Q);
            this.initConfig = Q;
            let B = N56(Q),
                G = MNQ.resolveUserAgentConfig(B),
                Z = RNQ.resolveRetryConfig(G),
                Y = U56.resolveRegionConfig(Z),
                J = ONQ.resolveHostHeaderConfig(Y),
                X = PNQ.resolveEndpointConfig(J),
                I = _NQ.resolveHttpAuthSchemeConfig(X),
                W = R56(I, A?.extensions || []);
            this.config = W, this.middlewareStack.use(BN.getSchemaSerdePlugin(this.config)), this.middlewareStack.use(MNQ.getUserAgentPlugin(this.config)), this.middlewareStack.use(RNQ.getRetryPlugin(this.config)), this.middlewareStack.use(w56.getContentLengthPlugin(this.config)), this.middlewareStack.use(ONQ.getHostHeaderPlugin(this.config)), this.middlewareStack.use(C56.getLoggerPlugin(this.config)), this.middlewareStack.use($56.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(iP1.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                httpAuthSchemeParametersProvider: _NQ.defaultSSOOIDCHttpAuthSchemeParametersProvider,
                identityProviderConfigProvider: async (K) => new iP1.DefaultIdentityProviderConfig({
                    "aws.auth#sigv4": K.credentials
                })
            })), this.middlewareStack.use(iP1.getHttpSigningPlugin(this.config))
        }
        destroy() {
            super.destroy()
        }
    }
    var GN = class A extends Cl.ServiceException {
            constructor(Q) {
                super(Q);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        SNQ = class A extends GN {
            name = "AccessDeniedException";
            $fault = "client";
            error;
            reason;
            error_description;
            constructor(Q) {
                super({
                    name: "AccessDeniedException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error, this.reason = Q.reason, this.error_description = Q.error_description
            }
        },
        xNQ = class A extends GN {
            name = "AuthorizationPendingException";
            $fault = "client";
            error;
            error_description;
            constructor(Q) {
                super({
                    name: "AuthorizationPendingException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error, this.error_description = Q.error_description
            }
        },
        yNQ = class A extends GN {
            name = "ExpiredTokenException";
            $fault = "client";
            error;
            error_description;
            constructor(Q) {
                super({
                    name: "ExpiredTokenException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error, this.error_description = Q.error_description
            }
        },
        vNQ = class A extends GN {
            name = "InternalServerException";
            $fault = "server";
            error;
            error_description;
            constructor(Q) {
                super({
                    name: "InternalServerException",
                    $fault: "server",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error, this.error_description = Q.error_description
            }
        },
        kNQ = class A extends GN {
            name = "InvalidClientException";
            $fault = "client";
            error;
            error_description;
            constructor(Q) {
                super({
                    name: "InvalidClientException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error, this.error_description = Q.error_description
            }
        },
        bNQ = class A extends GN {
            name = "InvalidGrantException";
            $fault = "client";
            error;
            error_description;
            constructor(Q) {
                super({
                    name: "InvalidGrantException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error, this.error_description = Q.error_description
            }
        },
        fNQ = class A extends GN {
            name = "InvalidRequestException";
            $fault = "client";
            error;
            reason;
            error_description;
            constructor(Q) {
                super({
                    name: "InvalidRequestException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error, this.reason = Q.reason, this.error_description = Q.error_description
            }
        },
        hNQ = class A extends GN {
            name = "InvalidScopeException";
            $fault = "client";
            error;
            error_description;
            constructor(Q) {
                super({
                    name: "InvalidScopeException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error, this.error_description = Q.error_description
            }
        },
        gNQ = class A extends GN {
            name = "SlowDownException";
            $fault = "client";
            error;
            error_description;
            constructor(Q) {
                super({
                    name: "SlowDownException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error, this.error_description = Q.error_description
            }
        },
        uNQ = class A extends GN {
            name = "UnauthorizedClientException";
            $fault = "client";
            error;
            error_description;
            constructor(Q) {
                super({
                    name: "UnauthorizedClientException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error, this.error_description = Q.error_description
            }
        },
        mNQ = class A extends GN {
            name = "UnsupportedGrantTypeException";
            $fault = "client";
            error;
            error_description;
            constructor(Q) {
                super({
                    name: "UnsupportedGrantTypeException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error, this.error_description = Q.error_description
            }
        },
        _56 = "AccessDeniedException",
        j56 = "AuthorizationPendingException",
        T56 = "AccessToken",
        P56 = "ClientSecret",
        S56 = "CreateToken",
        x56 = "CreateTokenRequest",
        y56 = "CreateTokenResponse",
        v56 = "CodeVerifier",
        k56 = "ExpiredTokenException",
        b56 = "InvalidClientException",
        f56 = "InvalidGrantException",
        h56 = "InvalidRequestException",
        g56 = "InternalServerException",
        u56 = "InvalidScopeException",
        m56 = "IdToken",
        d56 = "RefreshToken",
        p56 = "SlowDownException",
        c56 = "UnauthorizedClientException",
        l56 = "UnsupportedGrantTypeException",
        i56 = "accessToken",
        Dy = "client",
        n56 = "clientId",
        a56 = "clientSecret",
        o56 = "codeVerifier",
        r56 = "code",
        s56 = "deviceCode",
        YI = "error",
        t56 = "expiresIn",
        Mj = "error_description",
        e56 = "grantType",
        A76 = "http",
        Rj = "httpError",
        Q76 = "idToken",
        dNQ = "reason",
        pNQ = "refreshToken",
        B76 = "redirectUri",
        G76 = "scope",
        Z76 = "server",
        cNQ = "smithy.ts.sdk.synthetic.com.amazonaws.ssooidc",
        Y76 = "tokenType",
        FG = "com.amazonaws.ssooidc",
        J76 = [0, FG, T56, 8, 0],
        X76 = [0, FG, P56, 8, 0],
        I76 = [0, FG, v56, 8, 0],
        W76 = [0, FG, m56, 8, 0],
        lNQ = [0, FG, d56, 8, 0],
        K76 = [-3, FG, _56, {
                [YI]: Dy,
                [Rj]: 400
            },
            [YI, dNQ, Mj],
            [0, 0, 0]
        ];
    BN.TypeRegistry.for(FG).registerError(K76, SNQ);
    var V76 = [-3, FG, j56, {
            [YI]: Dy,
            [Rj]: 400
        },
        [YI, Mj],
        [0, 0]
    ];
    BN.TypeRegistry.for(FG).registerError(V76, xNQ);
    var H76 = [3, FG, x56, 0, [n56, a56, e56, s56, r56, pNQ, G76, B76, o56],
            [0, [() => X76, 0], 0, 0, 0, [() => lNQ, 0], 64, 0, [() => I76, 0]]
        ],
        D76 = [3, FG, y56, 0, [i56, Y76, t56, pNQ, Q76],
            [
                [() => J76, 0], 0, 1, [() => lNQ, 0],
                [() => W76, 0]
            ]
        ],
        F76 = [-3, FG, k56, {
                [YI]: Dy,
                [Rj]: 400
            },
            [YI, Mj],
            [0, 0]
        ];
    BN.TypeRegistry.for(FG).registerError(F76, yNQ);
    var E76 = [-3, FG, g56, {
            [YI]: Z76,
            [Rj]: 500
        },
        [YI, Mj],
        [0, 0]
    ];
    BN.TypeRegistry.for(FG).registerError(E76, vNQ);
    var z76 = [-3, FG, b56, {
            [YI]: Dy,
            [Rj]: 401
        },
        [YI, Mj],
        [0, 0]
    ];
    BN.TypeRegistry.for(FG).registerError(z76, kNQ);
    var C76 = [-3, FG, f56, {
            [YI]: Dy,
            [Rj]: 400
        },
        [YI, Mj],
        [0, 0]
    ];
    BN.TypeRegistry.for(FG).registerError(C76, bNQ);
    var $76 = [-3, FG, h56, {
            [YI]: Dy,
            [Rj]: 400
        },
        [YI, dNQ, Mj],
        [0, 0, 0]
    ];
    BN.TypeRegistry.for(FG).registerError($76, fNQ);
    var U76 = [-3, FG, u56, {
            [YI]: Dy,
            [Rj]: 400
        },
        [YI, Mj],
        [0, 0]
    ];
    BN.TypeRegistry.for(FG).registerError(U76, hNQ);
    var w76 = [-3, FG, p56, {
            [YI]: Dy,
            [Rj]: 400
        },
        [YI, Mj],
        [0, 0]
    ];
    BN.TypeRegistry.for(FG).registerError(w76, gNQ);
    var q76 = [-3, FG, c56, {
            [YI]: Dy,
            [Rj]: 400
        },
        [YI, Mj],
        [0, 0]
    ];
    BN.TypeRegistry.for(FG).registerError(q76, uNQ);
    var N76 = [-3, FG, l56, {
            [YI]: Dy,
            [Rj]: 400
        },
        [YI, Mj],
        [0, 0]
    ];
    BN.TypeRegistry.for(FG).registerError(N76, mNQ);
    var L76 = [-3, cNQ, "SSOOIDCServiceException", 0, [],
        []
    ];
    BN.TypeRegistry.for(cNQ).registerError(L76, GN);
    var O76 = [9, FG, S56, {
        [A76]: ["POST", "/token", 200]
    }, () => H76, () => D76];
    class aP1 extends Cl.Command.classBuilder().ep(L56).m(function(A, Q, B, G) {
        return [PNQ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSSSOOIDCService", "CreateToken", {}).n("SSOOIDCClient", "CreateTokenCommand").sc(O76).build() {}
    var M76 = {
        CreateTokenCommand: aP1
    };
    class oP1 extends nP1 {}
    Cl.createAggregatedClient(M76, oP1);
    var R76 = {
            KMS_ACCESS_DENIED: "KMS_AccessDeniedException"
        },
        _76 = {
            KMS_DISABLED_KEY: "KMS_DisabledException",
            KMS_INVALID_KEY_USAGE: "KMS_InvalidKeyUsageException",
            KMS_INVALID_STATE: "KMS_InvalidStateException",
            KMS_KEY_NOT_FOUND: "KMS_NotFoundException"
        };
    Object.defineProperty(rP1, "$Command", {
        enumerable: !0,
        get: function() {
            return Cl.Command
        }
    });
    Object.defineProperty(rP1, "__Client", {
        enumerable: !0,
        get: function() {
            return Cl.Client
        }
    });
    rP1.AccessDeniedException = SNQ;
    rP1.AccessDeniedExceptionReason = R76;
    rP1.AuthorizationPendingException = xNQ;
    rP1.CreateTokenCommand = aP1;
    rP1.ExpiredTokenException = yNQ;
    rP1.InternalServerException = vNQ;
    rP1.InvalidClientException = kNQ;
    rP1.InvalidGrantException = bNQ;
    rP1.InvalidRequestException = fNQ;
    rP1.InvalidRequestExceptionReason = _76;
    rP1.InvalidScopeException = hNQ;
    rP1.SSOOIDC = oP1;
    rP1.SSOOIDCClient = nP1;
    rP1.SSOOIDCServiceException = GN;
    rP1.SlowDownException = gNQ;
    rP1.UnauthorizedClientException = uNQ;
    rP1.UnsupportedGrantTypeException = mNQ
});
