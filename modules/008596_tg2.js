function tg2(A, Q, {
    theme: B
}) {
    let {
        plan: G
    } = A, Z = !G || G.trim() === "", Y = "filePath" in A ? A.filePath : void 0, J = Y ? r3(Y) : "", X = "awaitingLeaderApproval" in A ? A.awaitingLeaderApproval : !1;
    if (Z) return W6.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, W6.createElement(T, {
        flexDirection: "row"
    }, W6.createElement(C, {
        color: pM("plan")
    }, yX), W6.createElement(C, null, " Exited plan mode")));
    if (X) return W6.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, W6.createElement(T, {
        flexDirection: "row"
    }, W6.createElement(C, {
        color: pM("plan")
    }, yX), W6.createElement(C, null, " Plan submitted for team lead approval")), W6.createElement(k0, null, W6.createElement(T, {
        flexDirection: "column"
    }, Y && W6.createElement(C, {
        dimColor: !0
    }, "Plan file: ", J), W6.createElement(C, {
        dimColor: !0
    }, "Waiting for team lead to review and approve..."))));
    return W6.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, W6.createElement(T, {
        flexDirection: "row"
    }, W6.createElement(C, {
        color: pM("plan")
    }, yX), W6.createElement(C, null, " User approved Claude's plan")), W6.createElement(k0, null, W6.createElement(T, {
        flexDirection: "column"
    }, Y && W6.createElement(C, {
        dimColor: !0
    }, "Plan saved to: ", J, " · /plan to edit"), W6.createElement(C, {
        dimColor: !0
    }, W6.createElement(T$, null, G)))))
}

