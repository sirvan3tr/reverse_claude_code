function eW1({
    session: A
}) {
    if (A.status === "completed") return YkA.default.createElement(C, {
        bold: !0,
        color: "success",
        dimColor: !0
    }, "done");
    if (A.status === "failed") return YkA.default.createElement(C, {
        bold: !0,
        color: "error",
        dimColor: !0
    }, "error");
    if (!A.todoList.length) return YkA.default.createElement(C, {
        dimColor: !0
    }, A.status, "…");
    let Q = A.todoList.filter((G) => G.status === "completed").length,
        B = A.todoList.length;
    return YkA.default.createElement(C, {
        dimColor: !0
    }, Q, "/", B)
}
