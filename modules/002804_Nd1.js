var Nd1 = U((eAB) => {
    Object.defineProperty(eAB, "__esModule", {
        value: !0
    });
    eAB.ProxyTracer = void 0;
    var Gx8 = qd1(),
        Zx8 = new Gx8.NoopTracer;
    class tAB {
        constructor(A, Q, B, G) {
            this._provider = A, this.name = Q, this.version = B, this.options = G
        }
        startSpan(A, Q, B) {
            return this._getTracer().startSpan(A, Q, B)
        }
        startActiveSpan(A, Q, B, G) {
            let Z = this._getTracer();
            return Reflect.apply(Z.startActiveSpan, Z, arguments)
        }
        _getTracer() {
            if (this._delegate) return this._delegate;
            let A = this._provider.getDelegateTracer(this.name, this.version, this.options);
            if (!A) return Zx8;
            return this._delegate = A, this._delegate
        }
    }
    eAB.ProxyTracer = tAB
});
