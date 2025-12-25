function iU({
    color: A,
    backgroundColor: Q,
    bold: B,
    dim: G,
    italic: Z = !1,
    underline: Y = !1,
    strikethrough: J = !1,
    inverse: X = !1,
    wrap: I = "wrap",
    children: W
}) {
    if (W === void 0 || W === null) return null;
    let K = {
        ...A && {
            color: A
        },
        ...Q && {
            backgroundColor: Q
        },
        ...G && {
            dim: G
        },
        ...B && {
            bold: B
        },
        ...Z && {
            italic: Z
        },
        ...Y && {
            underline: Y
        },
        ...J && {
            strikethrough: J
        },
        ...X && {
            inverse: X
        }
    };
    return wWB.default.createElement("ink-text", {
        style: {
            flexGrow: 0,
            flexShrink: 1,
            flexDirection: "row",
            textWrap: I
        },
        textStyles: K
    }, W)
}
