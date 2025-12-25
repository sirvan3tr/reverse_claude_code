var XVQ = U((X$A) => {
    var PM1 = X$A && X$A.__awaiter || function(A, Q, B, G) {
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
    Object.defineProperty(X$A, "__esModule", {
        value: !0
    });
    var w3 = Gl(),
        pk4 = nKQ(),
        ck4 = jM1(),
        JVQ = GVQ(),
        lk4 = YVQ();
    class dcA extends w3.StatsigClientBase {
        static instance(A) {
            let Q = (0, w3._getStatsigGlobal)().instance(A);
            if (Q instanceof dcA) return Q;
            return w3.Log.warn((0, w3._isServerEnv)() ? "StatsigClient.instance is not supported in server environments" : "Unable to find StatsigClient instance"), new dcA(A !== null && A !== void 0 ? A : "", {})
        }
        constructor(A, Q, B = null) {
            var G, Z;
            w3.SDKType._setClientType(A, "javascript-client");
            let Y = new ck4.default(B, (X) => {
                this.$emt(X)
            });
            super(A, (G = B === null || B === void 0 ? void 0 : B.dataAdapter) !== null && G !== void 0 ? G : new lk4.StatsigEvaluationsDataAdapter, Y, B);
            this.getFeatureGate = this._memoize(w3.MemoPrefix._gate, this._getFeatureGateImpl.bind(this)), this.getDynamicConfig = this._memoize(w3.MemoPrefix._dynamicConfig, this._getDynamicConfigImpl.bind(this)), this.getExperiment = this._memoize(w3.MemoPrefix._experiment, this._getExperimentImpl.bind(this)), this.getLayer = this._memoize(w3.MemoPrefix._layer, this._getLayerImpl.bind(this)), this.getParameterStore = this._memoize(w3.MemoPrefix._paramStore, this._getParameterStoreImpl.bind(this)), this._store = new pk4.default(A), this._network = Y, this._user = this._configureUser(Q, B);
            let J = (Z = B === null || B === void 0 ? void 0 : B.plugins) !== null && Z !== void 0 ? Z : [];
            for (let X of J) X.bind(this)
        }
        initializeSync(A) {
            var Q;
            if (this.loadingStatus !== "Uninitialized") return (0, w3.createUpdateDetails)(!0, this._store.getSource(), -1, null, null, ["MultipleInitializations", ...(Q = this._store.getWarnings()) !== null && Q !== void 0 ? Q : []]);
            return this._logger.start(), this.updateUserSync(this._user, A)
        }
        initializeAsync(A) {
            return PM1(this, void 0, void 0, function*() {
                if (this._initializePromise) return this._initializePromise;
                return this._initializePromise = this._initializeAsyncImpl(A), this._initializePromise
            })
        }
        updateUserSync(A, Q) {
            var B;
            let G = performance.now(),
                Z = [...(B = this._store.getWarnings()) !== null && B !== void 0 ? B : []];
            this._resetForUser(A);
            let Y = this.dataAdapter.getDataSync(this._user);
            if (Y == null) Z.push("NoCachedValues");
            this._store.setValues(Y, this._user), this._finalizeUpdate(Y);
            let J = Q === null || Q === void 0 ? void 0 : Q.disableBackgroundCacheRefresh;
            if (J === !0 || J == null && (Y === null || Y === void 0 ? void 0 : Y.source) === "Bootstrap") return (0, w3.createUpdateDetails)(!0, this._store.getSource(), performance.now() - G, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), Z);
            return this._runPostUpdate(Y !== null && Y !== void 0 ? Y : null, this._user), (0, w3.createUpdateDetails)(!0, this._store.getSource(), performance.now() - G, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), Z)
        }
        updateUserAsync(A, Q) {
            return PM1(this, void 0, void 0, function*() {
                this._resetForUser(A);
                let B = this._user;
                w3.Diagnostics._markInitOverallStart(this._sdkKey);
                let G = this.dataAdapter.getDataSync(B);
                if (this._store.setValues(G, this._user), this._setStatus("Loading", G), G = yield this.dataAdapter.getDataAsync(G, B, Q), B !== this._user) return (0, w3.createUpdateDetails)(!1, this._store.getSource(), -1, Error("User changed during update"), this._network.getLastUsedInitUrlAndReset());
                let Z = !1;
                if (G != null) w3.Diagnostics._markInitProcessStart(this._sdkKey), Z = this._store.setValues(G, this._user), w3.Diagnostics._markInitProcessEnd(this._sdkKey, {
                    success: Z
                });
                if (this._finalizeUpdate(G), !Z) this._errorBoundary.attachErrorIfNoneExists(w3.UPDATE_DETAIL_ERROR_MESSAGES.NO_NETWORK_DATA), this.$emt({
                    name: "initialization_failure"
                });
                w3.Diagnostics._markInitOverallEnd(this._sdkKey, Z, this._store.getCurrentSourceDetails());
                let Y = w3.Diagnostics._enqueueDiagnosticsEvent(this._user, this._logger, this._sdkKey, this._options);
                return (0, w3.createUpdateDetails)(Z, this._store.getSource(), Y, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), this._store.getWarnings())
            })
        }
        getContext() {
            return {
                sdkKey: this._sdkKey,
                options: this._options,
                values: this._store.getValues(),
                user: JSON.parse(JSON.stringify(this._user)),
                errorBoundary: this._errorBoundary,
                session: w3.StatsigSession.get(this._sdkKey),
                stableID: w3.StableID.get(this._sdkKey)
            }
        }
        checkGate(A, Q) {
            return this.getFeatureGate(A, Q).value
        }
        logEvent(A, Q, B) {
            let G = typeof A === "string" ? {
                eventName: A,
                value: Q,
                metadata: B
            } : A;
            this._logger.enqueue(Object.assign(Object.assign({}, G), {
                user: this._user,
                time: Date.now()
            }))
        }
        _primeReadyRipcord() {
            this.$on("error", () => {
                this.loadingStatus === "Loading" && this._finalizeUpdate(null)
            })
        }
        _initializeAsyncImpl(A) {
            return PM1(this, void 0, void 0, function*() {
                if (!w3.Storage.isReady()) yield w3.Storage.isReadyResolver();
                return this._logger.start(), this.updateUserAsync(this._user, A)
            })
        }
        _finalizeUpdate(A) {
            this._store.finalize(), this._setStatus("Ready", A)
        }
        _runPostUpdate(A, Q) {
            this.dataAdapter.getDataAsync(A, Q, {
                priority: "low"
            }).catch((B) => {
                w3.Log.error("An error occurred after update.", B)
            })
        }
        _resetForUser(A) {
            this._logger.reset(), this._store.reset(), this._user = this._configureUser(A, this._options)
        }
        _configureUser(A, Q) {
            var B;
            let G = (0, w3._normalizeUser)(A, Q),
                Z = (B = G.customIDs) === null || B === void 0 ? void 0 : B.stableID;
            if (Z) w3.StableID.setOverride(Z, this._sdkKey);
            return G
        }
        _getFeatureGateImpl(A, Q) {
            var B, G;
            let {
                result: Z,
                details: Y
            } = this._store.getGate(A), J = (0, w3._makeFeatureGate)(A, Y, Z), X = (G = (B = this.overrideAdapter) === null || B === void 0 ? void 0 : B.getGateOverride) === null || G === void 0 ? void 0 : G.call(B, J, this._user, Q), I = X !== null && X !== void 0 ? X : J;
            return this._enqueueExposure(A, (0, w3._createGateExposure)(this._user, I, this._store.getExposureMapping()), Q), this.$emt({
                name: "gate_evaluation",
                gate: I
            }), I
        }
        _getDynamicConfigImpl(A, Q) {
            var B, G;
            let {
                result: Z,
                details: Y
            } = this._store.getConfig(A), J = (0, w3._makeDynamicConfig)(A, Y, Z), X = (G = (B = this.overrideAdapter) === null || B === void 0 ? void 0 : B.getDynamicConfigOverride) === null || G === void 0 ? void 0 : G.call(B, J, this._user, Q), I = X !== null && X !== void 0 ? X : J;
            return this._enqueueExposure(A, (0, w3._createConfigExposure)(this._user, I, this._store.getExposureMapping()), Q), this.$emt({
                name: "dynamic_config_evaluation",
                dynamicConfig: I
            }), I
        }
        _getExperimentImpl(A, Q) {
            var B, G, Z, Y;
            let {
                result: J,
                details: X
            } = this._store.getConfig(A), I = (0, w3._makeExperiment)(A, X, J);
            if (I.__evaluation != null) I.__evaluation.secondary_exposures = (0, w3._mapExposures)((G = (B = I.__evaluation) === null || B === void 0 ? void 0 : B.secondary_exposures) !== null && G !== void 0 ? G : [], this._store.getExposureMapping());
            let W = (Y = (Z = this.overrideAdapter) === null || Z === void 0 ? void 0 : Z.getExperimentOverride) === null || Y === void 0 ? void 0 : Y.call(Z, I, this._user, Q),
                K = W !== null && W !== void 0 ? W : I;
            return this._enqueueExposure(A, (0, w3._createConfigExposure)(this._user, K, this._store.getExposureMapping()), Q), this.$emt({
                name: "experiment_evaluation",
                experiment: K
            }), K
        }
        _getLayerImpl(A, Q) {
            var B, G, Z;
            let {
                result: Y,
                details: J
            } = this._store.getLayer(A), X = (0, w3._makeLayer)(A, J, Y), I = (G = (B = this.overrideAdapter) === null || B === void 0 ? void 0 : B.getLayerOverride) === null || G === void 0 ? void 0 : G.call(B, X, this._user, Q);
            if (Q === null || Q === void 0 ? void 0 : Q.disableExposureLog) this._logger.incrementNonExposureCount(A);
            let W = (0, w3._mergeOverride)(X, I, (Z = I === null || I === void 0 ? void 0 : I.__value) !== null && Z !== void 0 ? Z : X.__value, (K) => {
                if (Q === null || Q === void 0 ? void 0 : Q.disableExposureLog) return;
                this._enqueueExposure(A, (0, w3._createLayerParameterExposure)(this._user, W, K, this._store.getExposureMapping()), Q)
            });
            return this.$emt({
                name: "layer_evaluation",
                layer: W
            }), W
        }
        _getParameterStoreImpl(A, Q) {
            var B, G;
            let {
                result: Z,
                details: Y
            } = this._store.getParamStore(A);
            this._logger.incrementNonExposureCount(A);
            let J = {
                    name: A,
                    details: Y,
                    __configuration: Z,
                    get: (0, JVQ._makeParamStoreGetter)(this, Z, Q)
                },
                X = (G = (B = this.overrideAdapter) === null || B === void 0 ? void 0 : B.getParamStoreOverride) === null || G === void 0 ? void 0 : G.call(B, J, Q);
            if (X != null) J.__configuration = X.config, J.details = X.details, J.get = (0, JVQ._makeParamStoreGetter)(this, X.config, Q);
            return J
        }
    }
    X$A.default = dcA
});
