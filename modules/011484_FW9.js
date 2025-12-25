function FW9({
    model: A,
    usage: Q,
    totalTokens: B
}) {
    let Z = ((Q.inputTokens + Q.outputTokens) / B * 100).toFixed(1);
    return MB.default.createElement(T, {
        flexDirection: "column"
    }, MB.default.createElement(C, null, G1.bullet, " ", MB.default.createElement(C, {
        bold: !0
    }, wC(A)), " ", MB.default.createElement(C, {
        color: "subtle"
    }, "(", Z, "%)")), MB.default.createElement(C, {
        color: "subtle"
    }, "  ", "In: ", L3(Q.inputTokens), " · Out:", " ", L3(Q.outputTokens)))
}

