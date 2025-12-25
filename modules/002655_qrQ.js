var qrQ = U((Lm1) => {
    var uoQ = wh(),
        aq8 = qh(),
        oq8 = Nh(),
        moQ = Wy(),
        rq8 = AW(),
        prA = bG(),
        qN = vJ(),
        sq8 = xh(),
        gJ = Lj(),
        doQ = rD(),
        $G = RqA(),
        poQ = cu1(),
        tq8 = koQ(),
        coQ = Oj(),
        loQ = goQ(),
        eq8 = (A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "cognito-identity"
            })
        },
        UX = {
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
        AN8 = (A) => {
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
        QN8 = (A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        },
        BN8 = (A, Q) => {
            let B = Object.assign(coQ.getAwsRegionExtensionConfiguration(A), $G.getDefaultExtensionConfiguration(A), loQ.getHttpHandlerExtensionConfiguration(A), AN8(A));
            return Q.forEach((G) => G.configure(B)), Object.assign(A, coQ.resolveAwsRegionExtensionConfiguration(B), $G.resolveDefaultRuntimeConfig(B), loQ.resolveHttpHandlerRuntimeConfig(B), QN8(B))
        };
    class lrA extends $G.Client {
        config;
        constructor(...[A]) {
            let Q = tq8.getRuntimeConfig(A || {});
            super(Q);
            this.initConfig = Q;
            let B = eq8(Q),
                G = moQ.resolveUserAgentConfig(B),
                Z = doQ.resolveRetryConfig(G),
                Y = rq8.resolveRegionConfig(Z),
                J = uoQ.resolveHostHeaderConfig(Y),
                X = gJ.resolveEndpointConfig(J),
                I = poQ.resolveHttpAuthSchemeConfig(X),
                W = BN8(I, A?.extensions || []);
            this.config = W, this.middlewareStack.use(qN.getSchemaSerdePlugin(this.config)), this.middlewareStack.use(moQ.getUserAgentPlugin(this.config)), this.middlewareStack.use(doQ.getRetryPlugin(this.config)), this.middlewareStack.use(sq8.getContentLengthPlugin(this.config)), this.middlewareStack.use(uoQ.getHostHeaderPlugin(this.config)), this.middlewareStack.use(aq8.getLoggerPlugin(this.config)), this.middlewareStack.use(oq8.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(prA.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                httpAuthSchemeParametersProvider: poQ.defaultCognitoIdentityHttpAuthSchemeParametersProvider,
                identityProviderConfigProvider: async (K) => new prA.DefaultIdentityProviderConfig({
                    "aws.auth#sigv4": K.credentials
                })
            })), this.middlewareStack.use(prA.getHttpSigningPlugin(this.config))
        }
        destroy() {
            super.destroy()
        }
    }
    var NN = class A extends $G.ServiceException {
            constructor(Q) {
                super(Q);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        ioQ = class A extends NN {
            name = "InternalErrorException";
            $fault = "server";
            constructor(Q) {
                super({
                    name: "InternalErrorException",
                    $fault: "server",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        noQ = class A extends NN {
            name = "InvalidParameterException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "InvalidParameterException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        aoQ = class A extends NN {
            name = "LimitExceededException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "LimitExceededException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        ooQ = class A extends NN {
            name = "NotAuthorizedException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "NotAuthorizedException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        roQ = class A extends NN {
            name = "ResourceConflictException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "ResourceConflictException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        soQ = class A extends NN {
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
        toQ = class A extends NN {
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
        eoQ = class A extends NN {
            name = "ExternalServiceException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "ExternalServiceException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        ArQ = class A extends NN {
            name = "InvalidIdentityPoolConfigurationException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "InvalidIdentityPoolConfigurationException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        QrQ = class A extends NN {
            name = "DeveloperUserAlreadyRegisteredException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "DeveloperUserAlreadyRegisteredException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        BrQ = class A extends NN {
            name = "ConcurrentModificationException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "ConcurrentModificationException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        GrQ = "AllowClassicFlow",
        GN8 = "AccountId",
        ZN8 = "AccessKeyId",
        YN8 = "AmbiguousRoleResolution",
        ZrQ = "AllowUnauthenticatedIdentities",
        YrQ = "Credentials",
        JN8 = "CreationDate",
        XN8 = "ClientId",
        IN8 = "CognitoIdentityProvider",
        WN8 = "CreateIdentityPoolInput",
        KN8 = "CognitoIdentityProviderList",
        JrQ = "CognitoIdentityProviders",
        VN8 = "CreateIdentityPool",
        HN8 = "ConcurrentModificationException",
        DN8 = "CustomRoleArn",
        FN8 = "Claim",
        EN8 = "DeleteIdentities",
        zN8 = "DeleteIdentitiesInput",
        CN8 = "DescribeIdentityInput",
        $N8 = "DeleteIdentityPool",
        UN8 = "DeleteIdentityPoolInput",
        wN8 = "DescribeIdentityPoolInput",
        qN8 = "DescribeIdentityPool",
        NN8 = "DeleteIdentitiesResponse",
        LN8 = "DescribeIdentity",
        irA = "DeveloperProviderName",
        ON8 = "DeveloperUserAlreadyRegisteredException",
        XrQ = "DeveloperUserIdentifier",
        MN8 = "DeveloperUserIdentifierList",
        RN8 = "DestinationUserIdentifier",
        _N8 = "Expiration",
        jN8 = "ErrorCode",
        TN8 = "ExternalServiceException",
        PN8 = "GetCredentialsForIdentity",
        SN8 = "GetCredentialsForIdentityInput",
        xN8 = "GetCredentialsForIdentityResponse",
        yN8 = "GetId",
        vN8 = "GetIdInput",
        kN8 = "GetIdentityPoolRoles",
        bN8 = "GetIdentityPoolRolesInput",
        fN8 = "GetIdentityPoolRolesResponse",
        hN8 = "GetIdResponse",
        gN8 = "GetOpenIdToken",
        uN8 = "GetOpenIdTokenForDeveloperIdentity",
        mN8 = "GetOpenIdTokenForDeveloperIdentityInput",
        dN8 = "GetOpenIdTokenForDeveloperIdentityResponse",
        pN8 = "GetOpenIdTokenInput",
        cN8 = "GetOpenIdTokenResponse",
        lN8 = "GetPrincipalTagAttributeMap",
        iN8 = "GetPrincipalTagAttributeMapInput",
        nN8 = "GetPrincipalTagAttributeMapResponse",
        aN8 = "HideDisabled",
        oN8 = "Identities",
        rN8 = "IdentityDescription",
        sN8 = "InternalErrorException",
        NC = "IdentityId",
        tN8 = "InvalidIdentityPoolConfigurationException",
        eN8 = "IdentityIdsToDelete",
        AL8 = "IdentitiesList",
        QL8 = "IdentityPool",
        BL8 = "InvalidParameterException",
        xH = "IdentityPoolId",
        GL8 = "IdentityPoolsList",
        ru1 = "IdentityPoolName",
        nrA = "IdentityProviderName",
        ZL8 = "IdentityPoolShortDescription",
        YL8 = "IdentityProviderToken",
        IrQ = "IdentityPoolTags",
        JL8 = "IdentityPools",
        PZA = "Logins",
        XL8 = "LookupDeveloperIdentity",
        IL8 = "LookupDeveloperIdentityInput",
        WL8 = "LookupDeveloperIdentityResponse",
        KL8 = "LimitExceededException",
        VL8 = "ListIdentities",
        HL8 = "ListIdentitiesInput",
        DL8 = "ListIdentityPools",
        FL8 = "ListIdentityPoolsInput",
        EL8 = "ListIdentityPoolsResponse",
        zL8 = "ListIdentitiesResponse",
        CL8 = "LoginsMap",
        $L8 = "LastModifiedDate",
        UL8 = "ListTagsForResource",
        wL8 = "ListTagsForResourceInput",
        qL8 = "ListTagsForResourceResponse",
        NL8 = "LoginsToRemove",
        LL8 = "MergeDeveloperIdentities",
        OL8 = "MergeDeveloperIdentitiesInput",
        ML8 = "MergeDeveloperIdentitiesResponse",
        su1 = "MaxResults",
        RL8 = "MappingRulesList",
        _L8 = "MappingRule",
        jL8 = "MatchType",
        TL8 = "NotAuthorizedException",
        SZA = "NextToken",
        WrQ = "OpenIdConnectProviderARNs",
        PL8 = "OIDCToken",
        SL8 = "ProviderName",
        arA = "PrincipalTags",
        KrQ = "Roles",
        tu1 = "ResourceArn",
        xL8 = "RoleARN",
        yL8 = "RulesConfiguration",
        vL8 = "ResourceConflictException",
        kL8 = "RulesConfigurationType",
        VrQ = "RoleMappings",
        bL8 = "RoleMappingMap",
        fL8 = "RoleMapping",
        hL8 = "ResourceNotFoundException",
        gL8 = "Rules",
        uL8 = "SetIdentityPoolRoles",
        mL8 = "SetIdentityPoolRolesInput",
        dL8 = "SecretKey",
        pL8 = "SecretKeyString",
        HrQ = "SupportedLoginProviders",
        DrQ = "SamlProviderARNs",
        cL8 = "SetPrincipalTagAttributeMap",
        lL8 = "SetPrincipalTagAttributeMapInput",
        iL8 = "SetPrincipalTagAttributeMapResponse",
        nL8 = "ServerSideTokenCheck",
        aL8 = "SessionToken",
        oL8 = "SourceUserIdentifier",
        FrQ = "Token",
        rL8 = "TokenDuration",
        sL8 = "TagKeys",
        tL8 = "TooManyRequestsException",
        eL8 = "TagResource",
        AO8 = "TagResourceInput",
        QO8 = "TagResourceResponse",
        ErQ = "Tags",
        BO8 = "Type",
        eu1 = "UseDefaults",
        GO8 = "UnlinkDeveloperIdentity",
        ZO8 = "UnlinkDeveloperIdentityInput",
        YO8 = "UnlinkIdentity",
        JO8 = "UnprocessedIdentityIds",
        XO8 = "UnprocessedIdentityIdList",
        IO8 = "UnlinkIdentityInput",
        WO8 = "UnprocessedIdentityId",
        KO8 = "UpdateIdentityPool",
        VO8 = "UntagResource",
        HO8 = "UntagResourceInput",
        DO8 = "UntagResourceResponse",
        FO8 = "Value",
        oy = "client",
        ij = "error",
        ry = "httpError",
        nj = "message",
        EO8 = "server",
        zrQ = "smithy.ts.sdk.synthetic.com.amazonaws.cognitoidentity",
        cQ = "com.amazonaws.cognitoidentity",
        zO8 = [0, cQ, YL8, 8, 0],
        CrQ = [0, cQ, PL8, 8, 0],
        CO8 = [0, cQ, pL8, 8, 0],
        $O8 = [3, cQ, IN8, 0, [SL8, XN8, nL8],
            [0, 0, 2]
        ],
        UO8 = [-3, cQ, HN8, {
                [ij]: oy,
                [ry]: 400
            },
            [nj],
            [0]
        ];
    qN.TypeRegistry.for(cQ).registerError(UO8, BrQ);
    var wO8 = [3, cQ, WN8, 0, [ru1, ZrQ, GrQ, HrQ, irA, WrQ, JrQ, DrQ, IrQ],
            [0, 2, 2, 128, 0, 64, () => UrQ, 64, 128]
        ],
        qO8 = [3, cQ, YrQ, 0, [ZN8, dL8, aL8, _N8],
            [0, [() => CO8, 0], 0, 4]
        ],
        NO8 = [3, cQ, zN8, 0, [eN8],
            [64]
        ],
        LO8 = [3, cQ, NN8, 0, [JO8],
            [() => LM8]
        ],
        OO8 = [3, cQ, UN8, 0, [xH],
            [0]
        ],
        MO8 = [3, cQ, CN8, 0, [NC],
            [0]
        ],
        RO8 = [3, cQ, wN8, 0, [xH],
            [0]
        ],
        _O8 = [-3, cQ, ON8, {
                [ij]: oy,
                [ry]: 400
            },
            [nj],
            [0]
        ];
    qN.TypeRegistry.for(cQ).registerError(_O8, QrQ);
    var jO8 = [-3, cQ, TN8, {
            [ij]: oy,
            [ry]: 400
        },
        [nj],
        [0]
    ];
    qN.TypeRegistry.for(cQ).registerError(jO8, eoQ);
    var TO8 = [3, cQ, SN8, 0, [NC, PZA, DN8],
            [0, [() => SqA, 0], 0]
        ],
        PO8 = [3, cQ, xN8, 0, [NC, YrQ],
            [0, [() => qO8, 0]]
        ],
        SO8 = [3, cQ, bN8, 0, [xH],
            [0]
        ],
        xO8 = [3, cQ, fN8, 0, [xH, KrQ, VrQ],
            [0, 128, () => wrQ]
        ],
        yO8 = [3, cQ, vN8, 0, [GN8, xH, PZA],
            [0, 0, [() => SqA, 0]]
        ],
        vO8 = [3, cQ, hN8, 0, [NC],
            [0]
        ],
        kO8 = [3, cQ, mN8, 0, [xH, NC, PZA, arA, rL8],
            [0, 0, [() => SqA, 0], 128, 1]
        ],
        bO8 = [3, cQ, dN8, 0, [NC, FrQ],
            [0, [() => CrQ, 0]]
        ],
        fO8 = [3, cQ, pN8, 0, [NC, PZA],
            [0, [() => SqA, 0]]
        ],
        hO8 = [3, cQ, cN8, 0, [NC, FrQ],
            [0, [() => CrQ, 0]]
        ],
        gO8 = [3, cQ, iN8, 0, [xH, nrA],
            [0, 0]
        ],
        uO8 = [3, cQ, nN8, 0, [xH, nrA, eu1, arA],
            [0, 0, 2, 128]
        ],
        $rQ = [3, cQ, rN8, 0, [NC, PZA, JN8, $L8],
            [0, 64, 4, 4]
        ],
        crA = [3, cQ, QL8, 0, [xH, ru1, ZrQ, GrQ, HrQ, irA, WrQ, JrQ, DrQ, IrQ],
            [0, 0, 2, 2, 128, 0, 64, () => UrQ, 64, 128]
        ],
        mO8 = [3, cQ, ZL8, 0, [xH, ru1],
            [0, 0]
        ],
        dO8 = [-3, cQ, sN8, {
                [ij]: EO8
            },
            [nj],
            [0]
        ];
    qN.TypeRegistry.for(cQ).registerError(dO8, ioQ);
    var pO8 = [-3, cQ, tN8, {
            [ij]: oy,
            [ry]: 400
        },
        [nj],
        [0]
    ];
    qN.TypeRegistry.for(cQ).registerError(pO8, ArQ);
    var cO8 = [-3, cQ, BL8, {
            [ij]: oy,
            [ry]: 400
        },
        [nj],
        [0]
    ];
    qN.TypeRegistry.for(cQ).registerError(cO8, noQ);
    var lO8 = [-3, cQ, KL8, {
            [ij]: oy,
            [ry]: 400
        },
        [nj],
        [0]
    ];
    qN.TypeRegistry.for(cQ).registerError(lO8, aoQ);
    var iO8 = [3, cQ, HL8, 0, [xH, su1, SZA, aN8],
            [0, 1, 0, 2]
        ],
        nO8 = [3, cQ, zL8, 0, [xH, oN8, SZA],
            [0, () => wM8, 0]
        ],
        aO8 = [3, cQ, FL8, 0, [su1, SZA],
            [1, 0]
        ],
        oO8 = [3, cQ, EL8, 0, [JL8, SZA],
            [() => qM8, 0]
        ],
        rO8 = [3, cQ, wL8, 0, [tu1],
            [0]
        ],
        sO8 = [3, cQ, qL8, 0, [ErQ],
            [128]
        ],
        tO8 = [3, cQ, IL8, 0, [xH, NC, XrQ, su1, SZA],
            [0, 0, 0, 1, 0]
        ],
        eO8 = [3, cQ, WL8, 0, [NC, MN8, SZA],
            [0, 64, 0]
        ],
        AM8 = [3, cQ, _L8, 0, [FN8, jL8, FO8, xL8],
            [0, 0, 0, 0]
        ],
        QM8 = [3, cQ, OL8, 0, [oL8, RN8, irA, xH],
            [0, 0, 0, 0]
        ],
        BM8 = [3, cQ, ML8, 0, [NC],
            [0]
        ],
        GM8 = [-3, cQ, TL8, {
                [ij]: oy,
                [ry]: 403
            },
            [nj],
            [0]
        ];
    qN.TypeRegistry.for(cQ).registerError(GM8, ooQ);
    var ZM8 = [-3, cQ, vL8, {
            [ij]: oy,
            [ry]: 409
        },
        [nj],
        [0]
    ];
    qN.TypeRegistry.for(cQ).registerError(ZM8, roQ);
    var YM8 = [-3, cQ, hL8, {
            [ij]: oy,
            [ry]: 404
        },
        [nj],
        [0]
    ];
    qN.TypeRegistry.for(cQ).registerError(YM8, toQ);
    var JM8 = [3, cQ, fL8, 0, [BO8, YN8, yL8],
            [0, 0, () => XM8]
        ],
        XM8 = [3, cQ, kL8, 0, [gL8],
            [() => NM8]
        ],
        IM8 = [3, cQ, mL8, 0, [xH, KrQ, VrQ],
            [0, 128, () => wrQ]
        ],
        WM8 = [3, cQ, lL8, 0, [xH, nrA, eu1, arA],
            [0, 0, 2, 128]
        ],
        KM8 = [3, cQ, iL8, 0, [xH, nrA, eu1, arA],
            [0, 0, 2, 128]
        ],
        VM8 = [3, cQ, AO8, 0, [tu1, ErQ],
            [0, 128]
        ],
        HM8 = [3, cQ, QO8, 0, [],
            []
        ],
        DM8 = [-3, cQ, tL8, {
                [ij]: oy,
                [ry]: 429
            },
            [nj],
            [0]
        ];
    qN.TypeRegistry.for(cQ).registerError(DM8, soQ);
    var FM8 = [3, cQ, ZO8, 0, [NC, xH, irA, XrQ],
            [0, 0, 0, 0]
        ],
        EM8 = [3, cQ, IO8, 0, [NC, PZA, NL8],
            [0, [() => SqA, 0], 64]
        ],
        zM8 = [3, cQ, WO8, 0, [NC, jN8],
            [0, 0]
        ],
        CM8 = [3, cQ, HO8, 0, [tu1, sL8],
            [0, 64]
        ],
        $M8 = [3, cQ, DO8, 0, [],
            []
        ],
        orA = "unit",
        UM8 = [-3, zrQ, "CognitoIdentityServiceException", 0, [],
            []
        ];
    qN.TypeRegistry.for(zrQ).registerError(UM8, NN);
    var UrQ = [1, cQ, KN8, 0, () => $O8],
        wM8 = [1, cQ, AL8, 0, () => $rQ],
        qM8 = [1, cQ, GL8, 0, () => mO8],
        NM8 = [1, cQ, RL8, 0, () => AM8],
        LM8 = [1, cQ, XO8, 0, () => zM8],
        SqA = [2, cQ, CL8, 0, [0, 0],
            [() => zO8, 0]
        ],
        wrQ = [2, cQ, bL8, 0, 0, () => JM8],
        OM8 = [9, cQ, VN8, 0, () => wO8, () => crA],
        MM8 = [9, cQ, EN8, 0, () => NO8, () => LO8],
        RM8 = [9, cQ, $N8, 0, () => OO8, () => orA],
        _M8 = [9, cQ, LN8, 0, () => MO8, () => $rQ],
        jM8 = [9, cQ, qN8, 0, () => RO8, () => crA],
        TM8 = [9, cQ, PN8, 0, () => TO8, () => PO8],
        PM8 = [9, cQ, yN8, 0, () => yO8, () => vO8],
        SM8 = [9, cQ, kN8, 0, () => SO8, () => xO8],
        xM8 = [9, cQ, gN8, 0, () => fO8, () => hO8],
        yM8 = [9, cQ, uN8, 0, () => kO8, () => bO8],
        vM8 = [9, cQ, lN8, 0, () => gO8, () => uO8],
        kM8 = [9, cQ, VL8, 0, () => iO8, () => nO8],
        bM8 = [9, cQ, DL8, 0, () => aO8, () => oO8],
        fM8 = [9, cQ, UL8, 0, () => rO8, () => sO8],
        hM8 = [9, cQ, XL8, 0, () => tO8, () => eO8],
        gM8 = [9, cQ, LL8, 0, () => QM8, () => BM8],
        uM8 = [9, cQ, uL8, 0, () => IM8, () => orA],
        mM8 = [9, cQ, cL8, 0, () => WM8, () => KM8],
        dM8 = [9, cQ, eL8, 0, () => VM8, () => HM8],
        pM8 = [9, cQ, GO8, 0, () => FM8, () => orA],
        cM8 = [9, cQ, YO8, 0, () => EM8, () => orA],
        lM8 = [9, cQ, VO8, 0, () => CM8, () => $M8],
        iM8 = [9, cQ, KO8, 0, () => crA, () => crA];
    class Am1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "CreateIdentityPool", {}).n("CognitoIdentityClient", "CreateIdentityPoolCommand").sc(OM8).build() {}
    class Qm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "DeleteIdentities", {}).n("CognitoIdentityClient", "DeleteIdentitiesCommand").sc(MM8).build() {}
    class Bm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "DeleteIdentityPool", {}).n("CognitoIdentityClient", "DeleteIdentityPoolCommand").sc(RM8).build() {}
    class Gm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "DescribeIdentity", {}).n("CognitoIdentityClient", "DescribeIdentityCommand").sc(_M8).build() {}
    class Zm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "DescribeIdentityPool", {}).n("CognitoIdentityClient", "DescribeIdentityPoolCommand").sc(jM8).build() {}
    class Ym1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "GetCredentialsForIdentity", {}).n("CognitoIdentityClient", "GetCredentialsForIdentityCommand").sc(TM8).build() {}
    class Jm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "GetId", {}).n("CognitoIdentityClient", "GetIdCommand").sc(PM8).build() {}
    class Xm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "GetIdentityPoolRoles", {}).n("CognitoIdentityClient", "GetIdentityPoolRolesCommand").sc(SM8).build() {}
    class Im1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "GetOpenIdToken", {}).n("CognitoIdentityClient", "GetOpenIdTokenCommand").sc(xM8).build() {}
    class Wm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "GetOpenIdTokenForDeveloperIdentity", {}).n("CognitoIdentityClient", "GetOpenIdTokenForDeveloperIdentityCommand").sc(yM8).build() {}
    class Km1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "GetPrincipalTagAttributeMap", {}).n("CognitoIdentityClient", "GetPrincipalTagAttributeMapCommand").sc(vM8).build() {}
    class Vm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "ListIdentities", {}).n("CognitoIdentityClient", "ListIdentitiesCommand").sc(kM8).build() {}
    class rrA extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "ListIdentityPools", {}).n("CognitoIdentityClient", "ListIdentityPoolsCommand").sc(bM8).build() {}
    class Hm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "ListTagsForResource", {}).n("CognitoIdentityClient", "ListTagsForResourceCommand").sc(fM8).build() {}
    class Dm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "LookupDeveloperIdentity", {}).n("CognitoIdentityClient", "LookupDeveloperIdentityCommand").sc(hM8).build() {}
    class Fm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "MergeDeveloperIdentities", {}).n("CognitoIdentityClient", "MergeDeveloperIdentitiesCommand").sc(gM8).build() {}
    class Em1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "SetIdentityPoolRoles", {}).n("CognitoIdentityClient", "SetIdentityPoolRolesCommand").sc(uM8).build() {}
    class zm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "SetPrincipalTagAttributeMap", {}).n("CognitoIdentityClient", "SetPrincipalTagAttributeMapCommand").sc(mM8).build() {}
    class Cm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "TagResource", {}).n("CognitoIdentityClient", "TagResourceCommand").sc(dM8).build() {}
    class $m1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "UnlinkDeveloperIdentity", {}).n("CognitoIdentityClient", "UnlinkDeveloperIdentityCommand").sc(pM8).build() {}
    class Um1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "UnlinkIdentity", {}).n("CognitoIdentityClient", "UnlinkIdentityCommand").sc(cM8).build() {}
    class wm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "UntagResource", {}).n("CognitoIdentityClient", "UntagResourceCommand").sc(lM8).build() {}
    class qm1 extends $G.Command.classBuilder().ep(UX).m(function(A, Q, B, G) {
        return [gJ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSCognitoIdentityService", "UpdateIdentityPool", {}).n("CognitoIdentityClient", "UpdateIdentityPoolCommand").sc(iM8).build() {}
    var nM8 = {
        CreateIdentityPoolCommand: Am1,
        DeleteIdentitiesCommand: Qm1,
        DeleteIdentityPoolCommand: Bm1,
        DescribeIdentityCommand: Gm1,
        DescribeIdentityPoolCommand: Zm1,
        GetCredentialsForIdentityCommand: Ym1,
        GetIdCommand: Jm1,
        GetIdentityPoolRolesCommand: Xm1,
        GetOpenIdTokenCommand: Im1,
        GetOpenIdTokenForDeveloperIdentityCommand: Wm1,
        GetPrincipalTagAttributeMapCommand: Km1,
        ListIdentitiesCommand: Vm1,
        ListIdentityPoolsCommand: rrA,
        ListTagsForResourceCommand: Hm1,
        LookupDeveloperIdentityCommand: Dm1,
        MergeDeveloperIdentitiesCommand: Fm1,
        SetIdentityPoolRolesCommand: Em1,
        SetPrincipalTagAttributeMapCommand: zm1,
        TagResourceCommand: Cm1,
        UnlinkDeveloperIdentityCommand: $m1,
        UnlinkIdentityCommand: Um1,
        UntagResourceCommand: wm1,
        UpdateIdentityPoolCommand: qm1
    };
    class Nm1 extends lrA {}
    $G.createAggregatedClient(nM8, Nm1);
    var aM8 = prA.createPaginator(lrA, rrA, "NextToken", "NextToken", "MaxResults"),
        oM8 = {
            AUTHENTICATED_ROLE: "AuthenticatedRole",
            DENY: "Deny"
        },
        rM8 = {
            ACCESS_DENIED: "AccessDenied",
            INTERNAL_SERVER_ERROR: "InternalServerError"
        },
        sM8 = {
            CONTAINS: "Contains",
            EQUALS: "Equals",
            NOT_EQUAL: "NotEqual",
            STARTS_WITH: "StartsWith"
        },
        tM8 = {
            RULES: "Rules",
            TOKEN: "Token"
        };
    Object.defineProperty(Lm1, "$Command", {
        enumerable: !0,
        get: function() {
            return $G.Command
        }
    });
    Object.defineProperty(Lm1, "__Client", {
        enumerable: !0,
        get: function() {
            return $G.Client
        }
    });
    Lm1.AmbiguousRoleResolutionType = oM8;
    Lm1.CognitoIdentity = Nm1;
    Lm1.CognitoIdentityClient = lrA;
    Lm1.CognitoIdentityServiceException = NN;
    Lm1.ConcurrentModificationException = BrQ;
    Lm1.CreateIdentityPoolCommand = Am1;
    Lm1.DeleteIdentitiesCommand = Qm1;
    Lm1.DeleteIdentityPoolCommand = Bm1;
    Lm1.DescribeIdentityCommand = Gm1;
    Lm1.DescribeIdentityPoolCommand = Zm1;
    Lm1.DeveloperUserAlreadyRegisteredException = QrQ;
    Lm1.ErrorCode = rM8;
    Lm1.ExternalServiceException = eoQ;
    Lm1.GetCredentialsForIdentityCommand = Ym1;
    Lm1.GetIdCommand = Jm1;
    Lm1.GetIdentityPoolRolesCommand = Xm1;
    Lm1.GetOpenIdTokenCommand = Im1;
    Lm1.GetOpenIdTokenForDeveloperIdentityCommand = Wm1;
    Lm1.GetPrincipalTagAttributeMapCommand = Km1;
    Lm1.InternalErrorException = ioQ;
    Lm1.InvalidIdentityPoolConfigurationException = ArQ;
    Lm1.InvalidParameterException = noQ;
    Lm1.LimitExceededException = aoQ;
    Lm1.ListIdentitiesCommand = Vm1;
    Lm1.ListIdentityPoolsCommand = rrA;
    Lm1.ListTagsForResourceCommand = Hm1;
    Lm1.LookupDeveloperIdentityCommand = Dm1;
    Lm1.MappingRuleMatchType = sM8;
    Lm1.MergeDeveloperIdentitiesCommand = Fm1;
    Lm1.NotAuthorizedException = ooQ;
    Lm1.ResourceConflictException = roQ;
    Lm1.ResourceNotFoundException = toQ;
    Lm1.RoleMappingType = tM8;
    Lm1.SetIdentityPoolRolesCommand = Em1;
    Lm1.SetPrincipalTagAttributeMapCommand = zm1;
    Lm1.TagResourceCommand = Cm1;
    Lm1.TooManyRequestsException = soQ;
    Lm1.UnlinkDeveloperIdentityCommand = $m1;
    Lm1.UnlinkIdentityCommand = Um1;
    Lm1.UntagResourceCommand = wm1;
    Lm1.UpdateIdentityPoolCommand = qm1;
    Lm1.paginateListIdentityPools = aM8
});
