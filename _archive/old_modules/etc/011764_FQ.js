var FQ = O(() => {
    vuA();
    e2();
    n5();
    AB();
    K2();
    rI();
    lY();
    SJ();
    o0();
    HQ();
    i9();
    V2();
    Q0();
    c1();
    N0();
    YK();
    DB();
    V_();
    F8();
    wY();
    FK9 = l(Le(), 1), EfA = {
        allowedTools: [],
        mcpContextUris: [],
        mcpServers: {},
        enabledMcpjsonServers: [],
        disabledMcpjsonServers: [],
        hasTrustDialogAccepted: !1,
        projectOnboardingSeenCount: 0,
        hasClaudeMdExternalIncludesApproved: !1,
        hasClaudeMdExternalIncludesWarningShown: !1
    }, RL = {
        numStartups: 0,
        installMethod: void 0,
        autoUpdates: void 0,
        theme: "dark",
        preferredNotifChannel: "auto",
        verbose: !1,
        editorMode: "normal",
        autoCompactEnabled: !0,
        hasSeenTasksHint: !1,
        hasUsedStash: !1,
        queuedCommandUpHintCount: 0,
        diffTool: "auto",
        customApiKeyResponses: {
            approved: [],
            rejected: []
        },
        env: {},
        tipsHistory: {},
        memoryUsageCount: 0,
        promptQueueUseCount: 0,
        todoFeatureEnabled: !0,
        showExpandedTodos: !1,
        messageIdleNotifThresholdMs: 60000,
        autoConnectIde: !1,
        autoInstallIdeExtension: !0,
        checkpointingShadowRepos: [],
        fileCheckpointingEnabled: !0,
        terminalProgressBarEnabled: !0,
        cachedStatsigGates: {},
        cachedDynamicConfigs: {},
        cachedGrowthBookFeatures: {},
        respectGitignore: !0
    };
    tHJ = {
        ...RL,
        autoUpdates: !1
    }, eHJ = {
        ...EfA
    };
    Qp = {
        config: null,
        mtime: 0
    };
    B3(async () => {
        cJ7()
    });
    RM0 = W0(() => {
        let A = nQ();
        try {
            let Q = pJ7("git rev-parse --show-toplevel", {
                cwd: A,
                encoding: "utf8",
                stdio: ["pipe", "pipe", "ignore"]
            }).trim();
            return pzA(Q)
        } catch {
            return pzA(HK9(A))
        }
    })
});
