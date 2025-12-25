var n9Q = U((i9Q) => {
    Object.defineProperty(i9Q, "__esModule", {
        value: !0
    });
    var S34 = hq1(),
        zN1 = EN1();

    function x34(A) {
        let Q = [];

        function B() {
            return A === void 0 || Q.length < A
        }

        function G(J) {
            return Q.splice(Q.indexOf(J), 1)[0]
        }

        function Z(J) {
            if (!B()) return zN1.rejectedSyncPromise(new S34.SentryError("Not adding Promise because buffer limit was reached."));
            let X = J();
            if (Q.indexOf(X) === -1) Q.push(X);
            return X.then(() => G(X)).then(null, () => G(X).then(null, () => {})), X
        }

        function Y(J) {
            return new zN1.SyncPromise((X, I) => {
                let W = Q.length;
                if (!W) return X(!0);
                let K = setTimeout(() => {
                    if (J && J > 0) X(!1)
                }, J);
                Q.forEach((V) => {
                    zN1.resolvedSyncPromise(V).then(() => {
                        if (!--W) clearTimeout(K), X(!0)
                    }, I)
                })
            })
        }
        return {
            $: Q,
            add: Z,
            drain: Y
        }
    }
    i9Q.makePromiseBuffer = x34
});
