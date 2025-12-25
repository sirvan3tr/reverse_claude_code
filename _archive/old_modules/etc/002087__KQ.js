var _KQ = U((V7A) => {
    var Qk4 = V7A && V7A.__awaiter || function(A, Q, B, G) {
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
    Object.defineProperty(V7A, "__esModule", {
        value: !0
    });
    V7A.StatsigClientBase = void 0;
    oe();
    var Bk4 = oe(),
        Gk4 = CM1(),
        Zk4 = HM1(),
        MM1 = jE(),
        Yk4 = $M1(),
        Jk4 = re(),
        Xk4 = bcA(),
        fcA = $h(),
        Ik4 = 3000;
    class RKQ {
        constructor(A, Q, B, G) {
            var Z;
            this.loadingStatus = "Uninitialized", this._initializePromise = null, this._listeners = {};
            let Y = this.$emt.bind(this);
            (G === null || G === void 0 ? void 0 : G.logLevel) != null && (MM1.Log.level = G.logLevel), (G === null || G === void 0 ? void 0 : G.disableStorage) && fcA.Storage._setDisabled(!0), (G === null || G === void 0 ? void 0 : G.initialSessionID) && Xk4.StatsigSession.overrideInitialSessionID(G.initialSessionID, A), (G === null || G === void 0 ? void 0 : G.storageProvider) && fcA.Storage._setProvider(G.storageProvider), this._sdkKey = A, this._options = G !== null && G !== void 0 ? G : {}, this._memoCache = {}, this.overrideAdapter = (Z = G === null || G === void 0 ? void 0 : G.overrideAdapter) !== null && Z !== void 0 ? Z : null, this._logger = new Zk4.EventLogger(A, Y, B, G), this._errorBoundary = new Gk4.ErrorBoundary(A, G, Y), this._errorBoundary.wrap(this), this._errorBoundary.wrap(Q), this._errorBoundary.wrap(this._logger), B.setErrorBoundary(this._errorBoundary), this.dataAdapter = Q, this.dataAdapter.attach(A, G), this.storageProvider = fcA.Storage, this._primeReadyRipcord(), Wk4(A, this)
        }
        updateRuntimeOptions(A) {
            if (A.disableLogging != null) this._options.disableLogging = A.disableLogging, this._logger.setLoggingDisabled(A.disableLogging);
            if (A.disableStorage != null) this._options.disableStorage = A.disableStorage, fcA.Storage._setDisabled(A.disableStorage)
        }
        flush() {
            return this._logger.flush()
        }
        shutdown() {
            return Qk4(this, void 0, void 0, function*() {
                this.$emt({
                    name: "pre_shutdown"
                }), this._setStatus("Uninitialized", null), this._initializePromise = null, yield this._logger.stop()
            })
        }
        on(A, Q) {
            if (!this._listeners[A]) this._listeners[A] = [];
            this._listeners[A].push(Q)
        }
        off(A, Q) {
            if (this._listeners[A]) {
                let B = this._listeners[A].indexOf(Q);
                if (B !== -1) this._listeners[A].splice(B, 1)
            }
        }
        $on(A, Q) {
            Q.__isInternal = !0, this.on(A, Q)
        }
        $emt(A) {
            var Q;
            let B = (G) => {
                try {
                    G(A)
                } catch (Z) {
                    if (G.__isInternal === !0) {
                        this._errorBoundary.logError(`__emit:${A.name}`, Z);
                        return
                    }
                    MM1.Log.error("An error occurred in a StatsigClientEvent listener. This is not an issue with Statsig.", A)
                }
            };
            if (this._listeners[A.name]) this._listeners[A.name].forEach((G) => B(G));
            (Q = this._listeners["*"]) === null || Q === void 0 || Q.forEach(B)
        }
        _setStatus(A, Q) {
            this.loadingStatus = A, this._memoCache = {}, this.$emt({
                name: "values_updated",
                status: A,
                values: Q
            })
        }
        _enqueueExposure(A, Q, B) {
            if ((B === null || B === void 0 ? void 0 : B.disableExposureLog) === !0) {
                this._logger.incrementNonExposureCount(A);
                return
            }
            this._logger.enqueue(Q)
        }
        _memoize(A, Q) {
            return (B, G) => {
                if (this._options.disableEvaluationMemoization) return Q(B, G);
                let Z = (0, Yk4.createMemoKey)(A, B, G);
                if (!Z) return Q(B, G);
                if (!(Z in this._memoCache)) {
                    if (Object.keys(this._memoCache).length >= Ik4) this._memoCache = {};
                    this._memoCache[Z] = Q(B, G)
                }
                return this._memoCache[Z]
            }
        }
    }
    V7A.StatsigClientBase = RKQ;

    function Wk4(A, Q) {
        var B;
        if ((0, Jk4._isServerEnv)()) return;
        let G = (0, Bk4._getStatsigGlobal)(),
            Z = (B = G.instances) !== null && B !== void 0 ? B : {},
            Y = Q;
        if (Z[A] != null) MM1.Log.warn("Creating multiple Statsig clients with the same SDK key can lead to unexpected behavior. Multi-instance support requires different SDK keys.");
        if (Z[A] = Y, !G.firstInstance) G.firstInstance = Y;
        G.instances = Z, __STATSIG__ = G
    }
});
