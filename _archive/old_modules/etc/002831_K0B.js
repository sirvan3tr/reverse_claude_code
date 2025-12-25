var K0B = U((I0B) => {
    Object.defineProperty(I0B, "__esModule", {
        value: !0
    });
    I0B.TraceAPI = void 0;
    var fd1 = O1A(),
        Y0B = Ld1(),
        J0B = MsA(),
        mZA = $d1(),
        X0B = M1A(),
        hd1 = "trace";
    class gd1 {
        constructor() {
            this._proxyTracerProvider = new Y0B.ProxyTracerProvider, this.wrapSpanContext = J0B.wrapSpanContext, this.isSpanContextValid = J0B.isSpanContextValid, this.deleteSpan = mZA.deleteSpan, this.getSpan = mZA.getSpan, this.getActiveSpan = mZA.getActiveSpan, this.getSpanContext = mZA.getSpanContext, this.setSpan = mZA.setSpan, this.setSpanContext = mZA.setSpanContext
        }
        static getInstance() {
            if (!this._instance) this._instance = new gd1;
            return this._instance
        }
        setGlobalTracerProvider(A) {
            let Q = (0, fd1.registerGlobal)(hd1, this._proxyTracerProvider, X0B.DiagAPI.instance());
            if (Q) this._proxyTracerProvider.setDelegate(A);
            return Q
        }
        getTracerProvider() {
            return (0, fd1.getGlobal)(hd1) || this._proxyTracerProvider
        }
        getTracer(A, Q) {
            return this.getTracerProvider().getTracer(A, Q)
        }
        disable() {
            (0, fd1.unregisterGlobal)(hd1, X0B.DiagAPI.instance()), this._proxyTracerProvider = new Y0B.ProxyTracerProvider
        }
    }
    I0B.TraceAPI = gd1
});
