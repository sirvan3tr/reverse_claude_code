var P0B = U((j0B) => {
    Object.defineProperty(j0B, "__esModule", {
        value: !0
    });
    j0B.ProxyLogger = void 0;
    var Jy8 = _sA();
    class _0B {
        constructor(A, Q, B, G) {
            this._provider = A, this.name = Q, this.version = B, this.options = G
        }
        emit(A) {
            this._getLogger().emit(A)
        }
        _getLogger() {
            if (this._delegate) return this._delegate;
            let A = this._provider._getDelegateLogger(this.name, this.version, this.options);
            if (!A) return Jy8.NOOP_LOGGER;
            return this._delegate = A, this._delegate
        }
    }
    j0B.ProxyLogger = _0B
});
