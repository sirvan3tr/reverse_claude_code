var piA = U((uiA) => {
    var LUA = sS1(),
        OUA = FC(),
        bRQ = Lj(),
        fRQ = tS1(),
        Ol = vJ(),
        Jx1 = OU(),
        uW6 = Oj(),
        dh = class A extends OUA.ServiceException {
            constructor(Q) {
                super(Q);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        hRQ = class A extends dh {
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
        gRQ = class A extends dh {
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
        uRQ = class A extends dh {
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
        mRQ = class A extends dh {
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
        dRQ = class A extends dh {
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
        pRQ = class A extends dh {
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
        cRQ = class A extends dh {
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
        mW6 = "Arn",
        dW6 = "AccessKeyId",
        pW6 = "AssumeRole",
        cW6 = "AssumedRoleId",
        lW6 = "AssumeRoleRequest",
        iW6 = "AssumeRoleResponse",
        Xx1 = "AssumedRoleUser",
        nW6 = "AssumeRoleWithWebIdentity",
        aW6 = "AssumeRoleWithWebIdentityRequest",
        oW6 = "AssumeRoleWithWebIdentityResponse",
        rW6 = "Audience",
        Ix1 = "Credentials",
        sW6 = "ContextAssertion",
        lRQ = "DurationSeconds",
        tW6 = "Expiration",
        eW6 = "ExternalId",
        AK6 = "ExpiredTokenException",
        QK6 = "IDPCommunicationErrorException",
        BK6 = "IDPRejectedClaimException",
        GK6 = "InvalidIdentityTokenException",
        ZK6 = "Key",
        YK6 = "MalformedPolicyDocumentException",
        iRQ = "Policy",
        nRQ = "PolicyArns",
        JK6 = "ProviderArn",
        XK6 = "ProvidedContexts",
        IK6 = "ProvidedContextsListType",
        WK6 = "ProvidedContext",
        KK6 = "PolicyDescriptorType",
        VK6 = "ProviderId",
        aRQ = "PackedPolicySize",
        HK6 = "PackedPolicyTooLargeException",
        DK6 = "Provider",
        oRQ = "RoleArn",
        FK6 = "RegionDisabledException",
        rRQ = "RoleSessionName",
        EK6 = "SecretAccessKey",
        zK6 = "SubjectFromWebIdentityToken",
        Wx1 = "SourceIdentity",
        CK6 = "SerialNumber",
        $K6 = "SessionToken",
        UK6 = "Tags",
        wK6 = "TokenCode",
        qK6 = "TransitiveTagKeys",
        NK6 = "Tag",
        LK6 = "Value",
        OK6 = "WebIdentityToken",
        MK6 = "arn",
        RK6 = "accessKeySecretType",
        wAA = "awsQueryError",
        qAA = "client",
        _K6 = "clientTokenType",
        NAA = "error",
        LAA = "httpError",
        OAA = "message",
        jK6 = "policyDescriptorListType",
        sRQ = "smithy.ts.sdk.synthetic.com.amazonaws.sts",
        TK6 = "tagListType",
        EG = "com.amazonaws.sts",
        PK6 = [0, EG, RK6, 8, 0],
        SK6 = [0, EG, _K6, 8, 0],
        tRQ = [3, EG, Xx1, 0, [cW6, mW6],
            [0, 0]
        ],
        xK6 = [3, EG, lW6, 0, [oRQ, rRQ, nRQ, iRQ, lRQ, UK6, qK6, eW6, CK6, wK6, Wx1, XK6],
            [0, 0, () => A_Q, 0, 1, () => aK6, 64, 0, 0, 0, 0, () => nK6]
        ],
        yK6 = [3, EG, iW6, 0, [Ix1, Xx1, aRQ, Wx1],
            [
                [() => eRQ, 0], () => tRQ, 1, 0
            ]
        ],
        vK6 = [3, EG, aW6, 0, [oRQ, rRQ, OK6, VK6, nRQ, iRQ, lRQ],
            [0, 0, [() => SK6, 0], 0, () => A_Q, 0, 1]
        ],
        kK6 = [3, EG, oW6, 0, [Ix1, zK6, Xx1, aRQ, DK6, rW6, Wx1],
            [
                [() => eRQ, 0], 0, () => tRQ, 1, 0, 0, 0
            ]
        ],
        eRQ = [3, EG, Ix1, 0, [dW6, EK6, $K6, tW6],
            [0, [() => PK6, 0], 0, 4]
        ],
        bK6 = [-3, EG, AK6, {
                [NAA]: qAA,
                [LAA]: 400,
                [wAA]: ["ExpiredTokenException", 400]
            },
            [OAA],
            [0]
        ];
    Ol.TypeRegistry.for(EG).registerError(bK6, hRQ);
    var fK6 = [-3, EG, QK6, {
            [NAA]: qAA,
            [LAA]: 400,
            [wAA]: ["IDPCommunicationError", 400]
        },
        [OAA],
        [0]
    ];
    Ol.TypeRegistry.for(EG).registerError(fK6, cRQ);
    var hK6 = [-3, EG, BK6, {
            [NAA]: qAA,
            [LAA]: 403,
            [wAA]: ["IDPRejectedClaim", 403]
        },
        [OAA],
        [0]
    ];
    Ol.TypeRegistry.for(EG).registerError(hK6, dRQ);
    var gK6 = [-3, EG, GK6, {
            [NAA]: qAA,
            [LAA]: 400,
            [wAA]: ["InvalidIdentityToken", 400]
        },
        [OAA],
        [0]
    ];
    Ol.TypeRegistry.for(EG).registerError(gK6, pRQ);
    var uK6 = [-3, EG, YK6, {
            [NAA]: qAA,
            [LAA]: 400,
            [wAA]: ["MalformedPolicyDocument", 400]
        },
        [OAA],
        [0]
    ];
    Ol.TypeRegistry.for(EG).registerError(uK6, gRQ);
    var mK6 = [-3, EG, HK6, {
            [NAA]: qAA,
            [LAA]: 400,
            [wAA]: ["PackedPolicyTooLarge", 400]
        },
        [OAA],
        [0]
    ];
    Ol.TypeRegistry.for(EG).registerError(mK6, uRQ);
    var dK6 = [3, EG, KK6, 0, [MK6],
            [0]
        ],
        pK6 = [3, EG, WK6, 0, [JK6, sW6],
            [0, 0]
        ],
        cK6 = [-3, EG, FK6, {
                [NAA]: qAA,
                [LAA]: 403,
                [wAA]: ["RegionDisabledException", 403]
            },
            [OAA],
            [0]
        ];
    Ol.TypeRegistry.for(EG).registerError(cK6, mRQ);
    var lK6 = [3, EG, NK6, 0, [ZK6, LK6],
            [0, 0]
        ],
        iK6 = [-3, sRQ, "STSServiceException", 0, [],
            []
        ];
    Ol.TypeRegistry.for(sRQ).registerError(iK6, dh);
    var A_Q = [1, EG, jK6, 0, () => dK6],
        nK6 = [1, EG, IK6, 0, () => pK6],
        aK6 = [1, EG, TK6, 0, () => lK6],
        oK6 = [9, EG, pW6, 0, () => xK6, () => yK6],
        rK6 = [9, EG, nW6, 0, () => vK6, () => kK6];
    class miA extends OUA.Command.classBuilder().ep(fRQ.commonParams).m(function(A, Q, B, G) {
        return [bRQ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").sc(oK6).build() {}
    class diA extends OUA.Command.classBuilder().ep(fRQ.commonParams).m(function(A, Q, B, G) {
        return [bRQ.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").sc(rK6).build() {}
    var sK6 = {
        AssumeRoleCommand: miA,
        AssumeRoleWithWebIdentityCommand: diA
    };
    class Kx1 extends LUA.STSClient {}
    OUA.createAggregatedClient(sK6, Kx1);
    var Q_Q = (A) => {
            if (typeof A?.Arn === "string") {
                let Q = A.Arn.split(":");
                if (Q.length > 4 && Q[4] !== "") return Q[4]
            }
            return
        },
        B_Q = async (A, Q, B, G = {}) => {
            let Z = typeof A === "function" ? await A() : A,
                Y = typeof Q === "function" ? await Q() : Q,
                J = await uW6.stsRegionDefaultResolver(G)();
            return B?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (credential provider clientConfig)`, `${Y} (contextual client)`, `${J} (STS default: AWS_REGION, profile region, or us-east-1)`), Z ?? Y ?? J
        }, tK6 = (A, Q) => {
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
                    } = A, z = await B_Q(H, A?.parentClientConfig?.region, F, {
                        logger: K,
                        profile: V
                    }), $ = !G_Q(D);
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
                } = await B.send(new miA(Y));
                if (!J || !J.AccessKeyId || !J.SecretAccessKey) throw Error(`Invalid response from STS.assumeRole call with role ${Y.RoleArn}`);
                let I = Q_Q(X),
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
                return Jx1.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE", "i"), W
            }
        }, eK6 = (A, Q) => {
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
                    } = A, F = await B_Q(K, A?.parentClientConfig?.region, H, {
                        logger: I,
                        profile: W
                    }), E = !G_Q(V);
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
                } = await B.send(new diA(G));
                if (!Z || !Z.AccessKeyId || !Z.SecretAccessKey) throw Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${G.RoleArn}`);
                let J = Q_Q(Y),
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
                if (J) Jx1.setCredentialFeature(X, "RESOLVED_ACCOUNT_ID", "T");
                return Jx1.setCredentialFeature(X, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k"), X
            }
        }, G_Q = (A) => {
            return A?.metadata?.handlerProtocol === "h2"
        }, Z_Q = (A, Q) => {
            if (!Q) return A;
            else return class extends A {
                constructor(G) {
                    super(G);
                    for (let Z of Q) this.middlewareStack.use(Z)
                }
            }
        }, Y_Q = (A = {}, Q) => tK6(A, Z_Q(LUA.STSClient, Q)), J_Q = (A = {}, Q) => eK6(A, Z_Q(LUA.STSClient, Q)), AV6 = (A) => (Q) => A({
            roleAssumer: Y_Q(Q),
            roleAssumerWithWebIdentity: J_Q(Q),
            ...Q
        });
    Object.defineProperty(uiA, "$Command", {
        enumerable: !0,
        get: function() {
            return OUA.Command
        }
    });
    uiA.AssumeRoleCommand = miA;
    uiA.AssumeRoleWithWebIdentityCommand = diA;
    uiA.ExpiredTokenException = hRQ;
    uiA.IDPCommunicationErrorException = cRQ;
    uiA.IDPRejectedClaimException = dRQ;
    uiA.InvalidIdentityTokenException = pRQ;
    uiA.MalformedPolicyDocumentException = gRQ;
    uiA.PackedPolicyTooLargeException = uRQ;
    uiA.RegionDisabledException = mRQ;
    uiA.STS = Kx1;
    uiA.STSServiceException = dh;
    uiA.decorateDefaultCredentialProvider = AV6;
    uiA.getDefaultRoleAssumer = Y_Q;
    uiA.getDefaultRoleAssumerWithWebIdentity = J_Q;
    Object.keys(LUA).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(uiA, A)) Object.defineProperty(uiA, A, {
            enumerable: !0,
            get: function() {
                return LUA[A]
            }
        })
    })
});
