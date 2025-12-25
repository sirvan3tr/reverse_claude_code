function hN0({
    server: A,
    onSelectTool: Q,
    onBack: B
}) {
    let G = xQ(),
        [Z] = LQ(),
        Y = u$.default.useMemo(() => {
            if (A.client.type !== "connected") return [];
            return TbA(Z.mcp.tools, A.name)
        }, [A, Z.mcp.tools]),
        J = Y.map((X, I) => {
            let W = qH1(X.name, A.name),
                K = X.userFacingName ? X.userFacingName({}) : W,
                V = NH1(K),
                H = X.isReadOnly?.({}) ?? !1,
                D = X.isDestructive?.({}) ?? !1,
                F = X.isOpenWorld?.({}) ?? !1,
                E = [];
            if (H) E.push("read-only");
            if (D) E.push("destructive");
            if (F) E.push("open-world");
            return {
                label: V,
                value: I.toString(),
                description: E.length > 0 ? E.join(", ") : void 0,
                descriptionColor: D ? "error" : H ? "success" : void 0
            }
        });
    return u$.default.createElement(T, {
        flexDirection: "column"
    }, u$.default.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, u$.default.createElement(T, {
        marginBottom: 1
    }, u$.default.createElement(C, {
        bold: !0
    }, "Tools for ", A.name), u$.default.createElement(C, {
        dimColor: !0
    }, " (", Y.length, " tools)")), Y.length === 0 ? u$.default.createElement(C, {
        dimColor: !0
    }, "No tools available") : u$.default.createElement(x0, {
        options: J,
        onChange: (X) => {
            let I = parseInt(X),
                W = Y[I];
            if (W) Q(W, I)
        },
        onCancel: B
    })), u$.default.createElement(T, {
        marginLeft: 3
    }, u$.default.createElement(C, {
        dimColor: !0
    }, G.pending ? u$.default.createElement(u$.default.Fragment, null, "Press ", G.keyName, " again to exit") : u$.default.createElement(u$.default.Fragment, null, "Esc to go back"))))
}
