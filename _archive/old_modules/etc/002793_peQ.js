var peQ = U((meQ) => {
    Object.defineProperty(meQ, "__esModule", {
        value: !0
    });
    meQ.DiagComponentLogger = void 0;
    var AS8 = O1A();
    class ueQ {
        constructor(A) {
            this._namespace = A.namespace || "DiagComponentLogger"
        }
        debug(...A) {
            return nqA("debug", this._namespace, A)
        }
        error(...A) {
            return nqA("error", this._namespace, A)
        }
        info(...A) {
            return nqA("info", this._namespace, A)
        }
        warn(...A) {
            return nqA("warn", this._namespace, A)
        }
        verbose(...A) {
            return nqA("verbose", this._namespace, A)
        }
    }
    meQ.DiagComponentLogger = ueQ;

    function nqA(A, Q, B) {
        let G = (0, AS8.getGlobal)("diag");
        if (!G) return;
        return B.unshift(Q), G[A](...B)
    }
});
