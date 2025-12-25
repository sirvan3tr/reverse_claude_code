var rqA = U((PAB) => {
    Object.defineProperty(PAB, "__esModule", {
        value: !0
    });
    PAB.ContextAPI = void 0;
    var TS8 = jAB(),
        Vd1 = O1A(),
        TAB = M1A(),
        Hd1 = "context",
        PS8 = new TS8.NoopContextManager;
    class Dd1 {
        constructor() {}
        static getInstance() {
            if (!this._instance) this._instance = new Dd1;
            return this._instance
        }
        setGlobalContextManager(A) {
            return (0, Vd1.registerGlobal)(Hd1, A, TAB.DiagAPI.instance())
        }
        active() {
            return this._getContextManager().active()
        }
        with(A, Q, B, ...G) {
            return this._getContextManager().with(A, Q, B, ...G)
        }
        bind(A, Q) {
            return this._getContextManager().bind(A, Q)
        }
        _getContextManager() {
            return (0, Vd1.getGlobal)(Hd1) || PS8
        }
        disable() {
            this._getContextManager().disable(), (0, Vd1.unregisterGlobal)(Hd1, TAB.DiagAPI.instance())
        }
    }
    PAB.ContextAPI = Dd1
});
