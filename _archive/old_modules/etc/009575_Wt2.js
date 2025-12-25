function Wt2(A, Q, B, G, Z, Y, J, X, I) {
    let [W, K] = uL.useState(""), [V, H] = uL.useState(!1), [D, F] = uL.useState(""), [E, z] = uL.useState(0), [$, L] = uL.useState("prompt"), [N, M] = uL.useState(void 0), R = uL.useRef(void 0), j = uL.useRef(new Set), P = uL.useRef(null);

    function b() {
        if (R.current) R.current.return(void 0), R.current = void 0
    }

    function S() {
        I(!1), K(""), H(!1), F(""), z(0), L("prompt"), M(void 0), b(), j.current.clear()
    }
    async function u(g, s) {
        if (!X) return;
        if (W.length === 0) {
            b(), j.current.clear(), M(void 0), H(!1), B(D), G(E), Y($);
            return
        }
        if (!g) b(), R.current = IA1(), j.current.clear();
        if (!R.current) return;
        while (!0) {
            if (s?.aborted) return;
            let c = await R.current.next();
            if (c.done) {
                H(!0);
                return
            }
            let v = c.value.display,
                d = v.lastIndexOf(W);
            if (d !== -1 && !j.current.has(v)) {
                j.current.add(v), M(c.value), H(!1);
                let e = xg(v);
                Y(e), B(v);
                let TA = K0A(v).lastIndexOf(W);
                G(TA !== -1 ? TA : d);
                return
            }
        }
    }
    return x1((g, s) => {
        if (X) {
            if (s.ctrl && g === "r") u(!0);
            else if (s.escape || s.tab) {
                if (N) {
                    let c = typeof N === "string" ? N : N.display,
                        v = xg(c),
                        d = K0A(c);
                    B(d), Y(v)
                }
                S()
            } else if (s.ctrl && g === "c" || s.backspace && W === "") B(D), G(E), S();
            else if (s.return) {
                if (W.length === 0) A({
                    display: D,
                    pastedContents: {}
                });
                else if (N) {
                    let c = typeof N === "string" ? N : N.display,
                        v = xg(c),
                        d = K0A(c);
                    Y(v), A({
                        display: d,
                        pastedContents: {}
                    })
                }
                S()
            }
        } else if (s.ctrl && g === "r") v9("history-search"), I(!0), F(Q), z(Z), L(J), R.current = IA1(), j.current.clear()
    }, {
        isActive: !0
    }), uL.useEffect(() => {
        P.current?.abort();
        let g = new AbortController;
        return P.current = g, u(!1, g.signal), () => {
            g.abort()
        }
    }, [W]), {
        historyQuery: W,
        setHistoryQuery: K,
        historyMatch: N,
        historyFailedMatch: V
    }
}
