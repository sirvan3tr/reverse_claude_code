var YVQ = U((H7A) => {
    var mk4 = H7A && H7A.__awaiter || function(A, Q, B, G) {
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
    Object.defineProperty(H7A, "__esModule", {
        value: !0
    });
    H7A.StatsigEvaluationsDataAdapter = void 0;
    var AAA = Gl(),
        dk4 = jM1();
    class ZVQ extends AAA.DataAdapterCore {
        constructor() {
            super("EvaluationsDataAdapter", "evaluations");
            this._network = null, this._options = null
        }
        attach(A, Q) {
            super.attach(A, Q), this._network = new dk4.default(Q !== null && Q !== void 0 ? Q : {})
        }
        getDataAsync(A, Q, B) {
            return this._getDataAsyncImpl(A, (0, AAA._normalizeUser)(Q, this._options), B)
        }
        prefetchData(A, Q) {
            return this._prefetchDataImpl(A, Q)
        }
        setData(A) {
            let Q = (0, AAA._typedJsonParse)(A, "has_updates", "data");
            if (Q && "user" in Q) super.setData(A, Q.user);
            else AAA.Log.error("StatsigUser not found. You may be using an older server SDK version. Please upgrade your SDK or use setDataLegacy.")
        }
        setDataLegacy(A, Q) {
            super.setData(A, Q)
        }
        _fetchFromNetwork(A, Q, B, G) {
            var Z;
            return mk4(this, void 0, void 0, function*() {
                let Y = yield(Z = this._network) === null || Z === void 0 ? void 0 : Z.fetchEvaluations(this._getSdkKey(), A, B === null || B === void 0 ? void 0 : B.priority, Q, G);
                return Y !== null && Y !== void 0 ? Y : null
            })
        }
        _getCacheKey(A) {
            var Q;
            let B = (0, AAA._getStorageKey)(this._getSdkKey(), A, (Q = this._options) === null || Q === void 0 ? void 0 : Q.customUserCacheKeyFunc);
            return `${AAA.DataAdapterCachePrefix}.${this._cacheSuffix}.${B}`
        }
        _isCachedResultValidFor204(A, Q) {
            return A.fullUserHash != null && A.fullUserHash === (0, AAA._getFullUserHash)(Q)
        }
    }
    H7A.StatsigEvaluationsDataAdapter = ZVQ
});
