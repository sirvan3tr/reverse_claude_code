function d59({
    currentWorkflowInstallStep: A,
    secretExists: Q,
    useExistingSecret: B,
    secretName: G,
    skipWorkflow: Z = !1,
    selectedWorkflows: Y
}) {
    let J = Z ? ["Getting repository information", Q && B ? "Using existing API key secret" : `Setting up ${G} secret`] : ["Getting repository information", "Creating branch", Y.length > 1 ? "Creating workflow files" : "Creating workflow file", Q && B ? "Using existing API key secret" : `Setting up ${G} secret`, "Opening pull request page"];
    return cd.default.createElement(cd.default.Fragment, null, cd.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderDimColor: !0,
        paddingX: 1
    }, cd.default.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, cd.default.createElement(C, {
        bold: !0
    }, "Install GitHub App"), cd.default.createElement(C, {
        dimColor: !0
    }, "Create GitHub Actions workflow")), J.map((X, I) => {
        let W = "pending";
        if (I < A) W = "completed";
        else if (I === A) W = "in-progress";
        return cd.default.createElement(T, {
            key: I
        }, cd.default.createElement(C, {
            color: W === "completed" ? "success" : W === "in-progress" ? "warning" : void 0
        }, W === "completed" ? "✓ " : "", X, W === "in-progress" ? "…" : ""))
    })))
}
