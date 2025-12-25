function JH9({
    servers: A,
    scope: Q,
    onDone: B
}) {
    let G = Object.keys(A),
        [Z, Y] = eV.useState({});
    eV.useEffect(() => {
        LP().then(({
            servers: V
        }) => Y(V))
    }, []);
    let J = G.filter((V) => Z[V] !== void 0);

    function X(V) {
        let H = 0;
        for (let D of V) {
            let F = A[D];
            if (F) {
                let E = D;
                if (Z[E] !== void 0) {
                    let z = 1;
                    while (Z[`${D}_${z}`] !== void 0) z++;
                    E = `${D}_${z}`
                }
                $2A(E, F, Q), H++
            }
        }
        K(H)
    }
    let I = xQ();
    x1((V, H) => {
        if (H.escape) {
            K(0);
            return
        }
    });
    let [W] = A2();

    function K(V) {
        if (V > 0) h9(`
${sQ("success",W)(`Successfully imported ${V} MCP server${V!==1?"s":""} to ${Q} config.`)}
`);
        else h9(`
No servers were imported.`);
        B(), j8()
    }
    return eV.default.createElement(eV.default.Fragment, null, eV.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        padding: 1,
        borderStyle: "round",
        borderColor: "success"
    }, eV.default.createElement(C, {
        bold: !0,
        color: "success"
    }, "Import MCP Servers from Claude Desktop"), eV.default.createElement(C, null, "Found ", G.length, " MCP server", G.length !== 1 ? "s" : "", " in Claude Desktop."), J.length > 0 && eV.default.createElement(C, {
        color: "warning"
    }, "Note: Some servers already exist with the same name. If selected, they will be imported with a numbered suffix."), eV.default.createElement(C, null, "Please select the servers you want to import:"), eV.default.createElement(pD1, {
        options: G.map((V) => ({
            label: `${V}${J.includes(V)?" (already exists)":""}`,
            value: V
        })),
        defaultValue: G.filter((V) => !J.includes(V)),
        onSubmit: X
    })), eV.default.createElement(T, {
        marginLeft: 3
    }, eV.default.createElement(C, {
        dimColor: !0
    }, I.pending ? eV.default.createElement(eV.default.Fragment, null, "Press ", I.keyName, " again to exit") : eV.default.createElement(eV.default.Fragment, null, "Space to select · Enter to confirm · Esc to cancel"))))
}
