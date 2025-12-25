var g1B = U((f1B) => {
    Object.defineProperty(f1B, "__esModule", {
        value: !0
    });
    f1B.MetricsAPI = void 0;
    var _x8 = k1B(),
        Pd1 = O1A(),
        b1B = M1A(),
        Sd1 = "metrics";
    class xd1 {
        constructor() {}
        static getInstance() {
            if (!this._instance) this._instance = new xd1;
            return this._instance
        }
        setGlobalMeterProvider(A) {
            return (0, Pd1.registerGlobal)(Sd1, A, b1B.DiagAPI.instance())
        }
        getMeterProvider() {
            return (0, Pd1.getGlobal)(Sd1) || _x8.NOOP_METER_PROVIDER
        }
        getMeter(A, Q, B) {
            return this.getMeterProvider().getMeter(A, Q, B)
        }
        disable() {
            (0, Pd1.unregisterGlobal)(Sd1, b1B.DiagAPI.instance())
        }
    }
    f1B.MetricsAPI = xd1
});
