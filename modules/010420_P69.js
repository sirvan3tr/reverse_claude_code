function P69(A) {
    let {
        tasks: Q
    } = A;
    if (Q.length === 0) return ZY.createElement(C, {
        dimColor: !0
    }, "No tasks found");
    let B = Q.filter((Z) => Z.status === "open").length,
        G = Q.filter((Z) => Z.status === "resolved").length;
    return ZY.createElement(T, {
        flexDirection: "column"
    }, ZY.createElement(T, {
        marginBottom: 1
    }, ZY.createElement(C, {
        dimColor: !0
    }, Q.length, " task", Q.length !== 1 ? "s" : "", " (", G, " ", "done, ", B, " open)")), Q.map((Z) => ZY.createElement(T27, {
        key: Z.id,
        task: Z
    })))
}

