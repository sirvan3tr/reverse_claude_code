function TY0({
    count: A,
    countLabel: Q,
    secondaryCount: B,
    secondaryLabel: G,
    content: Z,
    verbose: Y
}) {
    let J = hK.default.createElement(C, null, "Found ", hK.default.createElement(C, {
            bold: !0
        }, A, " "), A === 0 || A > 1 ? Q : Q.slice(0, -1)),
        X = B !== void 0 && G ? hK.default.createElement(C, null, " ", "across ", hK.default.createElement(C, {
            bold: !0
        }, B, " "), B === 0 || B > 1 ? G : G.slice(0, -1)) : null;
    if (Y) return hK.default.createElement(T, {
        flexDirection: "column"
    }, hK.default.createElement(T, {
        flexDirection: "row"
    }, hK.default.createElement(C, null, "  ⎿  ", J, X)), hK.default.createElement(T, {
        marginLeft: 5
    }, hK.default.createElement(C, null, Z)));
    return hK.default.createElement(k0, {
        height: 1
    }, hK.default.createElement(C, null, J, X, " ", A > 0 && hK.default.createElement(nT, null)))
}

