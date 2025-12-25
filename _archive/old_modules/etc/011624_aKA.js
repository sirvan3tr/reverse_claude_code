function aKA({
    option: A,
    isFocused: Q,
    isSelected: B,
    shouldShowDownArrow: G,
    shouldShowUpArrow: Z,
    maxIndexWidth: Y,
    index: J,
    inputValue: X,
    onInputChange: I,
    onSubmit: W,
    onExit: K,
    layout: V,
    children: H,
    showLabel: D = !1
}) {
    let [F, E] = tV.useState(X.length), z = V === "expanded" ? Y + 3 : Y + 4;
    return tV.default.createElement(T, {
        flexDirection: "column",
        flexShrink: 0
    }, tV.default.createElement(yi, {
        isFocused: Q,
        isSelected: B,
        shouldShowDownArrow: G,
        shouldShowUpArrow: Z
    }, tV.default.createElement(T, {
        flexDirection: "row",
        flexShrink: V === "compact" ? 0 : void 0
    }, tV.default.createElement(C, {
        dimColor: !0
    }, `${J}.`.padEnd(Y + 2)), H, D ? tV.default.createElement(tV.default.Fragment, null, tV.default.createElement(C, {
        color: Q ? "suggestion" : void 0
    }, A.label), Q ? tV.default.createElement(T, {
        marginLeft: 1
    }, tV.default.createElement(C6, {
        value: X,
        onChange: ($) => {
            I($), A.onChange($)
        },
        onSubmit: W,
        onExit: K,
        placeholder: A.placeholder,
        focus: !0,
        showCursor: !0,
        cursorOffset: F,
        onChangeCursorOffset: E,
        columns: 80
    })) : tV.default.createElement(T, {
        marginLeft: 1
    }, tV.default.createElement(C, {
        color: X ? void 0 : "inactive"
    }, X || A.placeholder))) : Q ? tV.default.createElement(C6, {
        value: X,
        onChange: ($) => {
            I($), A.onChange($)
        },
        onSubmit: W,
        onExit: K,
        placeholder: A.placeholder || (typeof A.label === "string" ? A.label : void 0),
        focus: !0,
        showCursor: !0,
        cursorOffset: F,
        onChangeCursorOffset: E,
        columns: 80
    }) : tV.default.createElement(C, {
        color: X ? void 0 : "inactive"
    }, X || A.placeholder || A.label))), A.description && tV.default.createElement(T, {
        paddingLeft: z
    }, tV.default.createElement(C, {
        dimColor: A.dimDescription !== !1,
        color: B ? "success" : Q ? "suggestion" : void 0
    }, A.description)), V === "expanded" && tV.default.createElement(C, null, " "))
}
