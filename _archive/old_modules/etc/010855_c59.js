function c59({
    secretExists: A,
    useExistingSecret: Q,
    secretName: B,
    skipWorkflow: G = !1
}) {
    return kY.default.createElement(kY.default.Fragment, null, kY.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderDimColor: !0,
        paddingX: 1
    }, kY.default.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, kY.default.createElement(C, {
        bold: !0
    }, "Install GitHub App"), kY.default.createElement(C, {
        dimColor: !0
    }, "Success")), !G && kY.default.createElement(C, {
        color: "success"
    }, "✓ GitHub Actions workflow created!"), A && Q && kY.default.createElement(T, {
        marginTop: 1
    }, kY.default.createElement(C, {
        color: "success"
    }, "✓ Using existing ANTHROPIC_API_KEY secret")), (!A || !Q) && kY.default.createElement(T, {
        marginTop: 1
    }, kY.default.createElement(C, {
        color: "success"
    }, "✓ API key saved as ", B, " secret")), kY.default.createElement(T, {
        marginTop: 1
    }, kY.default.createElement(C, null, "Next steps:")), G ? kY.default.createElement(kY.default.Fragment, null, kY.default.createElement(C, null, "1. Install the Claude GitHub App if you haven't already"), kY.default.createElement(C, null, "2. Your workflow file was kept unchanged"), kY.default.createElement(C, null, "3. API key is configured and ready to use")) : kY.default.createElement(kY.default.Fragment, null, kY.default.createElement(C, null, "1. A pre-filled PR page has been created"), kY.default.createElement(C, null, "2. Install the Claude GitHub App if you haven't already"), kY.default.createElement(C, null, "3. Merge the PR to enable Claude PR assistance"))), kY.default.createElement(T, {
        marginLeft: 3
    }, kY.default.createElement(C, {
        dimColor: !0
    }, "Press any key to exit")))
}
