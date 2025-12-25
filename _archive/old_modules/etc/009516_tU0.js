function tU0({
    question: A,
    response: Q
}) {
    let [B, G] = Ls2.useState(0);
    return s7(() => G((Z) => Z + 1), Q ? null : 80), mV.createElement(T, {
        flexDirection: "column",
        paddingLeft: 2,
        marginTop: 1
    }, mV.createElement(T, null, mV.createElement(C, {
        color: "warning",
        bold: !0
    }, "btw", " "), mV.createElement(C, {
        dimColor: !0
    }, A)), mV.createElement(T, {
        marginTop: 1,
        marginLeft: 2
    }, Q ? mV.createElement(C, null, Q) : mV.createElement(T, null, mV.createElement(dxA, {
        frame: B,
        messageColor: "warning"
    }), mV.createElement(C, {
        color: "warning"
    }, "Answering..."))))
}
