var $OQ = U((NS1) => {
    var BOQ = wh(),
        HY6 = qh(),
        DY6 = Nh(),
        GOQ = Wy(),
        FY6 = AW(),
        $UA = bG(),
        r7A = vJ(),
        EY6 = xh(),
        UUA = Lj(),
        ZOQ = rD(),
        _j = EUA(),
        YOQ = DS1(),
        zY6 = sLQ(),
        JOQ = Oj(),
        XOQ = QOQ(),
        CY6 = (A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "awsssoportal"
            })
        },
        EiA = {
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
        $Y6 = (A) => {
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
        UY6 = (A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        },
        wY6 = (A, Q) => {
            let B = Object.assign(JOQ.getAwsRegionExtensionConfiguration(A), _j.getDefaultExtensionConfiguration(A), XOQ.getHttpHandlerExtensionConfiguration(A), $Y6(A));
            return Q.forEach((G) => G.configure(B)), Object.assign(A, JOQ.resolveAwsRegionExtensionConfiguration(B), _j.resolveDefaultRuntimeConfig(B), XOQ.resolveHttpHandlerRuntimeConfig(B), UY6(B))
        };
    class wUA extends _j.Client {
        config;
        constructor(...[A]) {
            let Q = zY6.getRuntimeConfig(A || {});
            super(Q);
            this.initConfig = Q;
            let B = CY6(Q),
                G = GOQ.resolveUserAgentConfig(B),
                Z = ZOQ.resolveRetryConfig(G),
                Y = FY6.resolveRegionConfig(Z),
                J = BOQ.resolveHostHeaderConfig(Y),
                X = UUA.resolveEndpointConfig(J),
                I = YOQ.resolveHttpAuthSchemeConfig(X),
                W = wY6(I, A?.extensions || []);
            this.config = W, this.middlewareStack.use(r7A.getSchemaSerdePlugin(this.config)), this.middlewareStack.use(GOQ.getUserAgentPlugin(this.config)), this.middlewareStack.use(ZOQ.getRetryPlugin(this.config)), this.middlewareStack.use(EY6.getContentLengthPlugin(this.config)), this.middlewareStack.use(BOQ.getHostHeaderPlugin(this.config)), this.middlewareStack.use(HY6.getLoggerPlugin(this.config)), this.middlewareStack.use(DY6.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use($UA.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                httpAuthSchemeParametersProvider: YOQ.defaultSSOHttpAuthSchemeParametersProvider,
                identityProviderConfigProvider: async (K) => new $UA.DefaultIdentityProviderConfig({
                    "aws.auth#sigv4": K.credentials
                })
            })), this.middlewareStack.use($UA.getHttpSigningPlugin(this.config))
        }
        destroy() {
            super.destroy()
        }
    }
    var s7A = class A extends _j.ServiceException {
            constructor(Q) {
                super(Q);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        IOQ = class A extends s7A {
            name = "InvalidRequestException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "InvalidRequestException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        WOQ = class A extends s7A {
            name = "ResourceNotFoundException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "ResourceNotFoundException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        KOQ = class A extends s7A {
            name = "TooManyRequestsException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "TooManyRequestsException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        VOQ = class A extends s7A {
            name = "UnauthorizedException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "UnauthorizedException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        qY6 = "AccountInfo",
        NY6 = "AccountListType",
        LY6 = "AccessTokenType",
        OY6 = "GetRoleCredentials",
        MY6 = "GetRoleCredentialsRequest",
        RY6 = "GetRoleCredentialsResponse",
        _Y6 = "InvalidRequestException",
        jY6 = "Logout",
        TY6 = "ListAccounts",
        PY6 = "ListAccountsRequest",
        SY6 = "ListAccountRolesRequest",
        xY6 = "ListAccountRolesResponse",
        yY6 = "ListAccountsResponse",
        vY6 = "ListAccountRoles",
        kY6 = "LogoutRequest",
        bY6 = "RoleCredentials",
        fY6 = "RoleInfo",
        hY6 = "RoleListType",
        gY6 = "ResourceNotFoundException",
        uY6 = "SecretAccessKeyType",
        mY6 = "SessionTokenType",
        dY6 = "TooManyRequestsException",
        pY6 = "UnauthorizedException",
        ziA = "accountId",
        cY6 = "accessKeyId",
        lY6 = "accountList",
        iY6 = "accountName",
        CiA = "accessToken",
        HOQ = "account_id",
        $iA = "client",
        UiA = "error",
        nY6 = "emailAddress",
        aY6 = "expiration",
        wiA = "http",
        qiA = "httpError",
        NiA = "httpHeader",
        zAA = "httpQuery",
        LiA = "message",
        DOQ = "maxResults",
        FOQ = "max_result",
        OiA = "nextToken",
        EOQ = "next_token",
        oY6 = "roleCredentials",
        rY6 = "roleList",
        zOQ = "roleName",
        sY6 = "role_name",
        COQ = "smithy.ts.sdk.synthetic.com.amazonaws.sso",
        tY6 = "secretAccessKey",
        eY6 = "sessionToken",
        MiA = "x-amz-sso_bearer_token",
        bZ = "com.amazonaws.sso",
        RiA = [0, bZ, LY6, 8, 0],
        AJ6 = [0, bZ, uY6, 8, 0],
        QJ6 = [0, bZ, mY6, 8, 0],
        BJ6 = [3, bZ, qY6, 0, [ziA, iY6, nY6],
            [0, 0, 0]
        ],
        GJ6 = [3, bZ, MY6, 0, [zOQ, ziA, CiA],
            [
                [0, {
                    [zAA]: sY6
                }],
                [0, {
                    [zAA]: HOQ
                }],
                [() => RiA, {
                    [NiA]: MiA
                }]
            ]
        ],
        ZJ6 = [3, bZ, RY6, 0, [oY6],
            [
                [() => HJ6, 0]
            ]
        ],
        YJ6 = [-3, bZ, _Y6, {
                [UiA]: $iA,
                [qiA]: 400
            },
            [LiA],
            [0]
        ];
    r7A.TypeRegistry.for(bZ).registerError(YJ6, IOQ);
    var JJ6 = [3, bZ, SY6, 0, [OiA, DOQ, CiA, ziA],
            [
                [0, {
                    [zAA]: EOQ
                }],
                [1, {
                    [zAA]: FOQ
                }],
                [() => RiA, {
                    [NiA]: MiA
                }],
                [0, {
                    [zAA]: HOQ
                }]
            ]
        ],
        XJ6 = [3, bZ, xY6, 0, [OiA, rY6],
            [0, () => UJ6]
        ],
        IJ6 = [3, bZ, PY6, 0, [OiA, DOQ, CiA],
            [
                [0, {
                    [zAA]: EOQ
                }],
                [1, {
                    [zAA]: FOQ
                }],
                [() => RiA, {
                    [NiA]: MiA
                }]
            ]
        ],
        WJ6 = [3, bZ, yY6, 0, [OiA, lY6],
            [0, () => $J6]
        ],
        KJ6 = [3, bZ, kY6, 0, [CiA],
            [
                [() => RiA, {
                    [NiA]: MiA
                }]
            ]
        ],
        VJ6 = [-3, bZ, gY6, {
                [UiA]: $iA,
                [qiA]: 404
            },
            [LiA],
            [0]
        ];
    r7A.TypeRegistry.for(bZ).registerError(VJ6, WOQ);
    var HJ6 = [3, bZ, bY6, 0, [cY6, tY6, eY6, aY6],
            [0, [() => AJ6, 0],
                [() => QJ6, 0], 1
            ]
        ],
        DJ6 = [3, bZ, fY6, 0, [zOQ, ziA],
            [0, 0]
        ],
        FJ6 = [-3, bZ, dY6, {
                [UiA]: $iA,
                [qiA]: 429
            },
            [LiA],
            [0]
        ];
    r7A.TypeRegistry.for(bZ).registerError(FJ6, KOQ);
    var EJ6 = [-3, bZ, pY6, {
            [UiA]: $iA,
            [qiA]: 401
        },
        [LiA],
        [0]
    ];
    r7A.TypeRegistry.for(bZ).registerError(EJ6, VOQ);
    var zJ6 = "unit",
        CJ6 = [-3, COQ, "SSOServiceException", 0, [],
            []
        ];
    r7A.TypeRegistry.for(COQ).registerError(CJ6, s7A);
    var $J6 = [1, bZ, NY6, 0, () => BJ6],
        UJ6 = [1, bZ, hY6, 0, () => DJ6],
        wJ6 = [9, bZ, OY6, {
            [wiA]: ["GET", "/federation/credentials", 200]
        }, () => GJ6, () => ZJ6],
        qJ6 = [9, bZ, vY6, {
            [wiA]: ["GET", "/assignment/roles", 200]
        }, () => JJ6, () => XJ6],
        NJ6 = [9, bZ, TY6, {
            [wiA]: ["GET", "/assignment/accounts", 200]
        }, () => IJ6, () => WJ6],
        LJ6 = [9, bZ, jY6, {
            [wiA]: ["POST", "/logout", 200]
        }, () => KJ6, () => zJ6];
    class US1 extends _j.Command.classBuilder().ep(EiA).m(function(A, Q, B, G) {
        return [UUA.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("SWBPortalService", "GetRoleCredentials", {}).n("SSOClient", "GetRoleCredentialsCommand").sc(wJ6).build() {}
    class _iA extends _j.Command.classBuilder().ep(EiA).m(function(A, Q, B, G) {
        return [UUA.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("SWBPortalService", "ListAccountRoles", {}).n("SSOClient", "ListAccountRolesCommand").sc(qJ6).build() {}
    class jiA extends _j.Command.classBuilder().ep(EiA).m(function(A, Q, B, G) {
        return [UUA.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("SWBPortalService", "ListAccounts", {}).n("SSOClient", "ListAccountsCommand").sc(NJ6).build() {}
    class wS1 extends _j.Command.classBuilder().ep(EiA).m(function(A, Q, B, G) {
        return [UUA.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("SWBPortalService", "Logout", {}).n("SSOClient", "LogoutCommand").sc(LJ6).build() {}
    var OJ6 = {
        GetRoleCredentialsCommand: US1,
        ListAccountRolesCommand: _iA,
        ListAccountsCommand: jiA,
        LogoutCommand: wS1
    };
    class qS1 extends wUA {}
    _j.createAggregatedClient(OJ6, qS1);
    var MJ6 = $UA.createPaginator(wUA, _iA, "nextToken", "nextToken", "maxResults"),
        RJ6 = $UA.createPaginator(wUA, jiA, "nextToken", "nextToken", "maxResults");
    Object.defineProperty(NS1, "$Command", {
        enumerable: !0,
        get: function() {
            return _j.Command
        }
    });
    Object.defineProperty(NS1, "__Client", {
        enumerable: !0,
        get: function() {
            return _j.Client
        }
    });
    NS1.GetRoleCredentialsCommand = US1;
    NS1.InvalidRequestException = IOQ;
    NS1.ListAccountRolesCommand = _iA;
    NS1.ListAccountsCommand = jiA;
    NS1.LogoutCommand = wS1;
    NS1.ResourceNotFoundException = WOQ;
    NS1.SSO = qS1;
    NS1.SSOClient = wUA;
    NS1.SSOServiceException = s7A;
    NS1.TooManyRequestsException = KOQ;
    NS1.UnauthorizedException = VOQ;
    NS1.paginateListAccountRoles = MJ6;
    NS1.paginateListAccounts = RJ6
});
