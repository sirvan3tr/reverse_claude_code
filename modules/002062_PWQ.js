var PWQ = U((Ql) => {
    var zM1 = Ql && Ql.__awaiter || function(A, Q, B, G) {
        function Z(Y) {
            return Y instanceof B ? Y : new B(function(J) {
                J(Y)
            })
        }
        return new(B || (B = Promise))(function(Y, J) {
            function X(K) {
                try {
                    W(G.next(K))
                } catch (V) {
                    J(V)
                }
            }

            function I(K) {
                try {
                    W(G.throw(K))
                } catch (V) {
                    J(V)
                }
            }

            function W(K) {
                K.done ? Y(K.value) : Z(K.value).then(X, I)
            }
            W((G = G.apply(A, Q || [])).next())
        })
    };
    Object.defineProperty(Ql, "__esModule", {
        value: !0
    });
    Ql._makeDataAdapterResult = Ql.DataAdapterCore = void 0;
    var ScA = jE(),
        Yv4 = PcA(),
        xcA = FM1(),
        Al = $h(),
        MWQ = EM1(),
        RWQ = 10;
    class _WQ {
        constructor(A, Q) {
            this._adapterName = A, this._cacheSuffix = Q, this._options = null, this._sdkKey = null, this._lastModifiedStoreKey = `statsig.last_modified_time.${Q}`, this._inMemoryCache = new jWQ
        }
        attach(A, Q) {
            this._sdkKey = A, this._options = Q
        }
        getDataSync(A) {
            let Q = A && (0, xcA._normalizeUser)(A, this._options),
                B = this._getCacheKey(Q),
                G = this._inMemoryCache.get(B, Q);
            if (G) return G;
            let Z = this._loadFromCache(B);
            if (Z) return this._inMemoryCache.add(B, Z), this._inMemoryCache.get(B, Q);
            return null
        }
        setData(A, Q) {
            let B = Q && (0, xcA._normalizeUser)(Q, this._options),
                G = this._getCacheKey(B);
            this._inMemoryCache.add(G, ycA("Bootstrap", A, null, B))
        }
        _getDataAsyncImpl(A, Q, B) {
            return zM1(this, void 0, void 0, function*() {
                if (!Al.Storage.isReady()) yield Al.Storage.isReadyResolver();
                let G = A !== null && A !== void 0 ? A : this.getDataSync(Q),
                    Z = [this._fetchAndPrepFromNetwork(G, Q, B)];
                if (B === null || B === void 0 ? void 0 : B.timeoutMs) Z.push(new Promise((Y) => setTimeout(Y, B.timeoutMs)).then(() => {
                    return ScA.Log.debug("Fetching latest value timed out"), null
                }));
                return yield Promise.race(Z)
            })
        }
        _prefetchDataImpl(A, Q) {
            return zM1(this, void 0, void 0, function*() {
                let B = A && (0, xcA._normalizeUser)(A, this._options),
                    G = this._getCacheKey(B),
                    Z = yield this._getDataAsyncImpl(null, B, Q);
                if (Z) this._inMemoryCache.add(G, Object.assign(Object.assign({}, Z), {
                    source: "Prefetch"
                }))
            })
        }
        _fetchAndPrepFromNetwork(A, Q, B) {
            var G;
            return zM1(this, void 0, void 0, function*() {
                let Z = (G = A === null || A === void 0 ? void 0 : A.data) !== null && G !== void 0 ? G : null,
                    Y = A != null && this._isCachedResultValidFor204(A, Q),
                    J = yield this._fetchFromNetwork(Z, Q, B, Y);
                if (!J) return ScA.Log.debug("No response returned for latest value"), null;
                let X = (0, MWQ._typedJsonParse)(J, "has_updates", "Response"),
                    I = this._getSdkKey(),
                    W = Yv4.StableID.get(I),
                    K = null;
                if ((X === null || X === void 0 ? void 0 : X.has_updates) === !0) K = ycA("Network", J, W, Q);
                else if (Z && (X === null || X === void 0 ? void 0 : X.has_updates) === !1) K = ycA("NetworkNotModified", Z, W, Q);
                else return null;
                let V = this._getCacheKey(Q);
                return this._inMemoryCache.add(V, K), this._writeToCache(V, K), K
            })
        }
        _getSdkKey() {
            if (this._sdkKey != null) return this._sdkKey;
            return ScA.Log.error(`${this._adapterName} is not attached to a Client`), ""
        }
        _loadFromCache(A) {
            var Q;
            let B = (Q = Al.Storage.getItem) === null || Q === void 0 ? void 0 : Q.call(Al.Storage, A);
            if (B == null) return null;
            let G = (0, MWQ._typedJsonParse)(B, "source", "Cached Result");
            return G ? Object.assign(Object.assign({}, G), {
                source: "Cache"
            }) : null
        }
        _writeToCache(A, Q) {
            Al.Storage.setItem(A, JSON.stringify(Q)), this._runLocalStorageCacheEviction(A)
        }
        _runLocalStorageCacheEviction(A) {
            var Q;
            let B = (Q = (0, Al._getObjectFromStorage)(this._lastModifiedStoreKey)) !== null && Q !== void 0 ? Q : {};
            B[A] = Date.now();
            let G = TWQ(B, RWQ);
            if (G) delete B[G], Al.Storage.removeItem(G);
            (0, Al._setObjectInStorage)(this._lastModifiedStoreKey, B)
        }
    }
    Ql.DataAdapterCore = _WQ;

    function ycA(A, Q, B, G) {
        return {
            source: A,
            data: Q,
            receivedAt: Date.now(),
            stableID: B,
            fullUserHash: (0, xcA._getFullUserHash)(G)
        }
    }
    Ql._makeDataAdapterResult = ycA;
    class jWQ {
        constructor() {
            this._data = {}
        }
        get(A, Q) {
            var B;
            let G = this._data[A],
                Z = G === null || G === void 0 ? void 0 : G.stableID,
                Y = (B = Q === null || Q === void 0 ? void 0 : Q.customIDs) === null || B === void 0 ? void 0 : B.stableID;
            if (Y && Z && Y !== Z) return ScA.Log.warn("'StatsigUser.customIDs.stableID' mismatch"), null;
            return G
        }
        add(A, Q) {
            let B = TWQ(this._data, RWQ - 1);
            if (B) delete this._data[B];
            this._data[A] = Q
        }
        merge(A) {
            this._data = Object.assign(Object.assign({}, this._data), A)
        }
    }

    function TWQ(A, Q) {
        let B = Object.keys(A);
        if (B.length <= Q) return null;
        return B.reduce((G, Z) => {
            let Y = A[G],
                J = A[Z];
            if (typeof Y === "object" && typeof J === "object") return J.receivedAt < Y.receivedAt ? Z : G;
            return J < Y ? Z : G
        })
    }
});
