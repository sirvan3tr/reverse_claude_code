class TQA {
    constructor(A, Q, B, G, Z) {
        this.clientId = A, this.cryptoImpl = Q, this.commonLogger = B.clone(EB1, RXA), this.staticAuthorityOptions = Z, this.performanceClient = G
    }
    getAllAccounts(A, Q) {
        return this.buildTenantProfiles(this.getAccountsFilteredBy(A, Q), Q, A)
    }
    getAccountInfoFilteredBy(A, Q) {
        if (Object.keys(A).length === 0 || Object.values(A).every((G) => !G)) return this.commonLogger.warning("getAccountInfoFilteredBy: Account filter is empty or invalid, returning null"), null;
        let B = this.getAllAccounts(A, Q);
        if (B.length > 1) return B.sort((Z) => {
            return Z.idTokenClaims ? -1 : 1
        })[0];
        else if (B.length === 1) return B[0];
        else return null
    }
    getBaseAccountInfo(A, Q) {
        let B = this.getAccountsFilteredBy(A, Q);
        if (B.length > 0) return MK.getAccountInfo(B[0]);
        else return null
    }
    buildTenantProfiles(A, Q, B) {
        return A.flatMap((G) => {
            return this.getTenantProfilesFromAccountEntity(G, Q, B?.tenantId, B)
        })
    }
    getTenantedAccountInfoByFilter(A, Q, B, G, Z) {
        let Y = null,
            J;
        if (Z) {
            if (!this.tenantProfileMatchesFilter(B, Z)) return null
        }
        let X = this.getIdToken(A, G, Q, B.tenantId);
        if (X) {
            if (J = Uu(X.secret, this.cryptoImpl.base64Decode), !this.idTokenClaimsMatchTenantProfileFilter(J, Z)) return null
        }
        return Y = $B1(A, B, J, X?.secret), Y
    }
    getTenantProfilesFromAccountEntity(A, Q, B, G) {
        let Z = MK.getAccountInfo(A),
            Y = Z.tenantProfiles || new Map,
            J = this.getTokenKeys();
        if (B) {
            let I = Y.get(B);
            if (I) Y = new Map([
                [B, I]
            ]);
            else return []
        }
        let X = [];
        return Y.forEach((I) => {
            let W = this.getTenantedAccountInfoByFilter(Z, J, I, Q, G);
            if (W) X.push(W)
        }), X
    }
    tenantProfileMatchesFilter(A, Q) {
        if (!!Q.localAccountId && !this.matchLocalAccountIdFromTenantProfile(A, Q.localAccountId)) return !1;
        if (!!Q.name && A.name !== Q.name) return !1;
        if (Q.isHomeTenant !== void 0 && A.isHomeTenant !== Q.isHomeTenant) return !1;
        return !0
    }
    idTokenClaimsMatchTenantProfileFilter(A, Q) {
        if (Q) {
            if (!!Q.localAccountId && !this.matchLocalAccountIdFromTokenClaims(A, Q.localAccountId)) return !1;
            if (!!Q.loginHint && !this.matchLoginHintFromTokenClaims(A, Q.loginHint)) return !1;
            if (!!Q.username && !this.matchUsername(A.preferred_username, Q.username)) return !1;
            if (!!Q.name && !this.matchName(A, Q.name)) return !1;
            if (!!Q.sid && !this.matchSid(A, Q.sid)) return !1
        }
        return !0
    }
    async saveCacheRecord(A, Q, B, G) {
        if (!A) throw YQ(FQA);
        try {
            if (A.account) await this.setAccount(A.account, Q, B);
            if (!!A.idToken && G?.idToken !== !1) await this.setIdTokenCredential(A.idToken, Q, B);
            if (!!A.accessToken && G?.accessToken !== !1) await this.saveAccessToken(A.accessToken, Q, B);
            if (!!A.refreshToken && G?.refreshToken !== !1) await this.setRefreshTokenCredential(A.refreshToken, Q, B);
            if (A.appMetadata) this.setAppMetadata(A.appMetadata, Q)
        } catch (Z) {
            if (this.commonLogger?.error("CacheManager.saveCacheRecord: failed"), Z instanceof _6) throw Z;
            else throw cvB(Z)
        }
    }
    async saveAccessToken(A, Q, B) {
        let G = {
                clientId: A.clientId,
                credentialType: A.credentialType,
                environment: A.environment,
                homeAccountId: A.homeAccountId,
                realm: A.realm,
                tokenType: A.tokenType,
                requestedClaimsHash: A.requestedClaimsHash
            },
            Z = this.getTokenKeys(),
            Y = zI.fromString(A.target);
        Z.accessToken.forEach((J) => {
            if (!this.accessTokenKeyMatchesFilter(J, G, !1)) return;
            let X = this.getAccessTokenCredential(J, Q);
            if (X && this.credentialMatchesFilter(X, G)) {
                if (zI.fromString(X.target).intersectingScopeSets(Y)) this.removeAccessToken(J, Q)
            }
        }), await this.setAccessTokenCredential(A, Q, B)
    }
    getAccountsFilteredBy(A, Q) {
        let B = this.getAccountKeys(),
            G = [];
        return B.forEach((Z) => {
            let Y = this.getAccount(Z, Q);
            if (!Y) return;
            if (!!A.homeAccountId && !this.matchHomeAccountId(Y, A.homeAccountId)) return;
            if (!!A.username && !this.matchUsername(Y.username, A.username)) return;
            if (!!A.environment && !this.matchEnvironment(Y, A.environment)) return;
            if (!!A.realm && !this.matchRealm(Y, A.realm)) return;
            if (!!A.nativeAccountId && !this.matchNativeAccountId(Y, A.nativeAccountId)) return;
            if (!!A.authorityType && !this.matchAuthorityType(Y, A.authorityType)) return;
            let J = {
                    localAccountId: A?.localAccountId,
                    name: A?.name
                },
                X = Y.tenantProfiles?.filter((I) => {
                    return this.tenantProfileMatchesFilter(I, J)
                });
            if (X && X.length === 0) return;
            G.push(Y)
        }), G
    }
    credentialMatchesFilter(A, Q) {
        if (!!Q.clientId && !this.matchClientId(A, Q.clientId)) return !1;
        if (!!Q.userAssertionHash && !this.matchUserAssertionHash(A, Q.userAssertionHash)) return !1;
        if (typeof Q.homeAccountId === "string" && !this.matchHomeAccountId(A, Q.homeAccountId)) return !1;
        if (!!Q.environment && !this.matchEnvironment(A, Q.environment)) return !1;
        if (!!Q.realm && !this.matchRealm(A, Q.realm)) return !1;
        if (!!Q.credentialType && !this.matchCredentialType(A, Q.credentialType)) return !1;
        if (!!Q.familyId && !this.matchFamilyId(A, Q.familyId)) return !1;
        if (!!Q.target && !this.matchTarget(A, Q.target)) return !1;
        if (Q.requestedClaimsHash || A.requestedClaimsHash) {
            if (A.requestedClaimsHash !== Q.requestedClaimsHash) return !1
        }
        if (A.credentialType === wG.ACCESS_TOKEN_WITH_AUTH_SCHEME) {
            if (!!Q.tokenType && !this.matchTokenType(A, Q.tokenType)) return !1;
            if (Q.tokenType === a3.SSH) {
                if (Q.keyId && !this.matchKeyId(A, Q.keyId)) return !1
            }
        }
        return !0
    }
    getAppMetadataFilteredBy(A) {
        let Q = this.getKeys(),
            B = {};
        return Q.forEach((G) => {
            if (!this.isAppMetadata(G)) return;
            let Z = this.getAppMetadata(G);
            if (!Z) return;
            if (!!A.environment && !this.matchEnvironment(Z, A.environment)) return;
            if (!!A.clientId && !this.matchClientId(Z, A.clientId)) return;
            B[G] = Z
        }), B
    }
    getAuthorityMetadataByAlias(A) {
        let Q = this.getAuthorityMetadataKeys(),
            B = null;
        return Q.forEach((G) => {
            if (!this.isAuthorityMetadata(G) || G.indexOf(this.clientId) === -1) return;
            let Z = this.getAuthorityMetadata(G);
            if (!Z) return;
            if (Z.aliases.indexOf(A) === -1) return;
            B = Z
        }), B
    }
    removeAllAccounts(A) {
        this.getAllAccounts({}, A).forEach((B) => {
            this.removeAccount(B, A)
        })
    }
    removeAccount(A, Q) {
        this.removeAccountContext(A, Q);
        let B = this.getAccountKeys(),
            G = (Z) => {
                return Z.includes(A.homeAccountId) && Z.includes(A.environment)
            };
        B.filter(G).forEach((Z) => {
            this.removeItem(Z, Q), this.performanceClient.incrementFields({
                accountsRemoved: 1
            }, Q)
        })
    }
    removeAccountContext(A, Q) {
        let B = this.getTokenKeys(),
            G = (Z) => {
                return Z.includes(A.homeAccountId) && Z.includes(A.environment)
            };
        B.idToken.filter(G).forEach((Z) => {
            this.removeIdToken(Z, Q)
        }), B.accessToken.filter(G).forEach((Z) => {
            this.removeAccessToken(Z, Q)
        }), B.refreshToken.filter(G).forEach((Z) => {
            this.removeRefreshToken(Z, Q)
        })
    }
    removeAccessToken(A, Q) {
        let B = this.getAccessTokenCredential(A, Q);
        if (this.removeItem(A, Q), this.performanceClient.incrementFields({
                accessTokensRemoved: 1
            }, Q), !B || B.credentialType.toLowerCase() !== wG.ACCESS_TOKEN_WITH_AUTH_SCHEME.toLowerCase() || B.tokenType !== a3.POP) return;
        let G = B.keyId;
        if (G) this.cryptoImpl.removeTokenBindingKey(G).catch(() => {
            this.commonLogger.error(`Failed to remove token binding key ${G}`, Q), this.performanceClient?.incrementFields({
                removeTokenBindingKeyFailure: 1
            }, Q)
        })
    }
    removeAppMetadata(A) {
        return this.getKeys().forEach((B) => {
            if (this.isAppMetadata(B)) this.removeItem(B, A)
        }), !0
    }
    getIdToken(A, Q, B, G, Z) {
        this.commonLogger.trace("CacheManager - getIdToken called");
        let Y = {
                homeAccountId: A.homeAccountId,
                environment: A.environment,
                credentialType: wG.ID_TOKEN,
                clientId: this.clientId,
                realm: G
            },
            J = this.getIdTokensByFilter(Y, Q, B),
            X = J.size;
        if (X < 1) return this.commonLogger.info("CacheManager:getIdToken - No token found"), null;
        else if (X > 1) {
            let I = J;
            if (!G) {
                let W = new Map;
                J.forEach((V, H) => {
                    if (V.realm === A.tenantId) W.set(H, V)
                });
                let K = W.size;
                if (K < 1) return this.commonLogger.info("CacheManager:getIdToken - Multiple ID tokens found for account but none match account entity tenant id, returning first result"), J.values().next().value;
                else if (K === 1) return this.commonLogger.info("CacheManager:getIdToken - Multiple ID tokens found for account, defaulting to home tenant profile"), W.values().next().value;
                else I = W
            }
            if (this.commonLogger.info("CacheManager:getIdToken - Multiple matching ID tokens found, clearing them"), I.forEach((W, K) => {
                    this.removeIdToken(K, Q)
                }), Z && Q) Z.addFields({
                multiMatchedID: J.size
            }, Q);
            return null
        }
        return this.commonLogger.info("CacheManager:getIdToken - Returning ID token"), J.values().next().value
    }
    getIdTokensByFilter(A, Q, B) {
        let G = B && B.idToken || this.getTokenKeys().idToken,
            Z = new Map;
        return G.forEach((Y) => {
            if (!this.idTokenKeyMatchesFilter(Y, {
                    clientId: this.clientId,
                    ...A
                })) return;
            let J = this.getIdTokenCredential(Y, Q);
            if (J && this.credentialMatchesFilter(J, A)) Z.set(Y, J)
        }), Z
    }
    idTokenKeyMatchesFilter(A, Q) {
        let B = A.toLowerCase();
        if (Q.clientId && B.indexOf(Q.clientId.toLowerCase()) === -1) return !1;
        if (Q.homeAccountId && B.indexOf(Q.homeAccountId.toLowerCase()) === -1) return !1;
        return !0
    }
    removeIdToken(A, Q) {
        this.removeItem(A, Q)
    }
    removeRefreshToken(A, Q) {
        this.removeItem(A, Q)
    }
    getAccessToken(A, Q, B, G) {
        let Z = Q.correlationId;
        this.commonLogger.trace("CacheManager - getAccessToken called", Z);
        let Y = zI.createSearchScopes(Q.scopes),
            J = Q.authenticationScheme || a3.BEARER,
            X = J && J.toLowerCase() !== a3.BEARER.toLowerCase() ? wG.ACCESS_TOKEN_WITH_AUTH_SCHEME : wG.ACCESS_TOKEN,
            I = {
                homeAccountId: A.homeAccountId,
                environment: A.environment,
                credentialType: X,
                clientId: this.clientId,
                realm: G || A.tenantId,
                target: Y,
                tokenType: J,
                keyId: Q.sshKid,
                requestedClaimsHash: Q.requestedClaimsHash
            },
            W = B && B.accessToken || this.getTokenKeys().accessToken,
            K = [];
        W.forEach((H) => {
            if (this.accessTokenKeyMatchesFilter(H, I, !0)) {
                let D = this.getAccessTokenCredential(H, Z);
                if (D && this.credentialMatchesFilter(D, I)) K.push(D)
            }
        });
        let V = K.length;
        if (V < 1) return this.commonLogger.info("CacheManager:getAccessToken - No token found", Z), null;
        else if (V > 1) return this.commonLogger.info("CacheManager:getAccessToken - Multiple access tokens found, clearing them", Z), K.forEach((H) => {
            this.removeAccessToken(this.generateCredentialKey(H), Z)
        }), this.performanceClient.addFields({
            multiMatchedAT: K.length
        }, Z), null;
        return this.commonLogger.info("CacheManager:getAccessToken - Returning access token", Z), K[0]
    }
    accessTokenKeyMatchesFilter(A, Q, B) {
        let G = A.toLowerCase();
        if (Q.clientId && G.indexOf(Q.clientId.toLowerCase()) === -1) return !1;
        if (Q.homeAccountId && G.indexOf(Q.homeAccountId.toLowerCase()) === -1) return !1;
        if (Q.realm && G.indexOf(Q.realm.toLowerCase()) === -1) return !1;
        if (Q.requestedClaimsHash && G.indexOf(Q.requestedClaimsHash.toLowerCase()) === -1) return !1;
        if (Q.target) {
            let Z = Q.target.asArray();
            for (let Y = 0; Y < Z.length; Y++)
                if (B && !G.includes(Z[Y].toLowerCase())) return !1;
                else if (!B && G.includes(Z[Y].toLowerCase())) return !0
        }
        return !0
    }
    getAccessTokensByFilter(A, Q) {
        let B = this.getTokenKeys(),
            G = [];
        return B.accessToken.forEach((Z) => {
            if (!this.accessTokenKeyMatchesFilter(Z, A, !0)) return;
            let Y = this.getAccessTokenCredential(Z, Q);
            if (Y && this.credentialMatchesFilter(Y, A)) G.push(Y)
        }), G
    }
    getRefreshToken(A, Q, B, G, Z) {
        this.commonLogger.trace("CacheManager - getRefreshToken called");
        let Y = Q ? yn : void 0,
            J = {
                homeAccountId: A.homeAccountId,
                environment: A.environment,
                credentialType: wG.REFRESH_TOKEN,
                clientId: this.clientId,
                familyId: Y
            },
            X = G && G.refreshToken || this.getTokenKeys().refreshToken,
            I = [];
        X.forEach((K) => {
            if (this.refreshTokenKeyMatchesFilter(K, J)) {
                let V = this.getRefreshTokenCredential(K, B);
                if (V && this.credentialMatchesFilter(V, J)) I.push(V)
            }
        });
        let W = I.length;
        if (W < 1) return this.commonLogger.info("CacheManager:getRefreshToken - No refresh token found."), null;
        if (W > 1 && Z && B) Z.addFields({
            multiMatchedRT: W
        }, B);
        return this.commonLogger.info("CacheManager:getRefreshToken - returning refresh token"), I[0]
    }
    refreshTokenKeyMatchesFilter(A, Q) {
        let B = A.toLowerCase();
        if (Q.familyId && B.indexOf(Q.familyId.toLowerCase()) === -1) return !1;
        if (!Q.familyId && Q.clientId && B.indexOf(Q.clientId.toLowerCase()) === -1) return !1;
        if (Q.homeAccountId && B.indexOf(Q.homeAccountId.toLowerCase()) === -1) return !1;
        return !0
    }
    readAppMetadataFromCache(A) {
        let Q = {
                environment: A,
                clientId: this.clientId
            },
            B = this.getAppMetadataFilteredBy(Q),
            G = Object.keys(B).map((Y) => B[Y]),
            Z = G.length;
        if (Z < 1) return null;
        else if (Z > 1) throw YQ(KQA);
        return G[0]
    }
    isAppMetadataFOCI(A) {
        let Q = this.readAppMetadataFromCache(A);
        return !!(Q && Q.familyId === yn)
    }
    matchHomeAccountId(A, Q) {
        return typeof A.homeAccountId === "string" && Q === A.homeAccountId
    }
    matchLocalAccountIdFromTokenClaims(A, Q) {
        let B = A.oid || A.sub;
        return Q === B
    }
    matchLocalAccountIdFromTenantProfile(A, Q) {
        return A.localAccountId === Q
    }
    matchName(A, Q) {
        return Q.toLowerCase() === A.name?.toLowerCase()
    }
    matchUsername(A, Q) {
        return !!(A && typeof A === "string" && Q?.toLowerCase() === A.toLowerCase())
    }
    matchUserAssertionHash(A, Q) {
        return !!(A.userAssertionHash && Q === A.userAssertionHash)
    }
    matchEnvironment(A, Q) {
        if (this.staticAuthorityOptions) {
            let G = mvB(this.staticAuthorityOptions, this.commonLogger);
            if (G.includes(Q) && G.includes(A.environment)) return !0
        }
        let B = this.getAuthorityMetadataByAlias(Q);
        if (B && B.aliases.indexOf(A.environment) > -1) return !0;
        return !1
    }
    matchCredentialType(A, Q) {
        return A.credentialType && Q.toLowerCase() === A.credentialType.toLowerCase()
    }
    matchClientId(A, Q) {
        return !!(A.clientId && Q === A.clientId)
    }
    matchFamilyId(A, Q) {
        return !!(A.familyId && Q === A.familyId)
    }
    matchRealm(A, Q) {
        return A.realm?.toLowerCase() === Q.toLowerCase()
    }
    matchNativeAccountId(A, Q) {
        return !!(A.nativeAccountId && Q === A.nativeAccountId)
    }
    matchLoginHintFromTokenClaims(A, Q) {
        if (A.login_hint === Q) return !0;
        if (A.preferred_username === Q) return !0;
        if (A.upn === Q) return !0;
        return !1
    }
    matchSid(A, Q) {
        return A.sid === Q
    }
    matchAuthorityType(A, Q) {
        return !!(A.authorityType && Q.toLowerCase() === A.authorityType.toLowerCase())
    }
    matchTarget(A, Q) {
        if (A.credentialType !== wG.ACCESS_TOKEN && A.credentialType !== wG.ACCESS_TOKEN_WITH_AUTH_SCHEME || !A.target) return !1;
        return zI.fromString(A.target).containsScopeSet(Q)
    }
    matchTokenType(A, Q) {
        return !!(A.tokenType && A.tokenType === Q)
    }
    matchKeyId(A, Q) {
        return !!(A.keyId && A.keyId === Q)
    }
    isAppMetadata(A) {
        return A.indexOf(NMA) !== -1
    }
    isAuthorityMetadata(A) {
        return A.indexOf(NXA.CACHE_KEY) !== -1
    }
    generateAuthorityMetadataCacheKey(A) {
        return `${NXA.CACHE_KEY}-${this.clientId}-${A}`
    }
    static toObject(A, Q) {
        for (let B in Q) A[B] = Q[B];
        return A
    }
}
