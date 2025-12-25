var Z3Q = U((G3Q) => {
    Object.defineProperty(G3Q, "__esModule", {
        value: !0
    });
    var qL1 = CQ(),
        AD4 = idA();

    function NL1(A, Q) {
        let B;
        return qL1.forEachEnvelopeItem(A, (G, Z) => {
            if (Q.includes(Z)) B = Array.isArray(G) ? G[1] : void 0;
            return !!B
        }), B
    }

    function QD4(A, Q) {
        return (B) => {
            let G = A(B);
            return {
                ...G,
                send: async (Z) => {
                    let Y = NL1(Z, ["event", "transaction", "profile", "replay_event"]);
                    if (Y) Y.release = Q;
                    return G.send(Z)
                }
            }
        }
    }

    function BD4(A, Q) {
        return qL1.createEnvelope(Q ? {
            ...A[0],
            dsn: Q
        } : A[0], A[1])
    }

    function GD4(A, Q) {
        return (B) => {
            let G = A(B),
                Z = new Map;

            function Y(I, W) {
                let K = W ? `${I}:${W}` : I,
                    V = Z.get(K);
                if (!V) {
                    let H = qL1.dsnFromString(I);
                    if (!H) return;
                    let D = AD4.getEnvelopeEndpointWithUrlEncodedAuth(H, B.tunnel);
                    V = W ? QD4(A, W)({
                        ...B,
                        url: D
                    }) : A({
                        ...B,
                        url: D
                    }), Z.set(K, V)
                }
                return [I, V]
            }
            async function J(I) {
                function W(H) {
                    let D = H && H.length ? H : ["event"];
                    return NL1(I, D)
                }
                let K = Q({
                    envelope: I,
                    getEvent: W
                }).map((H) => {
                    if (typeof H === "string") return Y(H, void 0);
                    else return Y(H.dsn, H.release)
                }).filter((H) => !!H);
                if (K.length === 0) K.push(["", G]);
                return (await Promise.all(K.map(([H, D]) => D.send(BD4(I, H)))))[0]
            }
            async function X(I) {
                let W = [await G.flush(I)];
                for (let [, K] of Z) W.push(await K.flush(I));
                return W.every((K) => K)
            }
            return {
                send: J,
                flush: X
            }
        }
    }
    G3Q.eventFromEnvelope = NL1;
    G3Q.makeMultiplexedTransport = GD4
});
