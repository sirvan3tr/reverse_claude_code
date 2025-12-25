var VN1 = U((P9Q, EdA) => {
    Object.defineProperty(P9Q, "__esModule", {
        value: !0
    });
    var p84 = KN1();

    function c84() {
        return !p84.isBrowserBundle() && Object.prototype.toString.call(typeof process < "u" ? process : 0) === "[object process]"
    }

    function FdA(A, Q) {
        return A.require(Q)
    }

    function l84(A) {
        let Q;
        try {
            Q = FdA(EdA, A)
        } catch (B) {}
        try {
            let {
                cwd: B
            } = FdA(EdA, "process");
            Q = FdA(EdA, `${B()}/node_modules/${A}`)
        } catch (B) {}
        return Q
    }
    P9Q.dynamicRequire = FdA;
    P9Q.isNodeEnv = c84;
    P9Q.loadModule = l84
});
