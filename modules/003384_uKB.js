function uKB({
    visibleOptionCount: A = 5,
    options: Q,
    defaultValue: B,
    onChange: G,
    onCancel: Z,
    onFocus: Y,
    focusValue: J
}) {
    let [X, I] = qeA.useState(B), W = weA({
        visibleOptionCount: A,
        options: Q,
        initialFocusValue: void 0,
        onFocus: Y,
        focusValue: J
    }), K = qeA.useCallback(() => {
        I(W.focusedValue)
    }, [W.focusedValue]);
    return {
        ...W,
        value: X,
        selectFocusedOption: K,
        onChange: G,
        onCancel: Z
    }
}
