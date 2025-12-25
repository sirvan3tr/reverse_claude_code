function Gq({
    permissionResult: A,
    toolType: Q
}) {
    let B = Qd5(A?.decisionReason, Q);
    if (!B) return null;
    return BvA.default.createElement(T, {
        marginBottom: 1,
        flexDirection: "column"
    }, BvA.default.createElement(C, null, BvA.default.createElement(_3, null, B.reasonString)), B.configString && BvA.default.createElement(C, {
        dimColor: !0
    }, B.configString))
}
