function U69(A) {
    let {
        success: Q,
        taskId: B,
        updatedFields: G
    } = A;
    if (!Q) return EJ.createElement(T, null, EJ.createElement(C, {
        color: "error"
    }, G1.cross, " "), EJ.createElement(C, null, "Task "), EJ.createElement(C, {
        bold: !0
    }, "#", B), EJ.createElement(C, null, " not found"));
    let Z = G.length > 0 ? G.join(", ") : "no fields";
    return EJ.createElement(T, null, EJ.createElement(C, {
        color: "success"
    }, G1.tick, " "), EJ.createElement(C, null, "Task "), EJ.createElement(C, {
        bold: !0
    }, "#", B), EJ.createElement(C, null, " updated: "), EJ.createElement(C, {
        dimColor: !0
    }, Z))
}
