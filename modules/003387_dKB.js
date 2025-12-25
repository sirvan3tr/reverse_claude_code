var dKB = ({
    isDisabled: A = !1,
    disableSelection: Q = !1,
    state: B,
    options: G,
    isMultiSelect: Z = !1,
    onUpFromFirstItem: Y,
    onInputModeToggle: J
}) => {
    x1((X, I) => {
        let W = G.find((V) => V.value === B.focusedValue),
            K = W?.type === "input";
        if (I.tab && J && B.focusedValue !== void 0) {
            J(B.focusedValue);
            return
        }
        if (K) {
            if (!(I.upArrow || I.downArrow || I.escape || I.ctrl && (X === "n" || X === "p"))) return
        }
        if (I.downArrow || I.ctrl && X === "n" || !I.ctrl && !I.shift && X === "j") B.focusNextOption();
        if (I.upArrow || I.ctrl && X === "p" || !I.ctrl && !I.shift && X === "k") {
            if (Y && B.visibleFromIndex === 0) {
                let V = G[0];
                if (V && B.focusedValue === V.value) {
                    Y();
                    return
                }
            }
            B.focusPreviousOption()
        }
        if (I.pageDown) B.focusNextPage();
        if (I.pageUp) B.focusPreviousPage();
        if (Q !== !0) {
            if ((Z ? I.return || X === " " : I.return) && B.focusedValue !== void 0) {
                if (W?.disabled !== !0) B.selectFocusedOption?.(), B.onChange?.(B.focusedValue)
            }
            if (Q !== "numeric" && /^[0-9]+$/.test(X)) {
                let H = parseInt(X) - 1;
                if (H >= 0 && H < B.options.length) {
                    let D = B.options[H];
                    if (D.disabled === !0) return;
                    if (D.type === "input") {
                        B.focusOption(D.value);
                        return
                    }
                    B.onChange?.(D.value);
                    return
                }
            }
        }
        if (I.escape) B.onCancel?.()
    }, {
        isActive: !A
    })
};
