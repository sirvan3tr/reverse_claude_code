function GJ2({
    isDisabled: A = !1,
    visibleOptionCount: Q = 5,
    options: B,
    defaultValue: G = [],
    onChange: Z,
    onCancel: Y,
    onFocus: J,
    focusValue: X,
    submitButtonText: I,
    onSubmit: W
}) {
    let [K, V] = l2A.useState(G), [H, D] = l2A.useState(!1), [F, E] = l2A.useState(() => {
        let N = new Map;
        return B.forEach((M) => {
            if (M.type === "input" && M.initialValue) N.set(M.value, M.initialValue)
        }), N
    }), z = l2A.useCallback((N) => {
        let M = typeof N === "function" ? N(K) : N;
        V(M), Z?.(M)
    }, [K, Z]), $ = weA({
        visibleOptionCount: Q,
        options: B,
        initialFocusValue: void 0,
        onFocus: J,
        focusValue: X
    }), L = l2A.useCallback((N, M) => {
        E((j) => {
            let P = new Map(j);
            return P.set(N, M), P
        });
        let R = B.find((j) => j.value === N);
        if (R && R.type === "input") R.onChange(M);
        z((j) => {
            if (M) {
                if (!j.includes(N)) return [...j, N];
                return j
            } else return j.filter((P) => P !== N)
        })
    }, [B, z]);
    return x1((N, M) => {
        let j = B.find((b) => b.value === $.focusedValue)?.type === "input";
        if (j) {
            if (!(M.upArrow || M.downArrow || M.escape || M.tab || M.return || M.ctrl && (N === "n" || N === "p" || M.return))) return
        }
        let P = B[B.length - 1]?.value;
        if (M.tab && !M.shift) {
            if (I && W && $.focusedValue === P && !H) D(!0);
            else if (!H) $.focusNextOption();
            return
        }
        if (M.tab && M.shift) {
            if (I && W && H) D(!1), $.focusOption(P);
            else $.focusPreviousOption();
            return
        }
        if (M.downArrow || M.ctrl && N === "n" || !M.ctrl && !M.shift && N === "j") {
            if (I && W && $.focusedValue === P && !H) D(!0);
            else if (!H) $.focusNextOption();
            return
        }
        if (M.upArrow || M.ctrl && N === "p" || !M.ctrl && !M.shift && N === "k") {
            if (I && W && H) D(!1), $.focusOption(P);
            else $.focusPreviousOption();
            return
        }
        if (M.pageDown) {
            $.focusNextPage();
            return
        }
        if (M.pageUp) {
            $.focusPreviousPage();
            return
        }
        if (M.return || N === " ") {
            if (M.ctrl && M.return && j && W) {
                W();
                return
            }
            if (H && W) {
                W();
                return
            }
            if ($.focusedValue !== void 0) {
                let b = K.includes($.focusedValue) ? K.filter((S) => S !== $.focusedValue) : [...K, $.focusedValue];
                z(b)
            }
            return
        }
        if (/^[0-9]+$/.test(N)) {
            let b = parseInt(N) - 1;
            if (b >= 0 && b < B.length) {
                let S = B[b].value,
                    u = K.includes(S) ? K.filter((g) => g !== S) : [...K, S];
                z(u)
            }
            return
        }
        if (M.escape) Y()
    }, {
        isActive: !A
    }), {
        ...$,
        selectedValues: K,
        inputValues: F,
        isSubmitFocused: H,
        updateInputValue: L,
        onCancel: Y
    }
}
