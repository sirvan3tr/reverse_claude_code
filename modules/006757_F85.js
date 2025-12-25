function F85(A) {
    if (!Vv()) return null;
    if (typeof A !== "object" || A === null || !("tabId" in A)) return null;
    let Q = typeof A.tabId === "number" ? A.tabId : typeof A.tabId === "string" ? parseInt(A.tabId, 10) : NaN;
    if (isNaN(Q)) return null;
    let B = `${H85}${Q}`;
    return OP.createElement(T, {
        flexWrap: "nowrap",
        marginLeft: 1
    }, OP.createElement(X9, {
        url: B
    }, OP.createElement(C, {
        color: "subtle"
    }, "[View Tab]")))
}

