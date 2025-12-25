var Q0B = U((e1B) => {
    Object.defineProperty(e1B, "__esModule", {
        value: !0
    });
    e1B.PropagationAPI = void 0;
    var vd1 = O1A(),
        fx8 = i1B(),
        s1B = Kd1(),
        RsA = r1B(),
        hx8 = tm1(),
        t1B = M1A(),
        kd1 = "propagation",
        gx8 = new fx8.NoopTextMapPropagator;
    class bd1 {
        constructor() {
            this.createBaggage = hx8.createBaggage, this.getBaggage = RsA.getBaggage, this.getActiveBaggage = RsA.getActiveBaggage, this.setBaggage = RsA.setBaggage, this.deleteBaggage = RsA.deleteBaggage
        }
        static getInstance() {
            if (!this._instance) this._instance = new bd1;
            return this._instance
        }
        setGlobalPropagator(A) {
            return (0, vd1.registerGlobal)(kd1, A, t1B.DiagAPI.instance())
        }
        inject(A, Q, B = s1B.defaultTextMapSetter) {
            return this._getGlobalPropagator().inject(A, Q, B)
        }
        extract(A, Q, B = s1B.defaultTextMapGetter) {
            return this._getGlobalPropagator().extract(A, Q, B)
        }
        fields() {
            return this._getGlobalPropagator().fields()
        }
        disable() {
            (0, vd1.unregisterGlobal)(kd1, t1B.DiagAPI.instance())
        }
        _getGlobalPropagator() {
            return (0, vd1.getGlobal)(kd1) || gx8
        }
    }
    e1B.PropagationAPI = bd1
});
