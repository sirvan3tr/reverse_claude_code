function weA({
    visibleOptionCount: A = 5,
    options: Q,
    initialFocusValue: B,
    onFocus: G,
    focusValue: Z
}) {
    let [Y, J] = IF.useReducer(de8, {
        visibleOptionCount: A,
        options: Q,
        initialFocusValue: Z || B
    }, gKB), [X, I] = IF.useState(Q);
    if (Q !== X && !me8(Q, X)) J({
        type: "reset",
        state: gKB({
            visibleOptionCount: A,
            options: Q,
            initialFocusValue: Z ?? Y.focusedValue ?? B,
            currentViewport: {
                visibleFromIndex: Y.visibleFromIndex,
                visibleToIndex: Y.visibleToIndex
            }
        })
    }), I(Q);
    let W = IF.useCallback(() => {
            J({
                type: "focus-next-option"
            })
        }, []),
        K = IF.useCallback(() => {
            J({
                type: "focus-previous-option"
            })
        }, []),
        V = IF.useCallback(() => {
            J({
                type: "focus-next-page"
            })
        }, []),
        H = IF.useCallback(() => {
            J({
                type: "focus-previous-page"
            })
        }, []),
        D = IF.useCallback(($) => {
            if ($ !== void 0) J({
                type: "set-focus",
                value: $
            })
        }, []),
        F = IF.useMemo(() => {
            return Q.map(($, L) => ({
                ...$,
                index: L
            })).slice(Y.visibleFromIndex, Y.visibleToIndex)
        }, [Q, Y.visibleFromIndex, Y.visibleToIndex]),
        E = IF.useMemo(() => {
            if (Y.focusedValue === void 0) return;
            if (Q.some((L) => L.value === Y.focusedValue)) return Y.focusedValue;
            return Q[0]?.value
        }, [Y.focusedValue, Q]),
        z = IF.useMemo(() => {
            return Q.find((L) => L.value === E)?.type === "input"
        }, [E, Q]);
    return IF.useEffect(() => {
        if (E !== void 0) G?.(E)
    }, [E, G]), IF.useEffect(() => {
        if (Z !== void 0) J({
            type: "set-focus",
            value: Z
        })
    }, [Z]), {
        focusedValue: E,
        visibleFromIndex: Y.visibleFromIndex,
        visibleToIndex: Y.visibleToIndex,
        visibleOptions: F,
        isInInput: z ?? !1,
        focusNextOption: W,
        focusPreviousOption: K,
        focusNextPage: V,
        focusPreviousPage: H,
        focusOption: D,
        options: Q
    }
}
