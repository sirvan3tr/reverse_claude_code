function Qw0({
    item: A,
    isSelected: Q
}) {
    return n8.default.createElement(T, {
        flexDirection: "row",
        gap: 1
    }, n8.default.createElement(C, {
        color: Q ? "suggestion" : void 0
    }, Q ? G1.pointer + " " : "  ", n8.default.createElement(vs2, {
        task: A.task
    })))
}
