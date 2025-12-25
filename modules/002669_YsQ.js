var YsQ = U((sy) => {
    var U_8 = sy && sy.__createBinding || (Object.create ? function(A, Q, B, G) {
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
        w_8 = sy && sy.__setModuleDefault || (Object.create ? function(A, Q) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: Q
            })
        } : function(A, Q) {
            A.default = Q
        }),
        q_8 = sy && sy.__importStar || function() {
            var A = function(Q) {
                return A = Object.getOwnPropertyNames || function(B) {
                    var G = [];
                    for (var Z in B)
                        if (Object.prototype.hasOwnProperty.call(B, Z)) G[G.length] = Z;
                    return G
                }, A(Q)
            };
            return function(Q) {
                if (Q && Q.__esModule) return Q;
                var B = {};
                if (Q != null) {
                    for (var G = A(Q), Z = 0; Z < G.length; Z++)
                        if (G[Z] !== "default") U_8(B, Q, G[Z])
                }
                return w_8(B, Q), B
            }
        }();
    Object.defineProperty(sy, "__esModule", {
        value: !0
    });
    sy.fromTemporaryCredentials = void 0;
    var N_8 = bG(),
        GsQ = KK(),
        L_8 = "us-east-1",
        O_8 = (A, Q, B) => {
            let G;
            return async (Z = {}) => {
                let {
                    callerClientConfig: Y
                } = Z, J = A.clientConfig?.profile ?? Y?.profile, X = A.logger ?? Y?.logger;
                X?.debug("@aws-sdk/credential-providers - fromTemporaryCredentials (STS)");
                let I = {
                    ...A.params,
                    RoleSessionName: A.params.RoleSessionName ?? "aws-sdk-js-" + Date.now()
                };
                if (I?.SerialNumber) {
                    if (!A.mfaCodeProvider) throw new GsQ.CredentialsProviderError("Temporary credential requires multi-factor authentication, but no MFA code callback was provided.", {
                        tryNextLink: !1,
                        logger: X
                    });
                    I.TokenCode = await A.mfaCodeProvider(I?.SerialNumber)
                }
                let {
                    AssumeRoleCommand: W,
                    STSClient: K
                } = await Promise.resolve().then(() => q_8(BsQ()));
                if (!G) {
                    let H = typeof Q === "function" ? Q() : void 0,
                        D = [A.masterCredentials, A.clientConfig?.credentials, void Y?.credentials, Y?.credentialDefaultProvider?.(), H],
                        F = "STS client default credentials";
                    if (D[0]) F = "options.masterCredentials";
                    else if (D[1]) F = "options.clientConfig.credentials";
                    else if (D[2]) throw F = "caller client's credentials", Error("fromTemporaryCredentials recursion in callerClientConfig.credentials");
                    else if (D[3]) F = "caller client's credentialDefaultProvider";
                    else if (D[4]) F = "AWS SDK default credentials";
                    let E = [A.clientConfig?.region, Y?.region, await B?.({
                            profile: J
                        }), L_8],
                        z = "default partition's default region";
                    if (E[0]) z = "options.clientConfig.region";
                    else if (E[1]) z = "caller client's region";
                    else if (E[2]) z = "file or env region";
                    let $ = [ZsQ(A.clientConfig?.requestHandler), ZsQ(Y?.requestHandler)],
                        L = "STS default requestHandler";
                    if ($[0]) L = "options.clientConfig.requestHandler";
                    else if ($[1]) L = "caller client's requestHandler";
                    X?.debug?.(`@aws-sdk/credential-providers - fromTemporaryCredentials STS client init with ${z}=${await(0,N_8.normalizeProvider)(AsA(E))()}, ${F}, ${L}.`), G = new K({
                        userAgentAppId: Y?.userAgentAppId,
                        ...A.clientConfig,
                        credentials: AsA(D),
                        logger: X,
                        profile: J,
                        region: AsA(E),
                        requestHandler: AsA($)
                    })
                }
                if (A.clientPlugins)
                    for (let H of A.clientPlugins) G.middlewareStack.use(H);
                let {
                    Credentials: V
                } = await G.send(new W(I));
                if (!V || !V.AccessKeyId || !V.SecretAccessKey) throw new GsQ.CredentialsProviderError(`Invalid response from STS.assumeRole call with role ${I.RoleArn}`, {
                    logger: X
                });
                return {
                    accessKeyId: V.AccessKeyId,
                    secretAccessKey: V.SecretAccessKey,
                    sessionToken: V.SessionToken,
                    expiration: V.Expiration,
                    credentialScope: V.CredentialScope
                }
            }
        };
    sy.fromTemporaryCredentials = O_8;
    var ZsQ = (A) => {
            return A?.metadata?.handlerProtocol === "h2" ? void 0 : A
        },
        AsA = (A) => {
            for (let Q of A)
                if (Q !== void 0) return Q
        }
});
