function M0({
    shortcut: A,
    action: Q,
    parens: B = !1,
    bold: G = !1
}) {
    let Z = G ? Y91.default.createElement(C, {
        bold: !0
    }, A) : A;
    if (B) return Y91.default.createElement(C, null, "(", Z, " to ", Q, ")");
    return Y91.default.createElement(C, null, Z, " to ", Q)
}
