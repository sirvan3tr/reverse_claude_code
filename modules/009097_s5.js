function _s5({
    value: A,
    onChange: Q,
    historyFailedMatch: B
}) {
    return E4A.createElement(T, {
        gap: 1
    }, E4A.createElement(C, {
        dimColor: !0
    }, B ? "no matching prompt:" : "search prompts:"), E4A.createElement(C6, {
        value: A,
        onChange: Q,
        cursorOffset: A.length,
        onChangeCursorOffset: () => {},
        columns: A.length + 1,
        focus: !0,
        showCursor: !0,
        multiline: !1,
        dimColor: !0
    }))
}
