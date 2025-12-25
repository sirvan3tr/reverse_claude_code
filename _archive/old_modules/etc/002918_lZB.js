var lZB = U((dZB) => {
    Object.defineProperty(dZB, "__esModule", {
        value: !0
    });
    dZB.LoggerProvider = dZB.DEFAULT_LOGGER_NAME = void 0;
    var psA = y9(),
        va8 = rd1(),
        ka8 = lZA(),
        gZB = O3(),
        ba8 = LZB(),
        uZB = RZB(),
        fa8 = hZB();
    dZB.DEFAULT_LOGGER_NAME = "unknown";
    class mZB {
        _shutdownOnce;
        _sharedState;
        constructor(A = {}) {
            let Q = (0, gZB.merge)({}, (0, uZB.loadDefaultConfig)(), A),
                B = A.resource ?? (0, ka8.defaultResource)();
            this._sharedState = new fa8.LoggerProviderSharedState(B, Q.forceFlushTimeoutMillis, (0, uZB.reconfigureLimits)(Q.logRecordLimits), A?.processors ?? []), this._shutdownOnce = new gZB.BindOnceFuture(this._shutdown, this)
        }
        getLogger(A, Q, B) {
            if (this._shutdownOnce.isCalled) return psA.diag.warn("A shutdown LoggerProvider cannot provide a Logger"), va8.NOOP_LOGGER;
            if (!A) psA.diag.warn("Logger requested without instrumentation scope name.");
            let G = A || dZB.DEFAULT_LOGGER_NAME,
                Z = `${G}@${Q||""}:${B?.schemaUrl||""}`;
            if (!this._sharedState.loggers.has(Z)) this._sharedState.loggers.set(Z, new ba8.Logger({
                name: G,
                version: Q,
                schemaUrl: B?.schemaUrl
            }, this._sharedState));
            return this._sharedState.loggers.get(Z)
        }
        forceFlush() {
            if (this._shutdownOnce.isCalled) return psA.diag.warn("invalid attempt to force flush after LoggerProvider shutdown"), this._shutdownOnce.promise;
            return this._sharedState.activeProcessor.forceFlush()
        }
        shutdown() {
            if (this._shutdownOnce.isCalled) return psA.diag.warn("shutdown may only be called once per LoggerProvider"), this._shutdownOnce.promise;
            return this._shutdownOnce.call()
        }
        _shutdown() {
            return this._sharedState.activeProcessor.shutdown()
        }
    }
    dZB.LoggerProvider = mZB
});
