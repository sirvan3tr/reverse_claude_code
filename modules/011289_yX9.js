function yX9({
    setViewState: A,
    children: Q
}) {
    let [B] = LQ(), {
        errors: G
    } = B.plugins, [Z, Y] = xX9.useState(0), J = ys({
        totalItems: G.length,
        selectedIndex: Z
    });
    x1((I, W) => {
        if (W.escape) {
            A({
                type: "menu"
            });
            return
        }
        if (G.length === 0) return;
        if (W.upArrow && Z > 0) J.handleSelectionChange(Z - 1, Y);
        else if (W.downArrow && Z < G.length - 1) J.handleSelectionChange(Z + 1, Y)
    });
    let X = J.getVisibleItems(G);
    return C4.createElement(T, {
        flexDirection: "column"
    }, C4.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, Q, C4.createElement(T, {
        marginBottom: 1
    }, C4.createElement(C, {
        bold: !0
    }, "Plugin Errors"), J.needsPagination && C4.createElement(C, {
        dimColor: !0
    }, " ", "(", J.scrollPosition.current, "/", J.scrollPosition.total, ")")), J.scrollPosition.canScrollUp && C4.createElement(T, {
        marginLeft: 2
    }, C4.createElement(C, {
        dimColor: !0
    }, G1.arrowUp, " more above")), G.length === 0 ? C4.createElement(T, {
        marginLeft: 2
    }, C4.createElement(C, {
        dimColor: !0
    }, "No plugin errors")) : X.map((I, W) => {
        let K = J.toActualIndex(W),
            V = "plugin" in I ? I.plugin : void 0,
            H = fG7(I),
            D = K === Z;
        return C4.createElement(T, {
            key: K,
            marginLeft: 2,
            flexDirection: "column",
            marginBottom: 1
        }, C4.createElement(C, null, C4.createElement(C, {
            color: D ? "claude" : "error"
        }, D ? G1.pointer : G1.cross, " "), V ? C4.createElement(C4.Fragment, null, C4.createElement(C, {
            bold: D
        }, V), C4.createElement(C, {
            dimColor: !0
        }, " from ", I.source)) : C4.createElement(C, {
            dimColor: !0
        }, I.source)), C4.createElement(T, {
            marginLeft: 3
        }, C4.createElement(C, {
            color: "error",
            dimColor: !0
        }, bG7(I))), H && C4.createElement(T, {
            marginLeft: 3
        }, C4.createElement(C, {
            dimColor: !0,
            italic: !0
        }, G1.arrowRight, " ", H)))
    }), J.scrollPosition.canScrollDown && C4.createElement(T, {
        marginLeft: 2
    }, C4.createElement(C, {
        dimColor: !0
    }, G1.arrowDown, " more below"))), C4.createElement(T, {
        paddingLeft: 3
    }, C4.createElement(C, {
        dimColor: !0,
        italic: !0
    }, "Esc to close")))
}
