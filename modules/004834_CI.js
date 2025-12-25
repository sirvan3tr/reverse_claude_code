class CI {
    constructor(A, Q, B, G, Z, Y, J) {
        this.clientId = A, this.cacheStorage = Q, this.cryptoObj = B, this.logger = G, this.serializableCache = Z, this.persistencePlugin = Y, this.performanceClient = J
    }
    validateTokenResponse(A, Q) {
        if (A.error || A.error_description || A.suberror) {
            let B = `Error(s): ${A.error_codes||c0.NOT_AVAILABLE} - Timestamp: ${A.timestamp||c0.NOT_AVAILABLE} - Description: ${A.error_description||c0.NOT_AVAILABLE} - Correlation ID: ${A.correlation_id||c0.NOT_AVAILABLE} - Trace ID: ${A.trace_id||c0.NOT_AVAILABLE}`,
                G = A.error_codes?.length ? A.error_codes[0] : void 0,
                Z = new cC(A.error, B, A.suberror, G, A.status);
            if (Q && A.status && A.status >= R6.SERVER_ERROR_RANGE_START && A.status <= R6.SERVER_ERROR_RANGE_END) {
                this.logger.warning(`executeTokenRequest:validateTokenResponse - AAD is currently unavailable and the access token is unable to be refreshed.
${Z}`);
                return
            } else if (Q && A.status && A.status >= R6.CLIENT_ERROR_RANGE_START && A.status <= R6.CLIENT_ERROR_RANGE_END) {
                this.logger.warning(`executeTokenRequest:validateTokenResponse - AAD is currently available but is unable to refresh the access token.
${Z}`);
                return
            }
            if (iB1(A.error, A.error_description, A.suberror)) throw new cN(A.error, A.error_description, A.suberror, A.timestamp || c0.EMPTY_STRING, A.trace_id || c0.EMPTY_STRING, A.correlation_id || c0.EMPTY_STRING, A.claims || c0.EMPTY_STRING, G);
            throw Z
        }
    }
    async handleServerTokenResponse(A, Q, B, G, Z, Y, J, X, I) {
        this.performanceClient?.addQueueMeasurement(O0.HandleServerTokenResponse, A.correlation_id);
        let W;
        if (A.id_token) {
            if (W = Uu(A.id_token || c0.EMPTY_STRING, this.cryptoObj.base64Decode), Z && Z.nonce) {
                if (W.nonce !== Z.nonce) throw YQ(IQA)
            }
            if (G.maxAge || G.maxAge === 0) {
                let D = W.auth_time;
                if (!D) throw YQ(Hu);
                QRA(D, G.maxAge)
            }
        }
        this.homeAccountIdentifier = MK.generateHomeAccountId(A.client_info || c0.EMPTY_STRING, Q.authorityType, this.logger, this.cryptoObj, W);
        let K;
        if (!!Z && !!Z.state) K = aB1.parseRequestState(this.cryptoObj, Z.state);
        A.key_id = A.key_id || G.sshKid || void 0;
        let V = this.generateCacheRecord(A, Q, B, G, W, Y, Z),
            H;
        try {
            if (this.persistencePlugin && this.serializableCache) this.logger.verbose("Persistence enabled, calling beforeCacheAccess"), H = new IR(this.serializableCache, !0), await this.persistencePlugin.beforeCacheAccess(H);
            if (J && !X && V.account) {
                let D = this.cacheStorage.generateAccountKey(MK.getAccountInfo(V.account));
                if (!this.cacheStorage.getAccount(D, G.correlationId)) return this.logger.warning("Account used to refresh tokens not in persistence, refreshed tokens will not be stored in the cache"), await CI.generateAuthenticationResult(this.cryptoObj, Q, V, !1, G, W, K, void 0, I)
            }
            await this.cacheStorage.saveCacheRecord(V, G.correlationId, be1(W || {}), G.storeInCache)
        } finally {
            if (this.persistencePlugin && this.serializableCache && H) this.logger.verbose("Persistence enabled, calling afterCacheAccess"), await this.persistencePlugin.afterCacheAccess(H)
        }
        return CI.generateAuthenticationResult(this.cryptoObj, Q, V, !1, G, W, K, A, I)
    }
    generateCacheRecord(A, Q, B, G, Z, Y, J) {
        let X = Q.getPreferredCache();
        if (!X) throw YQ(Fu);
        let I = wB1(Z),
            W, K;
        if (A.id_token && !!Z) W = dA0(this.homeAccountIdentifier, X, A.id_token, this.clientId, I || ""), K = IkB(this.cacheStorage, Q, this.homeAccountIdentifier, this.cryptoObj.base64Decode, G.correlationId, Z, A.client_info, X, I, J, void 0, this.logger);
        let V = null;
        if (A.access_token) {
            let F = A.scope ? zI.fromString(A.scope) : new zI(G.scopes || []),
                E = (typeof A.expires_in === "string" ? parseInt(A.expires_in, 10) : A.expires_in) || 0,
                z = (typeof A.ext_expires_in === "string" ? parseInt(A.ext_expires_in, 10) : A.ext_expires_in) || 0,
                $ = (typeof A.refresh_in === "string" ? parseInt(A.refresh_in, 10) : A.refresh_in) || void 0,
                L = B + E,
                N = L + z,
                M = $ && $ > 0 ? B + $ : void 0;
            V = pA0(this.homeAccountIdentifier, X, A.access_token, this.clientId, I || Q.tenant || "", F.printScopes(), L, N, this.cryptoObj.base64Decode, M, A.token_type, Y, A.key_id, G.claims, G.requestedClaimsHash)
        }
        let H = null;
        if (A.refresh_token) {
            let F;
            if (A.refresh_token_expires_in) {
                let E = typeof A.refresh_token_expires_in === "string" ? parseInt(A.refresh_token_expires_in, 10) : A.refresh_token_expires_in;
                F = B + E
            }
            H = cA0(this.homeAccountIdentifier, X, A.refresh_token, this.clientId, A.foci, Y, F)
        }
        let D = null;
        if (A.foci) D = {
            clientId: this.clientId,
            environment: X,
            familyId: A.foci
        };
        return {
            account: K,
            idToken: W,
            accessToken: V,
            refreshToken: H,
            appMetadata: D
        }
    }
    static async generateAuthenticationResult(A, Q, B, G, Z, Y, J, X, I) {
        let W = c0.EMPTY_STRING,
            K = [],
            V = null,
            H, D, F = c0.EMPTY_STRING;
        if (B.accessToken) {
            if (B.accessToken.tokenType === a3.POP && !Z.popKid) {
                let L = new hQA(A),
                    {
                        secret: N,
                        keyId: M
                    } = B.accessToken;
                if (!M) throw YQ($QA);
                W = await L.signPopToken(N, M, Z)
            } else W = B.accessToken.secret;
            if (K = zI.fromString(B.accessToken.target).asArray(), V = URA(B.accessToken.expiresOn), H = URA(B.accessToken.extendedExpiresOn), B.accessToken.refreshOn) D = URA(B.accessToken.refreshOn)
        }
        if (B.appMetadata) F = B.appMetadata.familyId === yn ? yn : "";
        let E = Y?.oid || Y?.sub || "",
            z = Y?.tid || "";
        if (X?.spa_accountid && !!B.account) B.account.nativeAccountId = X?.spa_accountid;
        let $ = B.account ? $B1(MK.getAccountInfo(B.account), void 0, Y, B.idToken?.secret) : null;
        return {
            authority: Q.canonicalAuthority,
            uniqueId: E,
            tenantId: z,
            scopes: K,
            account: $,
            idToken: B?.idToken?.secret || "",
            idTokenClaims: Y || {},
            accessToken: W,
            fromCache: G,
            expiresOn: V,
            extExpiresOn: H,
            refreshOn: D,
            correlationId: Z.correlationId,
            requestId: I || c0.EMPTY_STRING,
            familyId: F,
            tokenType: B.accessToken?.tokenType || c0.EMPTY_STRING,
            state: J ? J.userRequestState : c0.EMPTY_STRING,
            cloudGraphHostName: B.account?.cloudGraphHostName || c0.EMPTY_STRING,
            msGraphHost: B.account?.msGraphHost || c0.EMPTY_STRING,
            code: X?.spa_code,
            fromNativeBroker: !1
        }
    }
}

