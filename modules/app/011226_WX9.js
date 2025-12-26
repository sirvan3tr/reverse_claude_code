function WX9({
    agent: A,
    tools: Q,
    onBack: B
}) {
    let G = Sr(A, Q, !1),
        Z = _J9(A),
        Y = vKA(A.agentType);
    x1((X, I) => {
        if (I.escape || I.return) B()
    });

    function J() {
        if (G.hasWildcard) return z9.createElement(C, null, "All tools");
        if (!A.tools || A.tools.length === 0) return z9.createElement(C, null, "None");
        return z9.createElement(z9.Fragment, null, G.validTools.length > 0 && z9.createElement(C, null, G.validTools.join(", ")), G.invalidTools.length > 0 && z9.createElement(C, {
            color: "warning"
        }, G1.warning, " Unrecognized:", " ", G.invalidTools.join(", ")))
    }
    return z9.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, z9.createElement(C, {
        dimColor: !0
    }, Z), z9.createElement(T, {
        flexDirection: "column"
    }, z9.createElement(C, null, z9.createElement(C, {
        bold: !0
    }, "Description"), " (tells Claude when to use this agent):"), z9.createElement(T, {
        marginLeft: 2
    }, z9.createElement(C, null, A.whenToUse))), z9.createElement(T, null, z9.createElement(C, null, z9.createElement(C, {
        bold: !0
    }, "Tools"), ":", " "), J()), z9.createElement(C, null, z9.createElement(C, {
        bold: !0
    }, "Model"), ": ", MrA(A.model)), Y && z9.createElement(T, null, z9.createElement(C, null, z9.createElement(C, {
        bold: !0
    }, "Color"), ":", " ", z9.createElement(C, {
        backgroundColor: Y,
        color: "inverseText"
    }, " ", A.agentType, " "))), !Z_(A) && z9.createElement(z9.Fragment, null, z9.createElement(T, null, z9.createElement(C, null, z9.createElement(C, {
        bold: !0
    }, "System prompt"), ":")), z9.createElement(T, {
        marginLeft: 2,
        marginRight: 2
    }, z9.createElement(T$, null, A.getSystemPrompt()))))
}
