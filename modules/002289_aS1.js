var aS1 = U((pI6) => {
    var gI6 = OU(),
        ql = KK(),
        iS1 = Ky(),
        uI6 = TOQ(),
        hiA = LA("node:crypto"),
        cS1 = LA("node:fs"),
        mI6 = LA("node:os"),
        lS1 = LA("node:path");
    class nS1 {
        profileData;
        init;
        callerClientConfig;
        static REFRESH_THRESHOLD = 300000;
        constructor(A, Q, B) {
            this.profileData = A, this.init = Q, this.callerClientConfig = B
        }
        async loadCredentials() {
            let A = await this.loadToken();
            if (!A) throw new ql.CredentialsProviderError(`Failed to load a token for session ${this.loginSession}, please re-authenticate using aws login`, {
                tryNextLink: !1,
                logger: this.logger
            });
            let Q = A.accessToken,
                B = Date.now();
            if (new Date(Q.expiresAt).getTime() - B <= nS1.REFRESH_THRESHOLD) return this.refresh(A);
            return {
                accessKeyId: Q.accessKeyId,
                secretAccessKey: Q.secretAccessKey,
                sessionToken: Q.sessionToken,
                accountId: Q.accountId,
                expiration: new Date(Q.expiresAt)
            }
        }
        get logger() {
            return this.init?.logger
        }
        get loginSession() {
            return this.profileData.login_session
        }
        async refresh(A) {
            let {
                SigninClient: Q,
                CreateOAuth2TokenCommand: B
            } = await Promise.resolve().then(() => l(TMQ())), {
                logger: G,
                userAgentAppId: Z
            } = this.callerClientConfig ?? {}, J = ((K) => {
                return K?.metadata?.handlerProtocol === "h2"
            })(this.callerClientConfig?.requestHandler) ? void 0 : this.callerClientConfig?.requestHandler, X = this.profileData.region ?? await this.callerClientConfig?.region?.() ?? process.env.AWS_REGION, I = new Q({
                credentials: {
                    accessKeyId: "",
                    secretAccessKey: ""
                },
                region: X,
                requestHandler: J,
                logger: G,
                userAgentAppId: Z,
                ...this.init?.clientConfig
            });
            this.createDPoPInterceptor(I.middlewareStack);
            let W = {
                tokenInput: {
                    clientId: A.clientId,
                    refreshToken: A.refreshToken,
                    grantType: "refresh_token"
                }
            };
            try {
                let K = await I.send(new B(W)),
                    {
                        accessKeyId: V,
                        secretAccessKey: H,
                        sessionToken: D
                    } = K.tokenOutput?.accessToken ?? {},
                    {
                        refreshToken: F,
                        expiresIn: E
                    } = K.tokenOutput ?? {};
                if (!V || !H || !D || !F) throw new ql.CredentialsProviderError("Token refresh response missing required fields", {
                    logger: this.logger,
                    tryNextLink: !1
                });
                let z = (E ?? 900) * 1000,
                    $ = new Date(Date.now() + z),
                    L = {
                        ...A,
                        accessToken: {
                            ...A.accessToken,
                            accessKeyId: V,
                            secretAccessKey: H,
                            sessionToken: D,
                            expiresAt: $.toISOString()
                        },
                        refreshToken: F
                    };
                await this.saveToken(L);
                let N = L.accessToken;
                return {
                    accessKeyId: N.accessKeyId,
                    secretAccessKey: N.secretAccessKey,
                    sessionToken: N.sessionToken,
                    accountId: N.accountId,
                    expiration: $
                }
            } catch (K) {
                if (K.name === "AccessDeniedException") {
                    let V = K.error,
                        H;
                    switch (V) {
                        case "TOKEN_EXPIRED":
                            H = "Your session has expired. Please reauthenticate.";
                            break;
                        case "USER_CREDENTIALS_CHANGED":
                            H = "Unable to refresh credentials because of a change in your password. Please reauthenticate with your new password.";
                            break;
                        case "INSUFFICIENT_PERMISSIONS":
                            H = "Unable to refresh credentials due to insufficient permissions. You may be missing permission for the 'CreateOAuth2Token' action.";
                            break;
                        default:
                            H = `Failed to refresh token: ${String(K)}. Please re-authenticate using \`aws login\``
                    }
                    throw new ql.CredentialsProviderError(H, {
                        logger: this.logger,
                        tryNextLink: !1
                    })
                }
                throw new ql.CredentialsProviderError(`Failed to refresh token: ${String(K)}. Please re-authenticate using aws login`, {
                    logger: this.logger
                })
            }
        }
        async loadToken() {
            let A = this.getTokenFilePath();
            try {
                let Q;
                try {
                    Q = await iS1.readFile(A, {
                        ignoreCache: this.init?.ignoreCache
                    })
                } catch {
                    Q = await cS1.promises.readFile(A, "utf8")
                }
                let B = JSON.parse(Q),
                    G = ["accessToken", "clientId", "refreshToken", "dpopKey"].filter((Z) => !B[Z]);
                if (!B.accessToken?.accountId) G.push("accountId");
                if (G.length > 0) throw new ql.CredentialsProviderError(`Token validation failed, missing fields: ${G.join(", ")}`, {
                    logger: this.logger,
                    tryNextLink: !1
                });
                return B
            } catch (Q) {
                throw new ql.CredentialsProviderError(`Failed to load token from ${A}: ${String(Q)}`, {
                    logger: this.logger,
                    tryNextLink: !1
                })
            }
        }
        async saveToken(A) {
            let Q = this.getTokenFilePath(),
                B = lS1.dirname(Q);
            try {
                await cS1.promises.mkdir(B, {
                    recursive: !0
                })
            } catch (G) {}
            await cS1.promises.writeFile(Q, JSON.stringify(A, null, 2), "utf8")
        }
        getTokenFilePath() {
            let A = process.env.AWS_LOGIN_CACHE_DIRECTORY ?? lS1.join(mI6.homedir(), ".aws", "login", "cache"),
                Q = Buffer.from(this.loginSession, "utf8"),
                B = hiA.createHash("sha256").update(Q).digest("hex");
            return lS1.join(A, `${B}.json`)
        }
        derToRawSignature(A) {
            let Q = 2;
            if (A[Q] !== 2) throw Error("Invalid DER signature");
            Q++;
            let B = A[Q++],
                G = A.subarray(Q, Q + B);
            if (Q += B, A[Q] !== 2) throw Error("Invalid DER signature");
            Q++;
            let Z = A[Q++],
                Y = A.subarray(Q, Q + Z);
            G = G[0] === 0 ? G.subarray(1) : G, Y = Y[0] === 0 ? Y.subarray(1) : Y;
            let J = Buffer.concat([Buffer.alloc(32 - G.length), G]),
                X = Buffer.concat([Buffer.alloc(32 - Y.length), Y]);
            return Buffer.concat([J, X])
        }
        createDPoPInterceptor(A) {
            A.add((Q) => async (B) => {
                if (uI6.HttpRequest.isInstance(B.request)) {
                    let G = B.request,
                        Z = `${G.protocol}//${G.hostname}${G.port?`:${G.port}`:""}${G.path}`,
                        Y = await this.generateDpop(G.method, Z);
                    G.headers = {
                        ...G.headers,
                        DPoP: Y
                    }
                }
                return Q(B)
            }, {
                step: "finalizeRequest",
                name: "dpopInterceptor",
                override: !0
            })
        }
        async generateDpop(A = "POST", Q) {
            let B = await this.loadToken();
            try {
                let G = hiA.createPrivateKey({
                        key: B.dpopKey,
                        format: "pem",
                        type: "sec1"
                    }),
                    Y = hiA.createPublicKey(G).export({
                        format: "der",
                        type: "spki"
                    }),
                    J = -1;
                for (let $ = 0; $ < Y.length; $++)
                    if (Y[$] === 4) {
                        J = $;
                        break
                    } let X = Y.slice(J + 1, J + 33),
                    I = Y.slice(J + 33, J + 65),
                    W = {
                        alg: "ES256",
                        typ: "dpop+jwt",
                        jwk: {
                            kty: "EC",
                            crv: "P-256",
                            x: X.toString("base64url"),
                            y: I.toString("base64url")
                        }
                    },
                    K = {
                        jti: crypto.randomUUID(),
                        htm: A,
                        htu: Q,
                        iat: Math.floor(Date.now() / 1000)
                    },
                    V = Buffer.from(JSON.stringify(W)).toString("base64url"),
                    H = Buffer.from(JSON.stringify(K)).toString("base64url"),
                    D = `${V}.${H}`,
                    F = hiA.sign("sha256", Buffer.from(D), G),
                    z = this.derToRawSignature(F).toString("base64url");
                return `${D}.${z}`
            } catch (G) {
                throw new ql.CredentialsProviderError(`Failed to generate Dpop proof: ${G instanceof Error?G.message:String(G)}`, {
                    logger: this.logger,
                    tryNextLink: !1
                })
            }
        }
    }
    var dI6 = (A) => async ({
        callerClientConfig: Q
    } = {}) => {
        A?.logger?.debug?.("@aws-sdk/credential-providers - fromLoginCredentials");
        let B = await iS1.parseKnownFiles(A || {}),
            G = iS1.getProfileName({
                profile: A?.profile ?? Q?.profile
            }),
            Z = B[G];
        if (!Z?.login_session) throw new ql.CredentialsProviderError(`Profile ${G} does not contain login_session.`, {
            tryNextLink: !0,
            logger: A?.logger
        });
        let J = await new nS1(Z, A, Q).loadCredentials();
        return gI6.setCredentialFeature(J, "CREDENTIALS_LOGIN", "AD")
    };
    pI6.fromLoginCredentials = dI6
});
