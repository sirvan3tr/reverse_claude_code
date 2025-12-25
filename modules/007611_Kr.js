function Kr({
    todos: A,
    isStandalone: Q = !1
}) {
    if (A.length === 0) return null;
    let B = DD.createElement(DD.Fragment, null, A.map((G, Z) => {
        let Y = G.status === "completed" ? G1.checkboxOn : G1.checkboxOff;
        return DD.createElement(T, {
            key: Z
        }, DD.createElement(C, {
            dimColor: G.status === "completed"
        }, Y, " "), DD.createElement(C, {
            bold: G.status === "in_progress",
            dimColor: G.status === "completed",
            strikethrough: G.status === "completed"
        }, G.content))
    }));
    if (Q) return DD.createElement(T, {
        flexDirection: "column",
        marginTop: 1,
        marginLeft: 2
    }, DD.createElement(C, {
        bold: !0,
        dimColor: !0
    }, "Todos"), B);
    return DD.createElement(T, {
        flexDirection: "column"
    }, B)
}
