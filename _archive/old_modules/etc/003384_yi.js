function yi({
    isFocused: A,
    isSelected: Q,
    children: B,
    description: G,
    shouldShowDownArrow: Z,
    shouldShowUpArrow: Y
}) {
    return Hv.default.createElement(T, {
        flexDirection: "column"
    }, Hv.default.createElement(T, {
        flexDirection: "row",
        gap: 1
    }, A ? Hv.default.createElement(C, {
        color: "suggestion"
    }, G1.pointer) : Z ? Hv.default.createElement(C, {
        dimColor: !0
    }, G1.arrowDown) : Y ? Hv.default.createElement(C, {
        dimColor: !0
    }, G1.arrowUp) : Hv.default.createElement(C, null, " "), B, Q && Hv.default.createElement(C, {
        color: "success"
    }, G1.tick)), G && Hv.default.createElement(T, {
        paddingLeft: 5
    }, Hv.default.createElement(C, {
        color: "inactive"
    }, G)))
}
