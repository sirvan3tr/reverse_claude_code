function HY9() {
    let A = h0(),
        Q = vm(A);
    if (Q.length === 0) return SS.default.createElement(C, null, "No todos currently tracked");
    return SS.default.createElement(T, {
        flexDirection: "column"
    }, SS.default.createElement(C, null, SS.default.createElement(C, {
        bold: !0
    }, Q.length, " ", Q.length === 1 ? "todo" : "todos"), SS.default.createElement(C, null, ":")), SS.default.createElement(T, {
        marginTop: 1
    }, SS.default.createElement(Kr, {
        todos: Q
    })))
}
