var id1 = U((x0B) => {
    Object.defineProperty(x0B, "__esModule", {
        value: !0
    });
    x0B.ProxyLoggerProvider = void 0;
    var Xy8 = ld1(),
        Iy8 = P0B();
    class S0B {
        getLogger(A, Q, B) {
            var G;
            return (G = this._getDelegateLogger(A, Q, B)) !== null && G !== void 0 ? G : new Iy8.ProxyLogger(this, A, Q, B)
        }
        _getDelegate() {
            var A;
            return (A = this._delegate) !== null && A !== void 0 ? A : Xy8.NOOP_LOGGER_PROVIDER
        }
        _setDelegate(A) {
            this._delegate = A
        }
        _getDelegateLogger(A, Q, B) {
            var G;
            return (G = this._delegate) === null || G === void 0 ? void 0 : G.getLogger(A, Q, B)
        }
    }
    x0B.ProxyLoggerProvider = S0B
});
