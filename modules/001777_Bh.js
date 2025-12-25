var Bh = U((Q9Q) => {
    Object.defineProperty(Q9Q, "__esModule", {
        value: !0
    });
    var a44 = mx(),
        o44 = Fj(),
        r44 = BdA(),
        F5A = {},
        A9Q = {};

    function s44(A, Q) {
        F5A[A] = F5A[A] || [], F5A[A].push(Q)
    }

    function t44() {
        Object.keys(F5A).forEach((A) => {
            F5A[A] = void 0
        })
    }

    function e44(A, Q) {
        if (!A9Q[A]) Q(), A9Q[A] = !0
    }

    function A64(A, Q) {
        let B = A && F5A[A];
        if (!B) return;
        for (let G of B) try {
            G(Q)
        } catch (Z) {
            a44.DEBUG_BUILD && o44.logger.error(`Error while triggering instrumentation handler.
Type: ${A}
Name: ${r44.getFunctionName(G)}
Error:`, Z)
        }
    }
    Q9Q.addHandler = s44;
    Q9Q.maybeInstrument = e44;
    Q9Q.resetInstrumentationHandlers = t44;
    Q9Q.triggerHandlers = A64
});
