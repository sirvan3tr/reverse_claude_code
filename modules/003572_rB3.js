var rB3 = "data",
    gi1 = "end",
    UFB = "close",
    zA1 = () => {},
    CA1, ui1, sB3, tB3, eB3, wFB, sY, JT, A23 = "watch",
    Q23, V0A = "listeners",
    DA1 = "errHandlers",
    pYA = "rawEmitters",
    B23, G23, Z23 = (A) => G23.has(dJ.extname(A).slice(1).toLowerCase()),
    hi1 = (A, Q) => {
        if (A instanceof Set) A.forEach(Q);
        else Q(A)
    },
    $LA = (A, Q, B) => {
        let G = A[Q];
        if (!(G instanceof Set)) A[Q] = G = new Set([G]);
        G.add(B)
    },
    Y23 = (A) => (Q) => {
        let B = A[Q];
        if (B instanceof Set) B.clear();
        else delete A[Q]
    },
    ULA = (A, Q, B) => {
        let G = A[Q];
        if (G instanceof Set) G.delete(B);
        else if (G === B) delete A[Q]
    },
    qFB = (A) => A instanceof Set ? A.size === 0 : !A,
    FA1, EA1 = (A, Q, B, G, Z) => {
        let Y = FA1.get(A);
        if (!Y) return;
        hi1(Y[Q], (J) => {
            J(B, G, Z)
        })
    },
    J23 = (A, Q, B, G) => {
        let {
            listener: Z,
            errHandler: Y,
            rawEmitter: J
        } = G, X = FA1.get(Q), I;
        if (!B.persistent) {
            if (I = CFB(A, B, Z, Y, J), !I) return;
            return I.close.bind(I)
        }
        if (X) $LA(X, V0A, Z), $LA(X, DA1, Y), $LA(X, pYA, J);
        else {
            if (I = CFB(A, B, EA1.bind(null, Q, V0A), Y, EA1.bind(null, Q, pYA)), !I) return;
            I.on(JT.ERROR, async (W) => {
                let K = EA1.bind(null, Q, DA1);
                if (X) X.watcherUnusable = !0;
                if (ui1 && W.code === "EPERM") try {
                    await (await nB3(A, "r")).close(), K(W)
                } catch (V) {} else K(W)
            }), X = {
                listeners: Z,
                errHandlers: Y,
                rawEmitters: J,
                watcher: I
            }, FA1.set(Q, X)
        }
        return () => {
            if (ULA(X, V0A, Z), ULA(X, DA1, Y), ULA(X, pYA, J), qFB(X.listeners)) X.watcher.close(), FA1.delete(Q), B23.forEach(Y23(X)), X.watcher = void 0, Object.freeze(X)
        }
    },
    fi1, X23 = (A, Q, B, G) => {
        let {
            listener: Z,
            rawEmitter: Y
        } = G, J = fi1.get(Q), X = J && J.options;
        if (X && (X.persistent < B.persistent || X.interval > B.interval)) zFB(Q), J = void 0;
        if (J) $LA(J, V0A, Z), $LA(J, pYA, Y);
        else J = {
            listeners: Z,
            rawEmitters: Y,
            options: B,
            watcher: lB3(Q, B, (I, W) => {
                hi1(J.rawEmitters, (V) => {
                    V(JT.CHANGE, Q, {
                        curr: I,
                        prev: W
                    })
                });
                let K = I.mtimeMs;
                if (I.size !== W.size || K > W.mtimeMs || K === 0) hi1(J.listeners, (V) => V(A, I))
            })
        }, fi1.set(Q, J);
        return () => {
            if (ULA(J, V0A, Z), ULA(J, pYA, Y), qFB(J.listeners)) fi1.delete(Q), zFB(Q), J.options = J.watcher = void 0, Object.freeze(J)
        }
    };
