function q4A({
    param: {
        text: A
    },
    addMargin: Q
}) {
    let B = Q9(A, "background-task-input");
    if (!B) return null;
    return vd.createElement(T, {
        flexDirection: "column",
        marginTop: Q ? 1 : 0,
        width: "100%"
    }, vd.createElement(T, null, vd.createElement(C, {
        color: "background"
    }, "&"), vd.createElement(C, {
        dimColor: !0
    }, " ", B)))
}
