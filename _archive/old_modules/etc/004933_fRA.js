class fRA {
    constructor(A, Q, B) {
        if (this.cacheHasChanged = !1, this.storage = A, this.storage.registerChangeEmitter(this.handleChangeEvent.bind(this)), B) this.persistence = B;
        this.logger = Q
    }
    hasChanged() {
        return this.cacheHasChanged
    }
    serialize() {
        this.logger.trace("Serializing in-memory cache");
        let A = t0A.serializeAllCache(this.storage.getInMemoryCache());
        if (this.cacheSnapshot) this.logger.trace("Reading cache snapshot from disk"), A = this.mergeState(JSON.parse(this.cacheSnapshot), A);
        else this.logger.trace("No cache snapshot to merge");
        return this.cacheHasChanged = !1, JSON.stringify(A)
    }
    deserialize(A) {
        if (this.logger.trace("Deserializing JSON to in-memory cache"), this.cacheSnapshot = A, this.cacheSnapshot) {
            this.logger.trace("Reading cache snapshot from disk");
            let Q = sn.deserializeAllCache(this.overlayDefaults(JSON.parse(this.cacheSnapshot)));
            this.storage.setInMemoryCache(Q)
        } else this.logger.trace("No cache snapshot to deserialize")
    }
    getKVStore() {
        return this.storage.getCache()
    }
    getCacheSnapshot() {
        let A = dQA.generateInMemoryCache(this.cacheSnapshot);
        return this.storage.inMemoryCacheToCache(A)
    }
    async getAllAccounts(A = new _u().createNewGuid()) {
        this.logger.trace("getAllAccounts called");
        let Q;
        try {
            if (this.persistence) Q = new IR(this, !1), await this.persistence.beforeCacheAccess(Q);
            return this.storage.getAllAccounts({}, A)
        } finally {
            if (this.persistence && Q) await this.persistence.afterCacheAccess(Q)
        }
    }
    async getAccountByHomeId(A) {
        let Q = await this.getAllAccounts();
        if (A && Q && Q.length) return Q.filter((B) => B.homeAccountId === A)[0] || null;
        else return null
    }
    async getAccountByLocalId(A) {
        let Q = await this.getAllAccounts();
        if (A && Q && Q.length) return Q.filter((B) => B.localAccountId === A)[0] || null;
        else return null
    }
    async removeAccount(A, Q) {
        this.logger.trace("removeAccount called");
        let B;
        try {
            if (this.persistence) B = new IR(this, !0), await this.persistence.beforeCacheAccess(B);
            this.storage.removeAccount(A, Q || new yRA().generateGuid())
        } finally {
            if (this.persistence && B) await this.persistence.afterCacheAccess(B)
        }
    }
    async overwriteCache() {
        if (!this.persistence) {
            this.logger.info("No persistence layer specified, cache cannot be overwritten");
            return
        }
        this.logger.info("Overwriting in-memory cache with persistent cache"), this.storage.clear();
        let A = new IR(this, !1);
        await this.persistence.beforeCacheAccess(A);
        let Q = this.getCacheSnapshot();
        this.storage.setCache(Q), await this.persistence.afterCacheAccess(A)
    }
    handleChangeEvent() {
        this.cacheHasChanged = !0
    }
    mergeState(A, Q) {
        this.logger.trace("Merging in-memory cache with cache snapshot");
        let B = this.mergeRemovals(A, Q);
        return this.mergeUpdates(B, Q)
    }
    mergeUpdates(A, Q) {
        return Object.keys(Q).forEach((B) => {
            let G = Q[B];
            if (!A.hasOwnProperty(B)) {
                if (G !== null) A[B] = G
            } else {
                let Z = G !== null,
                    Y = typeof G === "object",
                    J = !Array.isArray(G),
                    X = typeof A[B] < "u" && A[B] !== null;
                if (Z && Y && J && X) this.mergeUpdates(A[B], G);
                else A[B] = G
            }
        }), A
    }
    mergeRemovals(A, Q) {
        this.logger.trace("Remove updated entries in cache");
        let B = A.Account ? this.mergeRemovalsDict(A.Account, Q.Account) : A.Account,
            G = A.AccessToken ? this.mergeRemovalsDict(A.AccessToken, Q.AccessToken) : A.AccessToken,
            Z = A.RefreshToken ? this.mergeRemovalsDict(A.RefreshToken, Q.RefreshToken) : A.RefreshToken,
            Y = A.IdToken ? this.mergeRemovalsDict(A.IdToken, Q.IdToken) : A.IdToken,
            J = A.AppMetadata ? this.mergeRemovalsDict(A.AppMetadata, Q.AppMetadata) : A.AppMetadata;
        return {
            ...A,
            Account: B,
            AccessToken: G,
            RefreshToken: Z,
            IdToken: Y,
            AppMetadata: J
        }
    }
    mergeRemovalsDict(A, Q) {
        let B = {
            ...A
        };
        return Object.keys(A).forEach((G) => {
            if (!Q || !Q.hasOwnProperty(G)) delete B[G]
        }), B
    }
    overlayDefaults(A) {
        return this.logger.trace("Overlaying input cache with the default cache"), {
            Account: {
                ...bRA.Account,
                ...A.Account
            },
            IdToken: {
                ...bRA.IdToken,
                ...A.IdToken
            },
            AccessToken: {
                ...bRA.AccessToken,
                ...A.AccessToken
            },
            RefreshToken: {
                ...bRA.RefreshToken,
                ...A.RefreshToken
            },
            AppMetadata: {
                ...bRA.AppMetadata,
                ...A.AppMetadata
            }
        }
    }
}
