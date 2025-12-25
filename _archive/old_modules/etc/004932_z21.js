var z21 = O(() => {
    qG();
    eB1();
    KB1();
    E21();
    xbB(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    dQA = class dQA extends TQA {
        constructor(A, Q, B, G) {
            super(Q, B, A, new xXA, G);
            this.cache = {}, this.changeEmitters = [], this.logger = A
        }
        registerChangeEmitter(A) {
            this.changeEmitters.push(A)
        }
        emitChange() {
            this.changeEmitters.forEach((A) => A.call(null))
        }
        cacheToInMemoryCache(A) {
            let Q = {
                accounts: {},
                idTokens: {},
                accessTokens: {},
                refreshTokens: {},
                appMetadata: {}
            };
            for (let B in A) {
                let G = A[B];
                if (typeof G !== "object") continue;
                if (G instanceof MK) Q.accounts[B] = G;
                else if (pC.isIdTokenEntity(G)) Q.idTokens[B] = G;
                else if (pC.isAccessTokenEntity(G)) Q.accessTokens[B] = G;
                else if (pC.isRefreshTokenEntity(G)) Q.refreshTokens[B] = G;
                else if (pC.isAppMetadataEntity(B, G)) Q.appMetadata[B] = G;
                else continue
            }
            return Q
        }
        inMemoryCacheToCache(A) {
            let Q = this.getCache();
            return Q = {
                ...Q,
                ...A.accounts,
                ...A.idTokens,
                ...A.accessTokens,
                ...A.refreshTokens,
                ...A.appMetadata
            }, Q
        }
        getInMemoryCache() {
            return this.logger.trace("Getting in-memory cache"), this.cacheToInMemoryCache(this.getCache())
        }
        setInMemoryCache(A) {
            this.logger.trace("Setting in-memory cache");
            let Q = this.inMemoryCacheToCache(A);
            this.setCache(Q), this.emitChange()
        }
        getCache() {
            return this.logger.trace("Getting cache key-value store"), this.cache
        }
        setCache(A) {
            this.logger.trace("Setting cache key value store"), this.cache = A, this.emitChange()
        }
        getItem(A) {
            return this.logger.tracePii(`Item key: ${A}`), this.getCache()[A]
        }
        setItem(A, Q) {
            this.logger.tracePii(`Item key: ${A}`);
            let B = this.getCache();
            B[A] = Q, this.setCache(B)
        }
        generateCredentialKey(A) {
            return PbB(A)
        }
        generateAccountKey(A) {
            return SbB(A)
        }
        getAccountKeys() {
            let A = this.getInMemoryCache();
            return Object.keys(A.accounts)
        }
        getTokenKeys() {
            let A = this.getInMemoryCache();
            return {
                idToken: Object.keys(A.idTokens),
                accessToken: Object.keys(A.accessTokens),
                refreshToken: Object.keys(A.refreshTokens)
            }
        }
        getAccount(A) {
            return this.getItem(A) ? Object.assign(new MK, this.getItem(A)) : null
        }
        async setAccount(A) {
            let Q = this.generateAccountKey(MK.getAccountInfo(A));
            this.setItem(Q, A)
        }
        getIdTokenCredential(A) {
            let Q = this.getItem(A);
            if (pC.isIdTokenEntity(Q)) return Q;
            return null
        }
        async setIdTokenCredential(A) {
            let Q = this.generateCredentialKey(A);
            this.setItem(Q, A)
        }
        getAccessTokenCredential(A) {
            let Q = this.getItem(A);
            if (pC.isAccessTokenEntity(Q)) return Q;
            return null
        }
        async setAccessTokenCredential(A) {
            let Q = this.generateCredentialKey(A);
            this.setItem(Q, A)
        }
        getRefreshTokenCredential(A) {
            let Q = this.getItem(A);
            if (pC.isRefreshTokenEntity(Q)) return Q;
            return null
        }
        async setRefreshTokenCredential(A) {
            let Q = this.generateCredentialKey(A);
            this.setItem(Q, A)
        }
        getAppMetadata(A) {
            let Q = this.getItem(A);
            if (pC.isAppMetadataEntity(A, Q)) return Q;
            return null
        }
        setAppMetadata(A) {
            let Q = pC.generateAppMetadataKey(A);
            this.setItem(Q, A)
        }
        getServerTelemetry(A) {
            let Q = this.getItem(A);
            if (Q && pC.isServerTelemetryEntity(A, Q)) return Q;
            return null
        }
        setServerTelemetry(A, Q) {
            this.setItem(A, Q)
        }
        getAuthorityMetadata(A) {
            let Q = this.getItem(A);
            if (Q && pC.isAuthorityMetadataEntity(A, Q)) return Q;
            return null
        }
        getAuthorityMetadataKeys() {
            return this.getKeys().filter((A) => {
                return this.isAuthorityMetadata(A)
            })
        }
        setAuthorityMetadata(A, Q) {
            this.setItem(A, Q)
        }
        getThrottlingCache(A) {
            let Q = this.getItem(A);
            if (Q && pC.isThrottlingEntity(A, Q)) return Q;
            return null
        }
        setThrottlingCache(A, Q) {
            this.setItem(A, Q)
        }
        removeItem(A) {
            this.logger.tracePii(`Item key: ${A}`);
            let Q = !1,
                B = this.getCache();
            if (B[A]) delete B[A], Q = !0;
            if (Q) this.setCache(B), this.emitChange();
            return Q
        }
        removeOutdatedAccount(A) {
            this.removeItem(A)
        }
        containsKey(A) {
            return this.getKeys().includes(A)
        }
        getKeys() {
            this.logger.trace("Retrieving all cache keys");
            let A = this.getCache();
            return [...Object.keys(A)]
        }
        clear() {
            this.logger.trace("Clearing cache entries created by MSAL"), this.getKeys().forEach((Q) => {
                this.removeItem(Q)
            }), this.emitChange()
        }
        static generateInMemoryCache(A) {
            return sn.deserializeAllCache(sn.deserializeJSONBlob(A))
        }
        static generateJsonCache(A) {
            return t0A.serializeAllCache(A)
        }
        updateCredentialCacheKey(A, Q) {
            let B = this.generateCredentialKey(Q);
            if (A !== B) {
                let G = this.getItem(A);
                if (G) return this.removeItem(A), this.setItem(B, G), this.logger.verbose(`Updated an outdated ${Q.credentialType} cache key`), B;
                else this.logger.error(`Attempted to update an outdated ${Q.credentialType} cache key but no item matching the outdated key was found in storage`)
            }
            return A
        }
    }
});
