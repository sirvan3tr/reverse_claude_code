function _l2({
    tasksSelected: A,
    showHint: Q
}) {
    let {
        columns: B
    } = KB(), G = f$0.useMemo(() => b1().hasSeenTasksHint, []), [{
        tasks: Z
    }] = LQ(), Y = Q && (A || !G) ? RZ.createElement(RZ.Fragment, null, RZ.createElement(C, {
        dimColor: !0
    }, " · "), RZ.createElement(C, {
        dimColor: !0
    }, A ? RZ.createElement(M0, {
        shortcut: "Enter",
        action: "view tasks"
    }) : RZ.createElement(M0, {
        shortcut: "↓",
        action: "view"
    }))) : null, J = f$0.useMemo(() => Object.values(Z ?? {}).filter((X) => X.status === "running" || X.status === "pending"), [Z]);
    if (J.length === 0) return null;
    if (J.length > 1 || B < 150) return RZ.createElement(RZ.Fragment, null, RZ.createElement(C, {
        color: "background",
        inverse: A
    }, J.length, " background", " ", J.length === 1 ? "task" : "tasks"), Y);
    if (J.length === 1) {
        let X = J[0],
            I = Rs5(X);
        return RZ.createElement(RZ.Fragment, null, RZ.createElement(C, {
            color: "background",
            inverse: A
        }, r5(I, 40, !0), " ", RZ.createElement(C, {
            dimColor: !0
        }, "(", X.status, ")")), Y)
    }
    return null
}

