var GZQ = U((BZQ) => {
    var {
        _optionalChain: MN4
    } = CQ();
    Object.defineProperty(BZQ, "__esModule", {
        value: !0
    });
    var BO1 = G6(),
        RN4 = LA("async_hooks"),
        MpA;

    function _N4() {
        if (!MpA) MpA = new RN4.AsyncLocalStorage;

        function A() {
            return MpA.getStore()
        }

        function Q(G) {
            let Z = {};
            return BO1.ensureHubOnCarrier(Z, G), BO1.getHubFromCarrier(Z)
        }

        function B(G, Z) {
            let Y = A();
            if (Y && MN4([Z, "optionalAccess", (X) => X.reuseExisting])) return G();
            let J = Q(Y);
            return MpA.run(J, () => {
                return G()
            })
        }
        BO1.setAsyncContextStrategy({
            getCurrentHub: A,
            runWithAsyncContext: B
        })
    }
    BZQ.setHooksAsyncContextStrategy = _N4
});
