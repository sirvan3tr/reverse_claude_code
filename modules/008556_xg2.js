function xg2({
    bytes: A,
    code: Q,
    codeText: B,
    result: G
}, Z, {
    verbose: Y
}) {
    let J = HI(A);
    if (Y) return Jq.default.createElement(T, {
        flexDirection: "column"
    }, Jq.default.createElement(k0, {
        height: 1
    }, Jq.default.createElement(C, null, "Received ", Jq.default.createElement(C, {
        bold: !0
    }, J), " (", Q, " ", B, ")")), Jq.default.createElement(T, {
        flexDirection: "column"
    }, Jq.default.createElement(C, null, G)));
    return Jq.default.createElement(k0, {
        height: 1
    }, Jq.default.createElement(C, null, "Received ", Jq.default.createElement(C, {
        bold: !0
    }, J), " (", Q, " ", B, ")"))
}

