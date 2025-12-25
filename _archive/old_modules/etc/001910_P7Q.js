var P7Q = U((T7Q) => {
    Object.defineProperty(T7Q, "__esModule", {
        value: !0
    });
    var g$4 = x5A(),
        u$4 = y5A(),
        m$4 = ve(),
        d$4 = v5A(),
        _7Q = O7Q(),
        j7Q = () => {
            return _7Q.getInteractionCount()
        },
        M7Q = 10,
        Wh = [],
        uL1 = {},
        R7Q = (A) => {
            let Q = Wh[Wh.length - 1],
                B = uL1[A.interactionId];
            if (B || Wh.length < M7Q || A.duration > Q.latency) {
                if (B) B.entries.push(A), B.latency = Math.max(B.latency, A.duration);
                else {
                    let G = {
                        id: A.interactionId,
                        latency: A.duration,
                        entries: [A]
                    };
                    uL1[G.id] = G, Wh.push(G)
                }
                Wh.sort((G, Z) => Z.latency - G.latency), Wh.splice(M7Q).forEach((G) => {
                    delete uL1[G.id]
                })
            }
        },
        p$4 = () => {
            let A = Math.min(Wh.length - 1, Math.floor(j7Q() / 50));
            return Wh[A]
        },
        c$4 = (A, Q) => {
            Q = Q || {}, _7Q.initInteractionCountPolyfill();
            let B = u$4.initMetric("INP"),
                G, Z = (J) => {
                    J.forEach((I) => {
                        if (I.interactionId) R7Q(I);
                        if (I.entryType === "first-input") {
                            if (!Wh.some((K) => {
                                    return K.entries.some((V) => {
                                        return I.duration === V.duration && I.startTime === V.startTime
                                    })
                                })) R7Q(I)
                        }
                    });
                    let X = p$4();
                    if (X && X.latency !== B.value) B.value = X.latency, B.entries = X.entries, G()
                },
                Y = m$4.observe("event", Z, {
                    durationThreshold: Q.durationThreshold || 40
                });
            if (G = g$4.bindReporter(A, B, Q.reportAllChanges), Y) Y.observe({
                type: "first-input",
                buffered: !0
            }), d$4.onHidden(() => {
                if (Z(Y.takeRecords()), B.value < 0 && j7Q() > 0) B.value = 0, B.entries = [];
                G(!0)
            })
        };
    T7Q.onINP = c$4
});
