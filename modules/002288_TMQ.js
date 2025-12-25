var TMQ = U((pS1) => {
    var YMQ = wh(),
        lX6 = qh(),
        iX6 = Nh(),
        JMQ = Wy(),
        nX6 = AW(),
        fS1 = bG(),
        e7A = vJ(),
        aX6 = xh(),
        NMQ = Lj(),
        XMQ = rD(),
        Ul = FC(),
        IMQ = SS1(),
        oX6 = ZMQ(),
        WMQ = Oj(),
        KMQ = KiA(),
        rX6 = (A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "signin"
            })
        },
        sX6 = {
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
        tX6 = (A) => {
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
        eX6 = (A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        },
        AI6 = (A, Q) => {
            let B = Object.assign(WMQ.getAwsRegionExtensionConfiguration(A), Ul.getDefaultExtensionConfiguration(A), KMQ.getHttpHandlerExtensionConfiguration(A), tX6(A));
            return Q.forEach((G) => G.configure(B)), Object.assign(A, WMQ.resolveAwsRegionExtensionConfiguration(B), Ul.resolveDefaultRuntimeConfig(B), KMQ.resolveHttpHandlerRuntimeConfig(B), eX6(B))
        };
    class hS1 extends Ul.Client {
        config;
        constructor(...[A]) {
            let Q = oX6.getRuntimeConfig(A || {});
            super(Q);
            this.initConfig = Q;
            let B = rX6(Q),
                G = JMQ.resolveUserAgentConfig(B),
                Z = XMQ.resolveRetryConfig(G),
                Y = nX6.resolveRegionConfig(Z),
                J = YMQ.resolveHostHeaderConfig(Y),
                X = NMQ.resolveEndpointConfig(J),
                I = IMQ.resolveHttpAuthSchemeConfig(X),
                W = AI6(I, A?.extensions || []);
            this.config = W, this.middlewareStack.use(e7A.getSchemaSerdePlugin(this.config)), this.middlewareStack.use(JMQ.getUserAgentPlugin(this.config)), this.middlewareStack.use(XMQ.getRetryPlugin(this.config)), this.middlewareStack.use(aX6.getContentLengthPlugin(this.config)), this.middlewareStack.use(YMQ.getHostHeaderPlugin(this.config)), this.middlewareStack.use(lX6.getLoggerPlugin(this.config)), this.middlewareStack.use(iX6.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(fS1.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                httpAuthSchemeParametersProvider: IMQ.defaultSigninHttpAuthSchemeParametersProvider,
                identityProviderConfigProvider: async (K) => new fS1.DefaultIdentityProviderConfig({
                    "aws.auth#sigv4": K.credentials
                })
            })), this.middlewareStack.use(fS1.getHttpSigningPlugin(this.config))
        }
        destroy() {
            super.destroy()
        }
    }
    var AGA = class A extends Ul.ServiceException {
            constructor(Q) {
                super(Q);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        LMQ = class A extends AGA {
            name = "AccessDeniedException";
            $fault = "client";
            error;
            constructor(Q) {
                super({
                    name: "AccessDeniedException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error
            }
        },
        OMQ = class A extends AGA {
            name = "InternalServerException";
            $fault = "server";
            error;
            constructor(Q) {
                super({
                    name: "InternalServerException",
                    $fault: "server",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error
            }
        },
        MMQ = class A extends AGA {
            name = "TooManyRequestsError";
            $fault = "client";
            error;
            constructor(Q) {
                super({
                    name: "TooManyRequestsError",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error
            }
        },
        RMQ = class A extends AGA {
            name = "ValidationException";
            $fault = "client";
            error;
            constructor(Q) {
                super({
                    name: "ValidationException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.error = Q.error
            }
        },
        QI6 = "AccessDeniedException",
        BI6 = "AccessToken",
        GI6 = "CreateOAuth2Token",
        ZI6 = "CreateOAuth2TokenRequest",
        YI6 = "CreateOAuth2TokenRequestBody",
        JI6 = "CreateOAuth2TokenResponseBody",
        XI6 = "CreateOAuth2TokenResponse",
        II6 = "InternalServerException",
        WI6 = "RefreshToken",
        KI6 = "TooManyRequestsError",
        VI6 = "ValidationException",
        VMQ = "accessKeyId",
        HMQ = "accessToken",
        gS1 = "client",
        DMQ = "clientId",
        FMQ = "codeVerifier",
        HI6 = "code",
        wl = "error",
        EMQ = "expiresIn",
        zMQ = "grantType",
        DI6 = "http",
        uS1 = "httpError",
        CMQ = "idToken",
        YN = "jsonName",
        fiA = "message",
        biA = "refreshToken",
        $MQ = "redirectUri",
        FI6 = "server",
        UMQ = "secretAccessKey",
        wMQ = "sessionToken",
        _MQ = "smithy.ts.sdk.synthetic.com.amazonaws.signin",
        EI6 = "tokenInput",
        zI6 = "tokenOutput",
        qMQ = "tokenType",
        EC = "com.amazonaws.signin",
        jMQ = [0, EC, WI6, 8, 0],
        CI6 = [-3, EC, QI6, {
                [wl]: gS1
            },
            [wl, fiA],
            [0, 0]
        ];
    e7A.TypeRegistry.for(EC).registerError(CI6, LMQ);
    var $I6 = [3, EC, BI6, 8, [VMQ, UMQ, wMQ],
            [
                [0, {
                    [YN]: VMQ
                }],
                [0, {
                    [YN]: UMQ
                }],
                [0, {
                    [YN]: wMQ
                }]
            ]
        ],
        UI6 = [3, EC, ZI6, 0, [EI6],
            [
                [() => wI6, 16]
            ]
        ],
        wI6 = [3, EC, YI6, 0, [DMQ, zMQ, HI6, $MQ, FMQ, biA],
            [
                [0, {
                    [YN]: DMQ
                }],
                [0, {
                    [YN]: zMQ
                }], 0, [0, {
                    [YN]: $MQ
                }],
                [0, {
                    [YN]: FMQ
                }],
                [() => jMQ, {
                    [YN]: biA
                }]
            ]
        ],
        qI6 = [3, EC, XI6, 0, [zI6],
            [
                [() => NI6, 16]
            ]
        ],
        NI6 = [3, EC, JI6, 0, [HMQ, qMQ, EMQ, biA, CMQ],
            [
                [() => $I6, {
                    [YN]: HMQ
                }],
                [0, {
                    [YN]: qMQ
                }],
                [1, {
                    [YN]: EMQ
                }],
                [() => jMQ, {
                    [YN]: biA
                }],
                [0, {
                    [YN]: CMQ
                }]
            ]
        ],
        LI6 = [-3, EC, II6, {
                [wl]: FI6,
                [uS1]: 500
            },
            [wl, fiA],
            [0, 0]
        ];
    e7A.TypeRegistry.for(EC).registerError(LI6, OMQ);
    var OI6 = [-3, EC, KI6, {
            [wl]: gS1,
            [uS1]: 429
        },
        [wl, fiA],
        [0, 0]
    ];
    e7A.TypeRegistry.for(EC).registerError(OI6, MMQ);
    var MI6 = [-3, EC, VI6, {
            [wl]: gS1,
            [uS1]: 400
        },
        [wl, fiA],
        [0, 0]
    ];
    e7A.TypeRegistry.for(EC).registerError(MI6, RMQ);
    var RI6 = [-3, _MQ, "SigninServiceException", 0, [],
        []
    ];
    e7A.TypeRegistry.for(_MQ).registerError(RI6, AGA);
    var _I6 = [9, EC, GI6, {
        [DI6]: ["POST", "/v1/token", 200]
    }, () => UI6, () => qI6];
    class mS1 extends Ul.Command.classBuilder().ep(sX6).m(function(A, Q, B, G) {
        return [NMQ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("Signin", "CreateOAuth2Token", {}).n("SigninClient", "CreateOAuth2TokenCommand").sc(_I6).build() {}
    var jI6 = {
        CreateOAuth2TokenCommand: mS1
    };
    class dS1 extends hS1 {}
    Ul.createAggregatedClient(jI6, dS1);
    var TI6 = {
        AUTHCODE_EXPIRED: "AUTHCODE_EXPIRED",
        INSUFFICIENT_PERMISSIONS: "INSUFFICIENT_PERMISSIONS",
        INVALID_REQUEST: "INVALID_REQUEST",
        SERVER_ERROR: "server_error",
        TOKEN_EXPIRED: "TOKEN_EXPIRED",
        USER_CREDENTIALS_CHANGED: "USER_CREDENTIALS_CHANGED"
    };
    Object.defineProperty(pS1, "$Command", {
        enumerable: !0,
        get: function() {
            return Ul.Command
        }
    });
    Object.defineProperty(pS1, "__Client", {
        enumerable: !0,
        get: function() {
            return Ul.Client
        }
    });
    pS1.AccessDeniedException = LMQ;
    pS1.CreateOAuth2TokenCommand = mS1;
    pS1.InternalServerException = OMQ;
    pS1.OAuth2ErrorCode = TI6;
    pS1.Signin = dS1;
    pS1.SigninClient = hS1;
    pS1.SigninServiceException = AGA;
    pS1.TooManyRequestsError = MMQ;
    pS1.ValidationException = RMQ
});
