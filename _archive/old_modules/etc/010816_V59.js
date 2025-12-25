function V59({
    onClose: A,
    commands: Q
}) {
    let {
        rows: B
    } = KB(), G = Math.floor(B / 2), Z = () => A("Help dialog dismissed", {
        display: "system"
    }), Y = xQ(Z), J = va(), X = Q.filter((V) => J.has(V.name) && !V.isHidden), I = [], W = Q.filter((V) => !J.has(V.name) && !V.isHidden), K = [x3.createElement(fX, {
        key: "general",
        title: "general"
    }, x3.createElement(X59, {
        onCancel: Z
    }))];
    return K.push(x3.createElement(fX, {
        key: "commands",
        title: "commands"
    }, x3.createElement(RN0, {
        commands: X,
        maxHeight: G,
        title: "Browse default commands:",
        onCancel: Z
    }))), K.push(x3.createElement(fX, {
        key: "custom",
        title: "custom-commands"
    }, x3.createElement(RN0, {
        commands: W,
        maxHeight: G,
        title: "Browse custom commands:",
        emptyMessage: "No custom commands found",
        onCancel: Z
    }))), x3.createElement(T, {
        flexDirection: "column",
        height: G
    }, x3.createElement($8, {
        dividerColor: "professionalBlue"
    }), x3.createElement(T, {
        paddingX: 1,
        flexDirection: "column"
    }, x3.createElement(w_, {
        title: `Claude Code v${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.VERSION}`,
        color: "professionalBlue",
        defaultTab: "general"
    }, K), x3.createElement(T, {
        marginTop: 1
    }, x3.createElement(C, null, "For more help:", " ", x3.createElement(X9, {
        url: "https://code.claude.com/docs/en/overview"
    }))), x3.createElement(T, {
        marginTop: 1
    }, x3.createElement(C, {
        dimColor: !0
    }, Y.pending ? x3.createElement(x3.Fragment, null, "Press ", Y.keyName, " again to exit") : x3.createElement(C, {
        italic: !0
    }, "Esc to cancel")))))
}
