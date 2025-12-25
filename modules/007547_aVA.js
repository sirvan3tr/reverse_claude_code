function aVA({
    title: A,
    subtitle: Q,
    color: B = "permission"
}) {
    return Bd.createElement(T, {
        flexDirection: "column"
    }, Bd.createElement(T, {
        flexDirection: "row",
        gap: 1
    }, Bd.createElement(C, {
        bold: !0,
        color: B
    }, A), Q !== void 0 && Bd.createElement(C, {
        wrap: "truncate-start"
    }, Q)))
}
