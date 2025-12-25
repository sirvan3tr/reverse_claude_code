function hp2({
    tokenUsage: A
}) {
    let {
        percentLeft: Q,
        isAboveWarningThreshold: B,
        isAboveErrorThreshold: G
    } = T9A(A), Z = ET2();
    if (!B || Z) return null;
    let Y = Hd(),
        J = K4A("warning");
    return V4A.createElement(T, {
        flexDirection: "row"
    }, Y ? V4A.createElement(C, {
        dimColor: !0
    }, J ? `Context left until auto-compact: ${Q}% · ${J}` : `Context left until auto-compact: ${Q}%`) : V4A.createElement(C, {
        color: G ? "error" : "warning"
    }, J ? `Context low (${Q}% remaining) · ${J}` : `Context low (${Q}% remaining) · Run /compact to compact & continue`))
}
