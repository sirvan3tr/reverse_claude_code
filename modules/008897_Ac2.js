function Ac2(A, Q, B, G) {
    let [Z, Y] = wD.useState(0), [J, X] = wD.useState(void 0), I = wD.useRef(!1), {
        addNotification: W,
        removeNotification: K
    } = l8(), V = wD.useRef([]), H = wD.useRef(0), D = wD.useCallback((M, R, j, P = !1) => {
        A(M, R, j), G?.(P ? 0 : M.length)
    }, [A, G]), F = wD.useCallback((M, R = !1) => {
        if (!M || !M.display) return;
        let j = xg(M.display),
            P = j === "bash" || j === "background" ? M.display.slice(1) : M.display;
        D(P, j, M.pastedContents ?? {}, R)
    }, [D]), E = wD.useCallback(() => {
        W({
            key: "search-history-hint",
            jsx: wD.default.createElement(C, {
                dimColor: !0
            }, wD.default.createElement(M0, {
                shortcut: "ctrl+r",
                action: "search history"
            })),
            priority: "immediate",
            timeoutMs: PW1
        })
    }, [W]), z = wD.useCallback(() => {
        let M = H.current;
        H.current++, (async () => {
            let R = M + 1;
            if (V.current.length < R) {
                let P = await Lo5(R);
                if (P.length > V.current.length) V.current = P
            }
            if (M >= V.current.length) {
                H.current--;
                return
            }
            if (M === 0) {
                let P = Q.trim() !== "";
                X(P ? {
                    display: Q,
                    pastedContents: B
                } : void 0)
            }
            let j = M + 1;
            if (Y(j), F(V.current[M], !0), j >= 2 && !I.current) I.current = !0, E()
        })()
    }, [Q, B, F, E]), $ = wD.useCallback(() => {
        let M = H.current;
        if (M > 1) H.current--, Y(M - 1), F(V.current[M - 2]);
        else if (M === 1)
            if (H.current = 0, Y(0), J) F(J);
            else D("", "prompt", {});
        return M <= 0
    }, [J, F, D]), L = wD.useCallback(() => {
        X(void 0), Y(0), H.current = 0, K("search-history-hint"), V.current = []
    }, [K]), N = wD.useCallback(() => {
        K("search-history-hint")
    }, [K]);
    return {
        historyIndex: Z,
        setHistoryIndex: Y,
        onHistoryUp: z,
        onHistoryDown: $,
        resetHistory: L,
        dismissSearchHint: N
    }
}
