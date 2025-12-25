function vA7({
    content: A,
    addMargin: Q,
    dot: B,
    color: G,
    dimColor: Z
}) {
    let {
        columns: Y
    } = KB();
    return Y5.createElement(T, {
        flexDirection: "row",
        marginTop: Q ? 1 : 0,
        width: "100%"
    }, B && Y5.createElement(T, {
        minWidth: 2
    }, Y5.createElement(C, {
        color: G,
        dimColor: Z
    }, yX)), Y5.createElement(T, {
        flexDirection: "column",
        width: Y - 10
    }, Y5.createElement(C, {
        color: G,
        dimColor: Z,
        wrap: "wrap"
    }, A.trim())))
}
