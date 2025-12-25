function sV9({
    isFocused: A,
    isSelected: Q,
    children: B
}) {
    return PfA.default.createElement(T, {
        gap: 1,
        paddingLeft: A ? 0 : 2
    }, A && PfA.default.createElement(C, {
        color: "suggestion"
    }, G1.pointer), PfA.default.createElement(C, {
        color: Q ? "success" : A ? "suggestion" : void 0
    }, B), Q && PfA.default.createElement(C, {
        color: "success"
    }, G1.tick))
}
