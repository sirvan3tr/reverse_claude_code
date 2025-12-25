var QD2 = U((eH2) => {
    Object.defineProperty(eH2, "__esModule", {
        value: !0
    });
    eH2.createRetryingTransport = void 0;
    var NF5 = 5,
        LF5 = 1000,
        OF5 = 5000,
        MF5 = 1.5,
        sH2 = 0.2;

    function RF5() {
        return Math.random() * (2 * sH2) - sH2
    }
    class tH2 {
        _transport;
        constructor(A) {
            this._transport = A
        }
        retry(A, Q, B) {
            return new Promise((G, Z) => {
                setTimeout(() => {
                    this._transport.send(A, Q).then(G, Z)
                }, B)
            })
        }
        async send(A, Q) {
            let B = Date.now() + Q,
                G = await this._transport.send(A, Q),
                Z = NF5,
                Y = LF5;
            while (G.status === "retryable" && Z > 0) {
                Z--;
                let J = Math.max(Math.min(Y, OF5) + RF5(), 0);
                Y = Y * MF5;
                let X = G.retryInMillis ?? J,
                    I = B - Date.now();
                if (X > I) return G;
                G = await this.retry(A, I, X)
            }
            return G
        }
        shutdown() {
            return this._transport.shutdown()
        }
    }

    function _F5(A) {
        return new tH2(A.transport)
    }
    eH2.createRetryingTransport = _F5
});
