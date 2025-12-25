function GF9({
    targetRepo: A,
    initialPaths: Q,
    onSelectPath: B,
    onCancel: G
}) {
    let [Z, Y] = uX.useState(Q), [J, X] = uX.useState(null), [I, W] = uX.useState(!1), K = uX.useCallback(async (H) => {
        if (H === "cancel") {
            G();
            return
        }
        if (W(!0), X(null), await bV9(H, A)) {
            B(H);
            return
        }
        fV9(A, H);
        let F = Z.filter((E) => E !== H);
        Y(F), W(!1), X(`${r3(H)} no longer contains the correct repository. Select another path.`)
    }, [A, Z, B, G]), V = [...Z.map((H) => ({
        label: uX.default.createElement(C, null, "Use ", uX.default.createElement(C, {
            bold: !0
        }, r3(H))),
        value: H
    })), {
        label: "Cancel",
        value: "cancel"
    }];
    return uX.default.createElement(I6, {
        title: "Teleport to Repo",
        onCancel: G,
        color: "background",
        borderDimColor: !0
    }, Z.length > 0 ? uX.default.createElement(uX.default.Fragment, null, uX.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, J && uX.default.createElement(C, {
        color: "error"
    }, J), uX.default.createElement(C, null, "Open Claude Code in ", uX.default.createElement(C, {
        bold: !0
    }, A), ":")), I ? uX.default.createElement(T, null, uX.default.createElement(b9, null), uX.default.createElement(C, null, " Validating repository…")) : uX.default.createElement(x0, {
        options: V,
        onChange: (H) => void K(H),
        onCancel: G
    })) : uX.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, J && uX.default.createElement(C, {
        color: "error"
    }, J), uX.default.createElement(C, {
        dimColor: !0
    }, "Run claude --teleport from a checkout of ", A)))
}
