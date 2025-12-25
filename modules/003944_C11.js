function C11({
    onAddDirectory: A,
    onCancel: Q,
    permissionContext: B,
    directoryPath: G
}) {
    let [Z, Y] = cg.useState(""), [J, X] = cg.useState(null), I = xQ(), W = cg.useMemo(() => c63, []);
    x1(cg.useCallback((H, D) => {
        if (D.escape || D.ctrl && H === "c") Q()
    }, [Q]));
    let K = cg.useCallback((H) => {
            let D = tLA(H, B);
            if (D.resultType === "success") A(D.absolutePath, !1);
            else X(eLA(D))
        }, [B, A]),
        V = cg.useCallback((H) => {
            if (!G) return;
            switch (H) {
                case "yes-session":
                    A(G, !1);
                    break;
                case "yes-remember":
                    A(G, !0);
                    break;
                case "no":
                    Q();
                    break
            }
        }, [G, A, Q]);
    return z6.createElement(z6.Fragment, null, z6.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        paddingLeft: 1,
        paddingRight: 1,
        gap: 1,
        borderColor: "permission"
    }, z6.createElement(C, {
        bold: !0,
        color: "permission"
    }, "Add directory to workspace"), G ? z6.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, z6.createElement(l63, {
        path: G
    }), z6.createElement(x0, {
        options: W,
        onChange: V,
        onCancel: () => V("no")
    })) : z6.createElement(T, {
        flexDirection: "column",
        gap: 1,
        marginX: 2
    }, z6.createElement($CB, null), z6.createElement(i63, {
        value: Z,
        onChange: Y,
        onSubmit: K,
        error: J
    }))), !G && z6.createElement(T, {
        marginLeft: 3
    }, I.pending ? z6.createElement(C, {
        dimColor: !0
    }, "Press ", I.keyName, " again to exit") : z6.createElement(C, {
        dimColor: !0
    }, "Enter to add · Esc to cancel")))
}
