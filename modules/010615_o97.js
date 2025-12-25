function o97({
    options: A,
    searchQuery: Q,
    isSearchMode: B,
    isFocused: G,
    onSelect: Z,
    onCancel: Y,
    lastFocusedRuleKey: J,
    onUpFromFirstItem: X
}) {
    let I = _89();
    return hQ.createElement(T, {
        flexDirection: "column"
    }, hQ.createElement(T, {
        marginBottom: 1,
        flexDirection: "column"
    }, hQ.createElement(nDA, {
        query: Q,
        isFocused: B,
        isTerminalFocused: G,
        width: I
    })), hQ.createElement(x0, {
        options: A,
        onChange: Z,
        onCancel: Y,
        visibleOptionCount: Math.min(10, A.length),
        isDisabled: B,
        defaultFocusValue: J,
        onUpFromFirstItem: X
    }))
}

