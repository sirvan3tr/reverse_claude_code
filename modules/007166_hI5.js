function hI5({
    orientation: A = "horizontal",
    width: Q = "auto",
    dividerChar: B,
    dividerColor: G,
    dividerDimColor: Z = !0,
    boxProps: Y
}) {
    let J = A === "vertical",
        X = B || (J ? "│" : "─");
    if (J) return mm.default.createElement(T, {
        height: "100%",
        borderStyle: {
            topLeft: "",
            top: "",
            topRight: "",
            right: X,
            bottomRight: "",
            bottom: "",
            bottomLeft: "",
            left: ""
        },
        borderColor: G,
        borderDimColor: Z,
        borderBottom: !1,
        borderTop: !1,
        borderLeft: !1,
        borderRight: !0,
        ...Y
    });
    return mm.default.createElement(T, {
        width: Q,
        borderStyle: {
            topLeft: "",
            top: "",
            topRight: "",
            right: "",
            bottomRight: "",
            bottom: X,
            bottomLeft: "",
            left: ""
        },
        borderColor: G,
        borderDimColor: Z,
        flexGrow: 1,
        borderBottom: !0,
        borderTop: !1,
        borderLeft: !1,
        borderRight: !1,
        ...Y
    })
}

