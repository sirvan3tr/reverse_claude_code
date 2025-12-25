var l0B = U((p0B) => {
    Object.defineProperty(p0B, "__esModule", {
        value: !0
    });
    p0B.LogsAPI = void 0;
    var _M = m0B(),
        $y8 = ld1(),
        d0B = id1();
    class od1 {
        constructor() {
            this._proxyLoggerProvider = new d0B.ProxyLoggerProvider
        }
        static getInstance() {
            if (!this._instance) this._instance = new od1;
            return this._instance
        }
        setGlobalLoggerProvider(A) {
            if (_M._global[_M.GLOBAL_LOGS_API_KEY]) return this.getLoggerProvider();
            return _M._global[_M.GLOBAL_LOGS_API_KEY] = (0, _M.makeGetter)(_M.API_BACKWARDS_COMPATIBILITY_VERSION, A, $y8.NOOP_LOGGER_PROVIDER), this._proxyLoggerProvider._setDelegate(A), A
        }
        getLoggerProvider() {
            var A, Q;
            return (Q = (A = _M._global[_M.GLOBAL_LOGS_API_KEY]) === null || A === void 0 ? void 0 : A.call(_M._global, _M.API_BACKWARDS_COMPATIBILITY_VERSION)) !== null && Q !== void 0 ? Q : this._proxyLoggerProvider
        }
        getLogger(A, Q, B) {
            return this.getLoggerProvider().getLogger(A, Q, B)
        }
        disable() {
            delete _M._global[_M.GLOBAL_LOGS_API_KEY], this._proxyLoggerProvider = new d0B.ProxyLoggerProvider
        }
    }
    p0B.LogsAPI = od1
});
