var KB4 = (A, Q) => {
        let {
            length: B
        } = A = A ? A.filter(Boolean) : [];
        if (Q || B) {
            let G = new AbortController,
                Z, Y = function(W) {
                    if (!Z) {
                        Z = !0, X();
                        let K = W instanceof Error ? W : this.reason;
                        G.abort(K instanceof Y2 ? K : new lq(K instanceof Error ? K.message : K))
                    }
                },
                J = Q && setTimeout(() => {
                    J = null, Y(new Y2(`timeout ${Q} of ms exceeded`, Y2.ETIMEDOUT))
                }, Q),
                X = () => {
                    if (A) J && clearTimeout(J), J = null, A.forEach((W) => {
                        W.unsubscribe ? W.unsubscribe(Y) : W.removeEventListener("abort", Y)
                    }), A = null
                };
            A.forEach((W) => W.addEventListener("abort", Y));
            let {
                signal: I
            } = G;
            return I.unsubscribe = () => o1.asap(X), I
        }
    },
    aQQ;
