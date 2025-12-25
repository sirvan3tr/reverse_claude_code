var KCA = U((I6Q) => {
    Object.defineProperty(I6Q, "__esModule", {
        value: !0
    });
    var LdA = CQ(),
        kJ4 = XK();

    function X6Q() {
        return LdA.getGlobalSingleton("globalEventProcessors", () => [])
    }

    function bJ4(A) {
        X6Q().push(A)
    }

    function bN1(A, Q, B, G = 0) {
        return new LdA.SyncPromise((Z, Y) => {
            let J = A[G];
            if (Q === null || typeof J !== "function") Z(Q);
            else {
                let X = J({
                    ...Q
                }, B);
                if (kJ4.DEBUG_BUILD && J.id && X === null && LdA.logger.log(`Event processor "${J.id}" dropped event`), LdA.isThenable(X)) X.then((I) => bN1(A, I, B, G + 1).then(Z)).then(null, Y);
                else bN1(A, X, B, G + 1).then(Z).then(null, Y)
            }
        })
    }
    I6Q.addGlobalEventProcessor = bJ4;
    I6Q.getGlobalEventProcessors = X6Q;
    I6Q.notifyEventProcessors = bN1
});
