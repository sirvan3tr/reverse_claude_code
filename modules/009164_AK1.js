function AK1({
    hookEvent: A,
    messages: Q,
    toolUseID: B,
    verbose: G
}) {
    let Z = Xi2(Q, B, A),
        Y = Ii2(Q, B, A);
    if (Y === Z) return null;
    return PW.createElement(k0, null, PW.createElement(T, {
        flexDirection: "column"
    }, PW.createElement(T, {
        flexDirection: "row"
    }, PW.createElement(C, {
        dimColor: !0
    }, "Running "), PW.createElement(C, {
        dimColor: !0,
        bold: !0
    }, A), Z === 1 ? PW.createElement(C, {
        dimColor: !0
    }, " hook…") : PW.createElement(C, {
        dimColor: !0
    }, " ", "hooks… (", Y, "/", Z, " done)")), G && PW.createElement(os5, {
        messages: Q,
        toolUseID: B,
        hookEvent: A
    })))
}

