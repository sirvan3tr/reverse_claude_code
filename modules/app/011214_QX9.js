function QX9({
    tools: A,
    existingAgents: Q,
    onSave: B,
    onSaveAndEdit: G,
    error: Z
}) {
    let {
        goBack: Y,
        wizardData: J
    } = qJ();
    x1((K, V) => {
        if (V.escape) Y();
        else if (K === "s" || V.return) B();
        else if (K === "e") G()
    });
    let X = J.finalAgent,
        I = mJ9(X, A, Q),
        W = (K) => {
            if (K === void 0) return "All tools";
            if (K.length === 0) return "None";
            if (K.length === 1) return K[0] || "None";
            if (K.length === 2) return K.join(" and ");
            return `${K.slice(0,-1).join(", ")}, and ${K[K.length-1]}`
        };
    return y3.default.createElement(bI, {
        subtitle: "Confirm and save",
        footerText: y3.default.createElement(uB, null, y3.default.createElement(M0, {
            shortcut: "s/Enter",
            action: "save"
        }), y3.default.createElement(M0, {
            shortcut: "e",
            action: "edit in your editor"
        }), y3.default.createElement(M0, {
            shortcut: "Esc",
            action: "cancel"
        }))
    }, y3.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, y3.default.createElement(C, null, y3.default.createElement(C, {
        bold: !0
    }, "Name"), ": ", X.agentType), y3.default.createElement(C, null, y3.default.createElement(C, {
        bold: !0
    }, "Location"), ":", " ", RJ9({
        source: J.location,
        agentType: X.agentType
    })), y3.default.createElement(C, null, y3.default.createElement(C, {
        bold: !0
    }, "Tools"), ": ", W(X.tools)), y3.default.createElement(C, null, y3.default.createElement(C, {
        bold: !0
    }, "Model"), ": ", MrA(X.model)), y3.default.createElement(T, {
        marginTop: 1
    }, y3.default.createElement(C, null, y3.default.createElement(C, {
        bold: !0
    }, "Description"), " (tells Claude when to use this agent):")), y3.default.createElement(T, {
        marginLeft: 2,
        marginTop: 1
    }, y3.default.createElement(C, null, X.whenToUse.length > 240 ? X.whenToUse.slice(0, 240) + "…" : X.whenToUse)), y3.default.createElement(T, {
        marginTop: 1
    }, y3.default.createElement(C, null, y3.default.createElement(C, {
        bold: !0
    }, "System prompt"), ":")), y3.default.createElement(T, {
        marginLeft: 2,
        marginTop: 1
    }, y3.default.createElement(C, null, (() => {
        let K = X.getSystemPrompt();
        return K.length > 240 ? K.slice(0, 240) + "…" : K
    })())), I.warnings.length > 0 && y3.default.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, y3.default.createElement(C, {
        color: "warning"
    }, "Warnings:"), I.warnings.map((K, V) => y3.default.createElement(C, {
        key: V,
        dimColor: !0
    }, " ", "• ", K))), I.errors.length > 0 && y3.default.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, y3.default.createElement(C, {
        color: "error"
    }, "Errors:"), I.errors.map((K, V) => y3.default.createElement(C, {
        key: V,
        color: "error"
    }, " ", "• ", K))), Z && y3.default.createElement(T, {
        marginTop: 1
    }, y3.default.createElement(C, {
        color: "error"
    }, Z)), y3.default.createElement(T, {
        marginTop: 2
    }, y3.default.createElement(C, {
        color: "success"
    }, "Press ", y3.default.createElement(C, {
        bold: !0
    }, "s"), " or ", y3.default.createElement(C, {
        bold: !0
    }, "Enter"), " to save,", " ", y3.default.createElement(C, {
        bold: !0
    }, "e"), " to save and edit"))))
}
