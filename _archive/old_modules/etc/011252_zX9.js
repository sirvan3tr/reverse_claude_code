function zX9({
    inputValue: A,
    setInputValue: Q,
    cursorOffset: B,
    setCursorOffset: G,
    error: Z,
    setError: Y,
    result: J,
    setResult: X,
    setViewState: I,
    onAddComplete: W,
    cliMode: K = !1
}) {
    let V = Y6A.useRef(!1),
        [H, D] = Y6A.useState(!1),
        [F, E] = Y6A.useState(""),
        z = async () => {
            let $ = A.trim();
            if (!$) {
                Y("Please enter a marketplace source");
                return
            }
            let L = nH1($);
            if (!L) {
                Y("Invalid marketplace source format. Try: owner/repo, https://..., or ./path");
                return
            }
            if ("error" in L) {
                Y(L.error);
                return
            }
            Y(null);
            try {
                D(!0), E("");
                let {
                    name: N
                } = await FP(L, (R) => {
                    E(R)
                });
                sZ();
                let M = L.source;
                if (L.source === "github") M = L.repo;
                if (n("tengu_marketplace_added", {
                        source_type: M
                    }), W) await W();
                if (E(""), D(!1), K) X(`Successfully added marketplace: ${N}`);
                else I({
                    type: "browse-marketplace",
                    targetMarketplace: N
                })
            } catch (N) {
                let M = N instanceof Error ? N : Error(String(N));
                if (t(M), Y(M.message), E(""), D(!1), K) X(`Error: ${M.message}`);
                else X(null)
            }
        };
    return Y6A.useEffect(() => {
        if (A && !V.current && !Z && !J) V.current = !0, z()
    }, []), y6.createElement(T, {
        flexDirection: "column"
    }, y6.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, y6.createElement(T, {
        marginBottom: 1
    }, y6.createElement(C, {
        bold: !0
    }, "Add Marketplace")), y6.createElement(T, {
        flexDirection: "column"
    }, y6.createElement(C, null, "Enter marketplace source:"), y6.createElement(C, {
        dimColor: !0
    }, "Examples:"), y6.createElement(C, {
        dimColor: !0
    }, " • owner/repo (GitHub)"), y6.createElement(C, {
        dimColor: !0
    }, " • git@github.com:owner/repo.git (SSH)"), y6.createElement(C, {
        dimColor: !0
    }, " • https://example.com/marketplace.json"), y6.createElement(C, {
        dimColor: !0
    }, " • ./path/to/marketplace"), y6.createElement(T, {
        marginTop: 1
    }, y6.createElement(C6, {
        value: A,
        onChange: Q,
        onSubmit: z,
        columns: 80,
        cursorOffset: B,
        onChangeCursorOffset: G,
        focus: !0,
        showCursor: !0
    }))), H && y6.createElement(T, {
        marginTop: 1
    }, y6.createElement(b9, null), y6.createElement(C, null, F || "Adding marketplace to configuration…")), Z && y6.createElement(T, {
        marginTop: 1
    }, y6.createElement(C, {
        color: "error"
    }, Z)), J && y6.createElement(T, {
        marginTop: 1
    }, y6.createElement(C, null, J))), y6.createElement(T, {
        marginLeft: 3
    }, y6.createElement(C, {
        dimColor: !0,
        italic: !0
    }, "Enter to add · Esc to cancel")))
}
