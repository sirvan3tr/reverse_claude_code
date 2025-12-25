function SK7({
    currentStep: A,
    sessionId: Q
}) {
    let [B, G] = _R0.useState(0);
    s7(() => {
        G((Y) => (Y + 1) % RR0.length)
    }, 100);
    let Z = YF9.findIndex((Y) => Y.key === A);
    return JY.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        paddingY: 1
    }, JY.createElement(T, {
        marginBottom: 1
    }, JY.createElement(C, {
        bold: !0,
        color: "claude"
    }, RR0[B], " Teleporting session…")), Q && JY.createElement(T, {
        marginBottom: 1
    }, JY.createElement(C, {
        dimColor: !0
    }, Q)), JY.createElement(T, {
        flexDirection: "column",
        marginLeft: 2
    }, YF9.map((Y, J) => {
        let X = J < Z,
            I = J === Z,
            W = J > Z,
            K, V;
        if (X) K = G1.tick, V = "green";
        else if (I) K = RR0[B], V = "claude";
        else K = G1.circle, V = void 0;
        return JY.createElement(T, {
            key: Y.key,
            flexDirection: "row"
        }, JY.createElement(T, {
            width: 2
        }, JY.createElement(C, {
            color: V,
            dimColor: W
        }, K)), JY.createElement(C, {
            dimColor: W,
            bold: I
        }, Y.label))
    })))
}
