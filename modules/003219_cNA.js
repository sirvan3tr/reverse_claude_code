var cNA = O(() => {
    Il1();
    otA = l(JA(), 1), FWB = otA.forwardRef(({
        children: A,
        flexWrap: Q = "nowrap",
        flexDirection: B = "row",
        flexGrow: G = 0,
        flexShrink: Z = 1,
        ...Y
    }, J) => {
        return XW(Y.margin, "margin"), XW(Y.marginX, "marginX"), XW(Y.marginY, "marginY"), XW(Y.marginTop, "marginTop"), XW(Y.marginBottom, "marginBottom"), XW(Y.marginLeft, "marginLeft"), XW(Y.marginRight, "marginRight"), XW(Y.padding, "padding"), XW(Y.paddingX, "paddingX"), XW(Y.paddingY, "paddingY"), XW(Y.paddingTop, "paddingTop"), XW(Y.paddingBottom, "paddingBottom"), XW(Y.paddingLeft, "paddingLeft"), XW(Y.paddingRight, "paddingRight"), XW(Y.gap, "gap"), XW(Y.columnGap, "columnGap"), XW(Y.rowGap, "rowGap"), otA.default.createElement("ink-box", {
            ref: J,
            style: {
                flexWrap: Q,
                flexDirection: B,
                flexGrow: G,
                flexShrink: Z,
                ...Y,
                overflowX: Y.overflowX ?? Y.overflow ?? "visible",
                overflowY: Y.overflowY ?? Y.overflow ?? "visible"
            }
        }, A)
    });
    FWB.displayName = "Box";
    lU = FWB
});
