function _99({
    agentType: A,
    description: Q,
    toolUseCount: B,
    tokens: G,
    color: Z,
    isLast: Y,
    isResolved: J,
    isError: X,
    isAsync: I = !1,
    shouldAnimate: W,
    lastToolInfo: K,
    hideType: V = !1
}) {
    let H = Y ? "└─" : "├─",
        D = () => {
            if (!J) return K || "Initializing…";
            return I ? "Launched" : "Done"
        };
    return U5.createElement(T, {
        flexDirection: "column"
    }, U5.createElement(T, {
        paddingLeft: 3
    }, U5.createElement(C, {
        dimColor: !J
    }, H, " ", V ? U5.createElement(C, {
        bold: !0
    }, Q || A) : U5.createElement(U5.Fragment, null, U5.createElement(C, {
        bold: !0,
        backgroundColor: Z,
        color: Z ? "inverseText" : void 0
    }, A), Q && U5.createElement(C, null, " (", Q, ")")), " · ", I && J ? U5.createElement(C, null, "Running in background") : U5.createElement(U5.Fragment, null, B, " tool ", B === 1 ? "use" : "uses"), G !== null && U5.createElement(U5.Fragment, null, " · ", L3(G), " tokens"))), U5.createElement(T, {
        paddingLeft: 3,
        flexDirection: "row"
    }, U5.createElement(C, {
        dimColor: !J
    }, Y ? " " : "│"), U5.createElement(k0, null, U5.createElement(C, {
        dimColor: !0
    }, D()))))
}
