function a59({
    repoName: A,
    onSelectAction: Q
}) {
    return Eq.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderDimColor: !0,
        paddingX: 1
    }, Eq.default.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, Eq.default.createElement(C, {
        bold: !0
    }, "Existing Workflow Found"), Eq.default.createElement(C, {
        dimColor: !0
    }, "Repository: ", A)), Eq.default.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, Eq.default.createElement(C, null, "A Claude workflow file already exists at", " ", Eq.default.createElement(C, {
        color: "claude"
    }, ".github/workflows/claude.yml")), Eq.default.createElement(C, {
        dimColor: !0
    }, "What would you like to do?")), Eq.default.createElement(T, {
        flexDirection: "column"
    }, Eq.default.createElement(x0, {
        options: [{
            label: "Update workflow file with latest version",
            value: "update"
        }, {
            label: "Skip workflow update (configure secrets only)",
            value: "skip"
        }, {
            label: "Exit without making changes",
            value: "exit"
        }],
        onChange: (Y) => {
            Q(Y)
        },
        onCancel: () => {
            Q("exit")
        }
    })), Eq.default.createElement(T, {
        marginTop: 1
    }, Eq.default.createElement(C, {
        dimColor: !0
    }, "View the latest workflow template at:", " ", Eq.default.createElement(C, {
        color: "claude"
    }, "https://github.com/anthropics/claude-code-action/blob/main/examples/claude.yml"))))
}
