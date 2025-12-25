var Ld1 = U((J1B) => {
    Object.defineProperty(J1B, "__esModule", {
        value: !0
    });
    J1B.ProxyTracerProvider = void 0;
    var Jx8 = Nd1(),
        Xx8 = Z1B(),
        Ix8 = new Xx8.NoopTracerProvider;
    class Y1B {
        getTracer(A, Q, B) {
            var G;
            return (G = this.getDelegateTracer(A, Q, B)) !== null && G !== void 0 ? G : new Jx8.ProxyTracer(this, A, Q, B)
        }
        getDelegate() {
            var A;
            return (A = this._delegate) !== null && A !== void 0 ? A : Ix8
        }
        setDelegate(A) {
            this._delegate = A
        }
        getDelegateTracer(A, Q, B) {
            var G;
            return (G = this._delegate) === null || G === void 0 ? void 0 : G.getTracer(A, Q, B)
        }
    }
    J1B.ProxyTracerProvider = Y1B
});
