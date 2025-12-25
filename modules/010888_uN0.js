function uN0({
    tool: A,
    server: Q,
    onBack: B
}) {
    let G = xQ(),
        [Z, Y] = I7.default.useState("");
    x1((H, D) => {
        if (D.escape) B()
    });
    let J = qH1(A.name, Q.name),
        X = A.userFacingName ? A.userFacingName({}) : J,
        I = NH1(X),
        W = A.isReadOnly?.({}) ?? !1,
        K = A.isDestructive?.({}) ?? !1,
        V = A.isOpenWorld?.({}) ?? !1;
    return I7.default.useEffect(() => {
        async function H() {
            try {
                let D = await A.description({}, {
                    isNonInteractiveSession: !1,
                    toolPermissionContext: {
                        mode: "default",
                        additionalWorkingDirectories: new Map,
                        alwaysAllowRules: {},
                        alwaysDenyRules: {},
                        alwaysAskRules: {},
                        isBypassPermissionsModeAvailable: !1
                    },
                    tools: []
                });
                Y(D)
            } catch {
                Y("Failed to load description")
            }
        }
        H()
    }, [A]), I7.default.createElement(T, {
        flexDirection: "column"
    }, I7.default.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, I7.default.createElement(T, {
        marginBottom: 1
    }, I7.default.createElement(C, {
        bold: !0
    }, I, I7.default.createElement(C, {
        dimColor: !0
    }, " (", Q.name, ")"), W && I7.default.createElement(C, {
        color: "success"
    }, " [read-only]"), K && I7.default.createElement(C, {
        color: "error"
    }, " [destructive]"), V && I7.default.createElement(C, {
        dimColor: !0
    }, " [open-world]"))), I7.default.createElement(T, {
        flexDirection: "column"
    }, I7.default.createElement(T, null, I7.default.createElement(C, {
        bold: !0
    }, "Tool name: "), I7.default.createElement(C, {
        dimColor: !0
    }, J)), I7.default.createElement(T, null, I7.default.createElement(C, {
        bold: !0
    }, "Full name: "), I7.default.createElement(C, {
        dimColor: !0
    }, A.name)), Z && I7.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, I7.default.createElement(C, {
        bold: !0
    }, "Description:"), I7.default.createElement(C, {
        wrap: "wrap"
    }, Z)), A.inputJSONSchema && A.inputJSONSchema.properties && Object.keys(A.inputJSONSchema.properties).length > 0 && I7.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, I7.default.createElement(C, {
        bold: !0
    }, "Parameters:"), I7.default.createElement(T, {
        marginLeft: 2,
        flexDirection: "column"
    }, Object.entries(A.inputJSONSchema.properties).map(([H, D]) => {
        let E = A.inputJSONSchema?.required?.includes(H);
        return I7.default.createElement(C, {
            key: H
        }, "• ", H, E && I7.default.createElement(C, {
            dimColor: !0
        }, " (required)"), ":", " ", I7.default.createElement(C, {
            dimColor: !0
        }, typeof D === "object" && D && "type" in D ? String(D.type) : "unknown"), typeof D === "object" && D && "description" in D && I7.default.createElement(C, {
            dimColor: !0
        }, " ", "- ", String(D.description)))
    }))))), I7.default.createElement(T, {
        marginLeft: 3
    }, I7.default.createElement(C, {
        dimColor: !0
    }, G.pending ? I7.default.createElement(I7.default.Fragment, null, "Press ", G.keyName, " again to exit") : I7.default.createElement(I7.default.Fragment, null, "Esc to go back"))))
}
