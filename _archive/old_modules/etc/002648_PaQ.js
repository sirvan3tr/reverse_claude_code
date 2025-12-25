var PaQ = U((yrA) => {
    var NqA = Qu1(),
        uU = z1A(),
        cj = Lj(),
        lj = Bu1(),
        wN = vJ(),
        Hu1 = OU(),
        Rz8 = Oj(),
        mU = class A extends uU.ServiceException {
            constructor(Q) {
                super(Q);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        BaQ = class A extends mU {
            name = "ExpiredTokenException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "ExpiredTokenException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        GaQ = class A extends mU {
            name = "MalformedPolicyDocumentException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "MalformedPolicyDocumentException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        ZaQ = class A extends mU {
            name = "PackedPolicyTooLargeException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "PackedPolicyTooLargeException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        YaQ = class A extends mU {
            name = "RegionDisabledException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "RegionDisabledException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        JaQ = class A extends mU {
            name = "IDPRejectedClaimException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "IDPRejectedClaimException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        XaQ = class A extends mU {
            name = "InvalidIdentityTokenException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "InvalidIdentityTokenException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        IaQ = class A extends mU {
            name = "IDPCommunicationErrorException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "IDPCommunicationErrorException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        WaQ = class A extends mU {
            name = "InvalidAuthorizationMessageException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "InvalidAuthorizationMessageException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        KaQ = class A extends mU {
            name = "ExpiredTradeInTokenException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "ExpiredTradeInTokenException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        VaQ = class A extends mU {
            name = "JWTPayloadSizeExceededException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "JWTPayloadSizeExceededException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        HaQ = class A extends mU {
            name = "OutboundWebIdentityFederationDisabledException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "OutboundWebIdentityFederationDisabledException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        DaQ = class A extends mU {
            name = "SessionDurationEscalationException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "SessionDurationEscalationException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        Du1 = "Arn",
        FaQ = "AccessKeyId",
        _z8 = "AssumedPrincipal",
        jz8 = "AssumeRole",
        Tz8 = "AssumedRoleId",
        Pz8 = "AssumeRoleRequest",
        Sz8 = "AssumeRoleResponse",
        xz8 = "AssumeRootRequest",
        yz8 = "AssumeRootResponse",
        vrA = "AssumedRoleUser",
        vz8 = "AssumeRoleWithSAML",
        kz8 = "AssumeRoleWithSAMLRequest",
        bz8 = "AssumeRoleWithSAMLResponse",
        fz8 = "AssumeRoleWithWebIdentity",
        hz8 = "AssumeRoleWithWebIdentityRequest",
        gz8 = "AssumeRoleWithWebIdentityResponse",
        uz8 = "AssumeRoot",
        EaQ = "Account",
        Fu1 = "Audience",
        Fi = "Credentials",
        mz8 = "ContextAssertion",
        dz8 = "DecodeAuthorizationMessage",
        pz8 = "DecodeAuthorizationMessageRequest",
        cz8 = "DecodeAuthorizationMessageResponse",
        lz8 = "DecodedMessage",
        $1A = "DurationSeconds",
        zaQ = "Expiration",
        iz8 = "ExternalId",
        nz8 = "EncodedMessage",
        az8 = "ExpiredTokenException",
        oz8 = "ExpiredTradeInTokenException",
        CaQ = "FederatedUser",
        rz8 = "FederatedUserId",
        sz8 = "GetAccessKeyInfo",
        tz8 = "GetAccessKeyInfoRequest",
        ez8 = "GetAccessKeyInfoResponse",
        AC8 = "GetCallerIdentity",
        QC8 = "GetCallerIdentityRequest",
        BC8 = "GetCallerIdentityResponse",
        GC8 = "GetDelegatedAccessToken",
        ZC8 = "GetDelegatedAccessTokenRequest",
        YC8 = "GetDelegatedAccessTokenResponse",
        JC8 = "GetFederationToken",
        XC8 = "GetFederationTokenRequest",
        IC8 = "GetFederationTokenResponse",
        WC8 = "GetSessionToken",
        KC8 = "GetSessionTokenRequest",
        VC8 = "GetSessionTokenResponse",
        HC8 = "GetWebIdentityToken",
        DC8 = "GetWebIdentityTokenRequest",
        FC8 = "GetWebIdentityTokenResponse",
        EC8 = "Issuer",
        zC8 = "InvalidAuthorizationMessageException",
        CC8 = "IDPCommunicationErrorException",
        $C8 = "IDPRejectedClaimException",
        UC8 = "InvalidIdentityTokenException",
        wC8 = "JWTPayloadSizeExceededException",
        qC8 = "Key",
        NC8 = "MalformedPolicyDocumentException",
        LC8 = "Name",
        OC8 = "NameQualifier",
        MC8 = "OutboundWebIdentityFederationDisabledException",
        krA = "Policy",
        brA = "PolicyArns",
        RC8 = "PrincipalArn",
        _C8 = "ProviderArn",
        jC8 = "ProvidedContexts",
        TC8 = "ProvidedContextsListType",
        PC8 = "ProvidedContext",
        SC8 = "PolicyDescriptorType",
        xC8 = "ProviderId",
        LqA = "PackedPolicySize",
        yC8 = "PackedPolicyTooLargeException",
        vC8 = "Provider",
        Eu1 = "RoleArn",
        kC8 = "RegionDisabledException",
        $aQ = "RoleSessionName",
        bC8 = "Subject",
        fC8 = "SigningAlgorithm",
        hC8 = "SecretAccessKey",
        gC8 = "SAMLAssertion",
        uC8 = "SAMLAssertionType",
        mC8 = "SessionDurationEscalationException",
        dC8 = "SubjectFromWebIdentityToken",
        OqA = "SourceIdentity",
        UaQ = "SerialNumber",
        pC8 = "SubjectType",
        cC8 = "SessionToken",
        zu1 = "Tags",
        waQ = "TokenCode",
        lC8 = "TradeInToken",
        iC8 = "TargetPrincipal",
        nC8 = "TaskPolicyArn",
        aC8 = "TransitiveTagKeys",
        oC8 = "Tag",
        rC8 = "UserId",
        sC8 = "Value",
        qaQ = "WebIdentityToken",
        tC8 = "arn",
        eC8 = "accessKeySecretType",
        wM = "awsQueryError",
        qM = "client",
        A$8 = "clientTokenType",
        NM = "error",
        LM = "httpError",
        OM = "message",
        Q$8 = "policyDescriptorListType",
        NaQ = "smithy.ts.sdk.synthetic.com.amazonaws.sts",
        B$8 = "tradeInTokenType",
        G$8 = "tagListType",
        Z$8 = "webIdentityTokenType",
        O2 = "com.amazonaws.sts",
        Y$8 = [0, O2, eC8, 8, 0],
        J$8 = [0, O2, A$8, 8, 0],
        X$8 = [0, O2, uC8, 8, 0],
        I$8 = [0, O2, B$8, 8, 0],
        W$8 = [0, O2, Z$8, 8, 0],
        Cu1 = [3, O2, vrA, 0, [Tz8, Du1],
            [0, 0]
        ],
        K$8 = [3, O2, Pz8, 0, [Eu1, $aQ, brA, krA, $1A, zu1, aC8, iz8, UaQ, waQ, OqA, jC8],
            [0, 0, () => frA, 0, 1, () => $u1, 64, 0, 0, 0, 0, () => a$8]
        ],
        V$8 = [3, O2, Sz8, 0, [Fi, vrA, LqA, OqA],
            [
                [() => U1A, 0], () => Cu1, 1, 0
            ]
        ],
        H$8 = [3, O2, kz8, 0, [Eu1, RC8, gC8, brA, krA, $1A],
            [0, 0, [() => X$8, 0], () => frA, 0, 1]
        ],
        D$8 = [3, O2, bz8, 0, [Fi, vrA, LqA, bC8, pC8, EC8, Fu1, OC8, OqA],
            [
                [() => U1A, 0], () => Cu1, 1, 0, 0, 0, 0, 0, 0
            ]
        ],
        F$8 = [3, O2, hz8, 0, [Eu1, $aQ, qaQ, xC8, brA, krA, $1A],
            [0, 0, [() => J$8, 0], 0, () => frA, 0, 1]
        ],
        E$8 = [3, O2, gz8, 0, [Fi, dC8, vrA, LqA, vC8, Fu1, OqA],
            [
                [() => U1A, 0], 0, () => Cu1, 1, 0, 0, 0
            ]
        ],
        z$8 = [3, O2, xz8, 0, [iC8, nC8, $1A],
            [0, () => LaQ, 1]
        ],
        C$8 = [3, O2, yz8, 0, [Fi, OqA],
            [
                [() => U1A, 0], 0
            ]
        ],
        U1A = [3, O2, Fi, 0, [FaQ, hC8, cC8, zaQ],
            [0, [() => Y$8, 0], 0, 4]
        ],
        $$8 = [3, O2, pz8, 0, [nz8],
            [0]
        ],
        U$8 = [3, O2, cz8, 0, [lz8],
            [0]
        ],
        w$8 = [-3, O2, az8, {
                [NM]: qM,
                [LM]: 400,
                [wM]: ["ExpiredTokenException", 400]
            },
            [OM],
            [0]
        ];
    wN.TypeRegistry.for(O2).registerError(w$8, BaQ);
    var q$8 = [-3, O2, oz8, {
            [NM]: qM,
            [LM]: 400,
            [wM]: ["ExpiredTradeInTokenException", 400]
        },
        [OM],
        [0]
    ];
    wN.TypeRegistry.for(O2).registerError(q$8, KaQ);
    var N$8 = [3, O2, CaQ, 0, [rz8, Du1],
            [0, 0]
        ],
        L$8 = [3, O2, tz8, 0, [FaQ],
            [0]
        ],
        O$8 = [3, O2, ez8, 0, [EaQ],
            [0]
        ],
        M$8 = [3, O2, QC8, 0, [],
            []
        ],
        R$8 = [3, O2, BC8, 0, [rC8, EaQ, Du1],
            [0, 0, 0]
        ],
        _$8 = [3, O2, ZC8, 0, [lC8],
            [
                [() => I$8, 0]
            ]
        ],
        j$8 = [3, O2, YC8, 0, [Fi, LqA, _z8],
            [
                [() => U1A, 0], 1, 0
            ]
        ],
        T$8 = [3, O2, XC8, 0, [LC8, krA, brA, $1A, zu1],
            [0, 0, () => frA, 1, () => $u1]
        ],
        P$8 = [3, O2, IC8, 0, [Fi, CaQ, LqA],
            [
                [() => U1A, 0], () => N$8, 1
            ]
        ],
        S$8 = [3, O2, KC8, 0, [$1A, UaQ, waQ],
            [1, 0, 0]
        ],
        x$8 = [3, O2, VC8, 0, [Fi],
            [
                [() => U1A, 0]
            ]
        ],
        y$8 = [3, O2, DC8, 0, [Fu1, $1A, fC8, zu1],
            [64, 1, 0, () => $u1]
        ],
        v$8 = [3, O2, FC8, 0, [qaQ, zaQ],
            [
                [() => W$8, 0], 4
            ]
        ],
        k$8 = [-3, O2, CC8, {
                [NM]: qM,
                [LM]: 400,
                [wM]: ["IDPCommunicationError", 400]
            },
            [OM],
            [0]
        ];
    wN.TypeRegistry.for(O2).registerError(k$8, IaQ);
    var b$8 = [-3, O2, $C8, {
            [NM]: qM,
            [LM]: 403,
            [wM]: ["IDPRejectedClaim", 403]
        },
        [OM],
        [0]
    ];
    wN.TypeRegistry.for(O2).registerError(b$8, JaQ);
    var f$8 = [-3, O2, zC8, {
            [NM]: qM,
            [LM]: 400,
            [wM]: ["InvalidAuthorizationMessageException", 400]
        },
        [OM],
        [0]
    ];
    wN.TypeRegistry.for(O2).registerError(f$8, WaQ);
    var h$8 = [-3, O2, UC8, {
            [NM]: qM,
            [LM]: 400,
            [wM]: ["InvalidIdentityToken", 400]
        },
        [OM],
        [0]
    ];
    wN.TypeRegistry.for(O2).registerError(h$8, XaQ);
    var g$8 = [-3, O2, wC8, {
            [NM]: qM,
            [LM]: 400,
            [wM]: ["JWTPayloadSizeExceededException", 400]
        },
        [OM],
        [0]
    ];
    wN.TypeRegistry.for(O2).registerError(g$8, VaQ);
    var u$8 = [-3, O2, NC8, {
            [NM]: qM,
            [LM]: 400,
            [wM]: ["MalformedPolicyDocument", 400]
        },
        [OM],
        [0]
    ];
    wN.TypeRegistry.for(O2).registerError(u$8, GaQ);
    var m$8 = [-3, O2, MC8, {
            [NM]: qM,
            [LM]: 403,
            [wM]: ["OutboundWebIdentityFederationDisabledException", 403]
        },
        [OM],
        [0]
    ];
    wN.TypeRegistry.for(O2).registerError(m$8, HaQ);
    var d$8 = [-3, O2, yC8, {
            [NM]: qM,
            [LM]: 400,
            [wM]: ["PackedPolicyTooLarge", 400]
        },
        [OM],
        [0]
    ];
    wN.TypeRegistry.for(O2).registerError(d$8, ZaQ);
    var LaQ = [3, O2, SC8, 0, [tC8],
            [0]
        ],
        p$8 = [3, O2, PC8, 0, [_C8, mz8],
            [0, 0]
        ],
        c$8 = [-3, O2, kC8, {
                [NM]: qM,
                [LM]: 403,
                [wM]: ["RegionDisabledException", 403]
            },
            [OM],
            [0]
        ];
    wN.TypeRegistry.for(O2).registerError(c$8, YaQ);
    var l$8 = [-3, O2, mC8, {
            [NM]: qM,
            [LM]: 403,
            [wM]: ["SessionDurationEscalationException", 403]
        },
        [OM],
        [0]
    ];
    wN.TypeRegistry.for(O2).registerError(l$8, DaQ);
    var i$8 = [3, O2, oC8, 0, [qC8, sC8],
            [0, 0]
        ],
        n$8 = [-3, NaQ, "STSServiceException", 0, [],
            []
        ];
    wN.TypeRegistry.for(NaQ).registerError(n$8, mU);
    var frA = [1, O2, Q$8, 0, () => LaQ],
        a$8 = [1, O2, TC8, 0, () => p$8],
        $u1 = [1, O2, G$8, 0, () => i$8],
        o$8 = [9, O2, jz8, 0, () => K$8, () => V$8],
        r$8 = [9, O2, vz8, 0, () => H$8, () => D$8],
        s$8 = [9, O2, fz8, 0, () => F$8, () => E$8],
        t$8 = [9, O2, uz8, 0, () => z$8, () => C$8],
        e$8 = [9, O2, dz8, 0, () => $$8, () => U$8],
        AU8 = [9, O2, sz8, 0, () => L$8, () => O$8],
        QU8 = [9, O2, AC8, 0, () => M$8, () => R$8],
        BU8 = [9, O2, GC8, 0, () => _$8, () => j$8],
        GU8 = [9, O2, JC8, 0, () => T$8, () => P$8],
        ZU8 = [9, O2, WC8, 0, () => S$8, () => x$8],
        YU8 = [9, O2, HC8, 0, () => y$8, () => v$8];
    class hrA extends uU.Command.classBuilder().ep(lj.commonParams).m(function(A, Q, B, G) {
        return [cj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").sc(o$8).build() {}
    class Uu1 extends uU.Command.classBuilder().ep(lj.commonParams).m(function(A, Q, B, G) {
        return [cj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithSAML", {}).n("STSClient", "AssumeRoleWithSAMLCommand").sc(r$8).build() {}
    class grA extends uU.Command.classBuilder().ep(lj.commonParams).m(function(A, Q, B, G) {
        return [cj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").sc(s$8).build() {}
    class wu1 extends uU.Command.classBuilder().ep(lj.commonParams).m(function(A, Q, B, G) {
        return [cj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSSecurityTokenServiceV20110615", "AssumeRoot", {}).n("STSClient", "AssumeRootCommand").sc(t$8).build() {}
    class qu1 extends uU.Command.classBuilder().ep(lj.commonParams).m(function(A, Q, B, G) {
        return [cj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSSecurityTokenServiceV20110615", "DecodeAuthorizationMessage", {}).n("STSClient", "DecodeAuthorizationMessageCommand").sc(e$8).build() {}
    class Nu1 extends uU.Command.classBuilder().ep(lj.commonParams).m(function(A, Q, B, G) {
        return [cj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSSecurityTokenServiceV20110615", "GetAccessKeyInfo", {}).n("STSClient", "GetAccessKeyInfoCommand").sc(AU8).build() {}
    class Lu1 extends uU.Command.classBuilder().ep(lj.commonParams).m(function(A, Q, B, G) {
        return [cj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSSecurityTokenServiceV20110615", "GetCallerIdentity", {}).n("STSClient", "GetCallerIdentityCommand").sc(QU8).build() {}
    class Ou1 extends uU.Command.classBuilder().ep(lj.commonParams).m(function(A, Q, B, G) {
        return [cj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSSecurityTokenServiceV20110615", "GetDelegatedAccessToken", {}).n("STSClient", "GetDelegatedAccessTokenCommand").sc(BU8).build() {}
    class Mu1 extends uU.Command.classBuilder().ep(lj.commonParams).m(function(A, Q, B, G) {
        return [cj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSSecurityTokenServiceV20110615", "GetFederationToken", {}).n("STSClient", "GetFederationTokenCommand").sc(GU8).build() {}
    class Ru1 extends uU.Command.classBuilder().ep(lj.commonParams).m(function(A, Q, B, G) {
        return [cj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSSecurityTokenServiceV20110615", "GetSessionToken", {}).n("STSClient", "GetSessionTokenCommand").sc(ZU8).build() {}
    class _u1 extends uU.Command.classBuilder().ep(lj.commonParams).m(function(A, Q, B, G) {
        return [cj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSSecurityTokenServiceV20110615", "GetWebIdentityToken", {}).n("STSClient", "GetWebIdentityTokenCommand").sc(YU8).build() {}
    var JU8 = {
        AssumeRoleCommand: hrA,
        AssumeRoleWithSAMLCommand: Uu1,
        AssumeRoleWithWebIdentityCommand: grA,
        AssumeRootCommand: wu1,
        DecodeAuthorizationMessageCommand: qu1,
        GetAccessKeyInfoCommand: Nu1,
        GetCallerIdentityCommand: Lu1,
        GetDelegatedAccessTokenCommand: Ou1,
        GetFederationTokenCommand: Mu1,
        GetSessionTokenCommand: Ru1,
        GetWebIdentityTokenCommand: _u1
    };
    class ju1 extends NqA.STSClient {}
    uU.createAggregatedClient(JU8, ju1);
    var OaQ = (A) => {
            if (typeof A?.Arn === "string") {
                let Q = A.Arn.split(":");
                if (Q.length > 4 && Q[4] !== "") return Q[4]
            }
            return
        },
        MaQ = async (A, Q, B, G = {}) => {
            let Z = typeof A === "function" ? await A() : A,
                Y = typeof Q === "function" ? await Q() : Q,
                J = await Rz8.stsRegionDefaultResolver(G)();
            return B?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (credential provider clientConfig)`, `${Y} (contextual client)`, `${J} (STS default: AWS_REGION, profile region, or us-east-1)`), Z ?? Y ?? J
        }, XU8 = (A, Q) => {
            let B, G;
            return async (Z, Y) => {
                if (G = Z, !B) {
                    let {
                        logger: K = A?.parentClientConfig?.logger,
                        profile: V = A?.parentClientConfig?.profile,
                        region: H,
                        requestHandler: D = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: F,
                        userAgentAppId: E = A?.parentClientConfig?.userAgentAppId
                    } = A, z = await MaQ(H, A?.parentClientConfig?.region, F, {
                        logger: K,
                        profile: V
                    }), $ = !RaQ(D);
                    B = new Q({
                        ...A,
                        userAgentAppId: E,
                        profile: V,
                        credentialDefaultProvider: () => async () => G,
                        region: z,
                        requestHandler: $ ? D : void 0,
                        logger: K
                    })
                }
                let {
                    Credentials: J,
                    AssumedRoleUser: X
                } = await B.send(new hrA(Y));
                if (!J || !J.AccessKeyId || !J.SecretAccessKey) throw Error(`Invalid response from STS.assumeRole call with role ${Y.RoleArn}`);
                let I = OaQ(X),
                    W = {
                        accessKeyId: J.AccessKeyId,
                        secretAccessKey: J.SecretAccessKey,
                        sessionToken: J.SessionToken,
                        expiration: J.Expiration,
                        ...J.CredentialScope && {
                            credentialScope: J.CredentialScope
                        },
                        ...I && {
                            accountId: I
                        }
                    };
                return Hu1.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE", "i"), W
            }
        }, IU8 = (A, Q) => {
            let B;
            return async (G) => {
                if (!B) {
                    let {
                        logger: I = A?.parentClientConfig?.logger,
                        profile: W = A?.parentClientConfig?.profile,
                        region: K,
                        requestHandler: V = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: H,
                        userAgentAppId: D = A?.parentClientConfig?.userAgentAppId
                    } = A, F = await MaQ(K, A?.parentClientConfig?.region, H, {
                        logger: I,
                        profile: W
                    }), E = !RaQ(V);
                    B = new Q({
                        ...A,
                        userAgentAppId: D,
                        profile: W,
                        region: F,
                        requestHandler: E ? V : void 0,
                        logger: I
                    })
                }
                let {
                    Credentials: Z,
                    AssumedRoleUser: Y
                } = await B.send(new grA(G));
                if (!Z || !Z.AccessKeyId || !Z.SecretAccessKey) throw Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${G.RoleArn}`);
                let J = OaQ(Y),
                    X = {
                        accessKeyId: Z.AccessKeyId,
                        secretAccessKey: Z.SecretAccessKey,
                        sessionToken: Z.SessionToken,
                        expiration: Z.Expiration,
                        ...Z.CredentialScope && {
                            credentialScope: Z.CredentialScope
                        },
                        ...J && {
                            accountId: J
                        }
                    };
                if (J) Hu1.setCredentialFeature(X, "RESOLVED_ACCOUNT_ID", "T");
                return Hu1.setCredentialFeature(X, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k"), X
            }
        }, RaQ = (A) => {
            return A?.metadata?.handlerProtocol === "h2"
        }, _aQ = (A, Q) => {
            if (!Q) return A;
            else return class extends A {
                constructor(G) {
                    super(G);
                    for (let Z of Q) this.middlewareStack.use(Z)
                }
            }
        }, jaQ = (A = {}, Q) => XU8(A, _aQ(NqA.STSClient, Q)), TaQ = (A = {}, Q) => IU8(A, _aQ(NqA.STSClient, Q)), WU8 = (A) => (Q) => A({
            roleAssumer: jaQ(Q),
            roleAssumerWithWebIdentity: TaQ(Q),
            ...Q
        });
    Object.defineProperty(yrA, "$Command", {
        enumerable: !0,
        get: function() {
            return uU.Command
        }
    });
    yrA.AssumeRoleCommand = hrA;
    yrA.AssumeRoleWithSAMLCommand = Uu1;
    yrA.AssumeRoleWithWebIdentityCommand = grA;
    yrA.AssumeRootCommand = wu1;
    yrA.DecodeAuthorizationMessageCommand = qu1;
    yrA.ExpiredTokenException = BaQ;
    yrA.ExpiredTradeInTokenException = KaQ;
    yrA.GetAccessKeyInfoCommand = Nu1;
    yrA.GetCallerIdentityCommand = Lu1;
    yrA.GetDelegatedAccessTokenCommand = Ou1;
    yrA.GetFederationTokenCommand = Mu1;
    yrA.GetSessionTokenCommand = Ru1;
    yrA.GetWebIdentityTokenCommand = _u1;
    yrA.IDPCommunicationErrorException = IaQ;
    yrA.IDPRejectedClaimException = JaQ;
    yrA.InvalidAuthorizationMessageException = WaQ;
    yrA.InvalidIdentityTokenException = XaQ;
    yrA.JWTPayloadSizeExceededException = VaQ;
    yrA.MalformedPolicyDocumentException = GaQ;
    yrA.OutboundWebIdentityFederationDisabledException = HaQ;
    yrA.PackedPolicyTooLargeException = ZaQ;
    yrA.RegionDisabledException = YaQ;
    yrA.STS = ju1;
    yrA.STSServiceException = mU;
    yrA.SessionDurationEscalationException = DaQ;
    yrA.decorateDefaultCredentialProvider = WU8;
    yrA.getDefaultRoleAssumer = jaQ;
    yrA.getDefaultRoleAssumerWithWebIdentity = TaQ;
    Object.keys(NqA).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(yrA, A)) Object.defineProperty(yrA, A, {
            enumerable: !0,
            get: function() {
                return NqA[A]
            }
        })
    })
});
