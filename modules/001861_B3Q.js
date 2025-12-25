var B3Q = U((Q3Q) => {
    Object.defineProperty(Q3Q, "__esModule", {
        value: !0
    });
    var UL1 = CQ(),
        aH4 = XK(),
        A3Q = 100,
        wL1 = 5000,
        oH4 = 3600000;

    function $L1(A, Q) {
        aH4.DEBUG_BUILD && UL1.logger.info(`[Offline]: ${A}`, Q)
    }

    function rH4(A) {
        return (Q) => {
            let B = A(Q),
                G = Q.createStore ? Q.createStore(Q) : void 0,
                Z = wL1,
                Y;

            function J(K, V, H) {
                if (UL1.envelopeContainsItemType(K, ["replay_event", "replay_recording", "client_report"])) return !1;
                if (Q.shouldStore) return Q.shouldStore(K, V, H);
                return !0
            }

            function X(K) {
                if (!G) return;
                if (Y) clearTimeout(Y);
                if (Y = setTimeout(async () => {
                        Y = void 0;
                        let V = await G.pop();
                        if (V) $L1("Attempting to send previously queued event"), W(V).catch((H) => {
                            $L1("Failed to retry sending", H)
                        })
                    }, K), typeof Y !== "number" && Y.unref) Y.unref()
            }

            function I() {
                if (Y) return;
                X(Z), Z = Math.min(Z * 2, oH4)
            }
            async function W(K) {
                try {
                    let V = await B.send(K),
                        H = A3Q;
                    if (V) {
                        if (V.headers && V.headers["retry-after"]) H = UL1.parseRetryAfterHeader(V.headers["retry-after"]);
                        else if ((V.statusCode || 0) >= 400) return V
                    }
                    return X(H), Z = wL1, V
                } catch (V) {
                    if (G && await J(K, V, Z)) return await G.insert(K), I(), $L1("Error sending. Event queued", V), {};
                    else throw V
                }
            }
            if (Q.flushAtStartup) I();
            return {
                send: W,
                flush: (K) => B.flush(K)
            }
        }
    }
    Q3Q.MIN_DELAY = A3Q;
    Q3Q.START_DELAY = wL1;
    Q3Q.makeOfflineTransport = rH4
});
