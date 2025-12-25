var HM1 = U((J7A) => {
    var Z7A = J7A && J7A.__awaiter || function(A, Q, B, G) {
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
    Object.defineProperty(J7A, "__esModule", {
        value: !0
    });
    J7A.EventLogger = void 0;
    var hy4 = A$A(),
        gy4 = B7A(),
        G$A = jE(),
        JWQ = Q$A(),
        VM1 = re(),
        uy4 = ZM1(),
        Y7A = $h(),
        my4 = XM1(),
        XWQ = RcA(),
        dy4 = 100,
        py4 = 1e4,
        cy4 = 1000,
        ly4 = 600000,
        iy4 = 500,
        IWQ = 200,
        Z$A = {},
        _cA = {
            Startup: "startup",
            GainedFocus: "gained_focus"
        };
    class se {
        static _safeFlushAndForget(A) {
            var Q;
            (Q = Z$A[A]) === null || Q === void 0 || Q.flush().catch(() => {})
        }
        static _safeRetryFailedLogs(A) {
            var Q;
            (Q = Z$A[A]) === null || Q === void 0 || Q._retryFailedLogs(_cA.GainedFocus)
        }
        constructor(A, Q, B, G) {
            var Z;
            this._sdkKey = A, this._emitter = Q, this._network = B, this._options = G, this._queue = [], this._lastExposureTimeMap = {}, this._nonExposedChecks = {}, this._hasRunQuickFlush = !1, this._creationTime = Date.now(), this._isLoggingDisabled = (G === null || G === void 0 ? void 0 : G.disableLogging) === !0, this._maxQueueSize = (Z = G === null || G === void 0 ? void 0 : G.loggingBufferMaxSize) !== null && Z !== void 0 ? Z : dy4;
            let Y = G === null || G === void 0 ? void 0 : G.networkConfig;
            this._logEventUrlConfig = new my4.UrlConfiguration(JWQ.Endpoint._rgstr, Y === null || Y === void 0 ? void 0 : Y.logEventUrl, Y === null || Y === void 0 ? void 0 : Y.api, Y === null || Y === void 0 ? void 0 : Y.logEventFallbackUrls)
        }
        setLoggingDisabled(A) {
            this._isLoggingDisabled = A
        }
        enqueue(A) {
            if (!this._shouldLogEvent(A)) return;
            if (this._normalizeAndAppendEvent(A), this._quickFlushIfNeeded(), this._queue.length > this._maxQueueSize) se._safeFlushAndForget(this._sdkKey)
        }
        incrementNonExposureCount(A) {
            var Q;
            let B = (Q = this._nonExposedChecks[A]) !== null && Q !== void 0 ? Q : 0;
            this._nonExposedChecks[A] = B + 1
        }
        reset() {
            this._lastExposureTimeMap = {}
        }
        start() {
            if ((0, VM1._isServerEnv)()) return;
            Z$A[this._sdkKey] = this, (0, XWQ._subscribeToVisiblityChanged)((A) => {
                if (A === "background") se._safeFlushAndForget(this._sdkKey);
                else if (A === "foreground") se._safeRetryFailedLogs(this._sdkKey)
            }), this._retryFailedLogs(_cA.Startup), this._startBackgroundFlushInterval()
        }
        stop() {
            return Z7A(this, void 0, void 0, function*() {
                if (this._flushIntervalId) clearInterval(this._flushIntervalId), this._flushIntervalId = null;
                delete Z$A[this._sdkKey], yield this.flush()
            })
        }
        flush() {
            return Z7A(this, void 0, void 0, function*() {
                if (this._appendAndResetNonExposedChecks(), this._queue.length === 0) return;
                let A = this._queue;
                this._queue = [], yield this._sendEvents(A)
            })
        }
        _quickFlushIfNeeded() {
            if (this._hasRunQuickFlush) return;
            if (this._hasRunQuickFlush = !0, Date.now() - this._creationTime > IWQ) return;
            setTimeout(() => se._safeFlushAndForget(this._sdkKey), IWQ)
        }
        _shouldLogEvent(A) {
            if ((0, VM1._isServerEnv)()) return !1;
            if (!(0, uy4._isExposureEvent)(A)) return !0;
            let Q = A.user ? A.user : {
                    statsigEnvironment: void 0
                },
                B = (0, hy4._getUserStorageKey)(this._sdkKey, Q),
                G = A.metadata ? A.metadata : {},
                Z = [A.eventName, B, G.gate, G.config, G.ruleID, G.allocatedExperiment, G.parameterName, String(G.isExplicitParameter), G.reason].join("|"),
                Y = this._lastExposureTimeMap[Z],
                J = Date.now();
            if (Y && J - Y < ly4) return !1;
            if (Object.keys(this._lastExposureTimeMap).length > cy4) this._lastExposureTimeMap = {};
            return this._lastExposureTimeMap[Z] = J, !0
        }
        _sendEvents(A) {
            var Q, B;
            return Z7A(this, void 0, void 0, function*() {
                if (this._isLoggingDisabled) return this._saveFailedLogsToStorage(A), !1;
                try {
                    let Z = (0, XWQ._isUnloading)() && this._network.isBeaconSupported() && ((B = (Q = this._options) === null || Q === void 0 ? void 0 : Q.networkConfig) === null || B === void 0 ? void 0 : B.networkOverrideFunc) == null;
                    if (this._emitter({
                            name: "pre_logs_flushed",
                            events: A
                        }), (Z ? yield this._sendEventsViaBeacon(A): yield this._sendEventsViaPost(A)).success) return this._emitter({
                        name: "logs_flushed",
                        events: A
                    }), !0;
                    else return G$A.Log.warn("Failed to flush events."), this._saveFailedLogsToStorage(A), !1
                } catch (G) {
                    return G$A.Log.warn("Failed to flush events."), !1
                }
            })
        }
        _sendEventsViaPost(A) {
            var Q;
            return Z7A(this, void 0, void 0, function*() {
                let B = yield this._network.post(this._getRequestData(A)), G = (Q = B === null || B === void 0 ? void 0 : B.code) !== null && Q !== void 0 ? Q : -1;
                return {
                    success: G >= 200 && G < 300
                }
            })
        }
        _sendEventsViaBeacon(A) {
            return Z7A(this, void 0, void 0, function*() {
                return {
                    success: yield this._network.beacon(this._getRequestData(A))
                }
            })
        }
        _getRequestData(A) {
            return {
                sdkKey: this._sdkKey,
                data: {
                    events: A
                },
                urlConfig: this._logEventUrlConfig,
                retries: 3,
                isCompressable: !0,
                params: {
                    [JWQ.NetworkParam.EventCount]: String(A.length)
                }
            }
        }
        _saveFailedLogsToStorage(A) {
            while (A.length > iy4) A.shift();
            let Q = this._getStorageKey();
            try {
                (0, Y7A._setObjectInStorage)(Q, A)
            } catch (B) {
                G$A.Log.warn("Unable to save failed logs to storage")
            }
        }
        _retryFailedLogs(A) {
            let Q = this._getStorageKey();
            (() => Z7A(this, void 0, void 0, function*() {
                if (!Y7A.Storage.isReady()) yield Y7A.Storage.isReadyResolver();
                let B = (0, Y7A._getObjectFromStorage)(Q);
                if (!B) return;
                if (A === _cA.Startup) Y7A.Storage.removeItem(Q);
                if ((yield this._sendEvents(B)) && A === _cA.GainedFocus) Y7A.Storage.removeItem(Q)
            }))().catch(() => {
                G$A.Log.warn("Failed to flush stored logs")
            })
        }
        _getStorageKey() {
            return `statsig.failed_logs.${(0,gy4._DJB2)(this._sdkKey)}`
        }
        _normalizeAndAppendEvent(A) {
            if (A.user) A.user = Object.assign({}, A.user), delete A.user.privateAttributes;
            let Q = {},
                B = this._getCurrentPageUrl();
            if (B) Q.statsigMetadata = {
                currentPage: B
            };
            let G = Object.assign(Object.assign({}, A), Q);
            G$A.Log.debug("Enqueued Event:", G), this._queue.push(G)
        }
        _appendAndResetNonExposedChecks() {
            if (Object.keys(this._nonExposedChecks).length === 0) return;
            this._normalizeAndAppendEvent({
                eventName: "statsig::non_exposed_checks",
                user: null,
                time: Date.now(),
                metadata: {
                    checks: Object.assign({}, this._nonExposedChecks)
                }
            }), this._nonExposedChecks = {}
        }
        _getCurrentPageUrl() {
            var A;
            if (((A = this._options) === null || A === void 0 ? void 0 : A.includeCurrentPageUrlWithEvents) === !1) return;
            return (0, VM1._getCurrentPageUrlSafe)()
        }
        _startBackgroundFlushInterval() {
            var A, Q;
            let B = (Q = (A = this._options) === null || A === void 0 ? void 0 : A.loggingIntervalMs) !== null && Q !== void 0 ? Q : py4,
                G = setInterval(() => {
                    let Z = Z$A[this._sdkKey];
                    if (!Z || Z._flushIntervalId !== G) clearInterval(G);
                    else se._safeFlushAndForget(this._sdkKey)
                }, B);
            this._flushIntervalId = G
        }
    }
    J7A.EventLogger = se
});
