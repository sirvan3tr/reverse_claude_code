var ZH9 = ({
    isDisabled: A = !1,
    state: Q
}) => {
    x1((B, G) => {
        if (G.downArrow || G.ctrl && B === "n" || !G.ctrl && !G.shift && B === "j") Q.focusNextOption();
        if (G.upArrow || G.ctrl && B === "p" || !G.ctrl && !G.shift && B === "k") Q.focusPreviousOption();
        if (B === " ") Q.toggleFocusedOption();
        if (G.return) Q.submit()
    }, {
        isActive: !A
    })
};
