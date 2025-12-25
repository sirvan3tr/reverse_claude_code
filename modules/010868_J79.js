var J79 = O(() => {
    bA();
    V2();
    m9();
    u6();
    I$();
    j59();
    P59();
    f59();
    g59();
    m59();
    p59();
    l59();
    n59();
    o59();
    s59();
    e59();
    Q79();
    Z79();
    N0();
    KZ();
    $J = l(JA(), 1), s47 = {
        step: "check-gh",
        selectedRepoName: "",
        currentRepo: "",
        useCurrentRepo: !1,
        apiKeyOrOAuthToken: "",
        useExistingKey: !0,
        currentWorkflowInstallStep: 0,
        warnings: [],
        secretExists: !1,
        secretName: "ANTHROPIC_API_KEY",
        useExistingSecret: !0,
        workflowExists: !1,
        selectedWorkflows: ["claude", "claude-review"],
        selectedApiKeyOption: "new",
        authType: "api_key"
    };
    e47 = {
        type: "local-jsx",
        name: "install-github-app",
        description: "Set up Claude GitHub Actions for a repository",
        isEnabled: () => !process.env.DISABLE_INSTALL_GITHUB_APP_COMMAND && !ty(),
        isHidden: !1,
        async call(A) {
            return v9("github-app"), $J.default.createElement(t47, {
                onDone: A
            })
        },
        userFacingName() {
            return "install-github-app"
        }
    }, Y79 = e47
});
