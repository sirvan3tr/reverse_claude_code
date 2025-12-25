var NZA = O(() => {
    e2();
    n5();
    QAA();
    pj();
    J9();
    o0();
    AB();
    V2();
    G3();
    yg1();
    lD8 = W0(() => {
        let A = {
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.VERSION.match(/^\d+\.\d+\.\d+(?:-[a-z]+)?/);
        return A ? A[0] : void 0
    }), iD8 = W0(async () => {
        let [A, Q] = await Promise.all([DQ.getPackageManagers(), DQ.getRuntimes()]);
        return {
            platform: DQ.platform,
            arch: DQ.arch,
            nodeVersion: DQ.nodeVersion,
            terminal: wU.terminal,
            packageManagers: A.join(","),
            runtimes: Q.join(","),
            isRunningWithBun: DQ.isRunningWithBun(),
            isCi: F0(!1),
            isClaubbit: process.env.CLAUBBIT === "true",
            isClaudeCodeRemote: process.env.CLAUDE_CODE_REMOTE === "true",
            isConductor: DQ.isConductor(),
            ...process.env.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE && {
                remoteEnvironmentType: process.env.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE
            },
            ...process.env.CLAUDE_CODE_CONTAINER_ID && {
                claudeCodeContainerId: process.env.CLAUDE_CODE_CONTAINER_ID
            },
            ...process.env.CLAUDE_CODE_REMOTE_SESSION_ID && {
                claudeCodeRemoteSessionId: process.env.CLAUDE_CODE_REMOTE_SESSION_ID
            },
            ...process.env.CLAUDE_CODE_TAGS && {
                tags: process.env.CLAUDE_CODE_TAGS
            },
            isGithubAction: process.env.GITHUB_ACTIONS === "true",
            isClaudeCodeAction: process.env.CLAUDE_CODE_ACTION === "1" || process.env.CLAUDE_CODE_ACTION === "true",
            isClaudeAiAuth: zB(),
            version: {
                ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                PACKAGE_URL: "@anthropic-ai/claude-code",
                README_URL: "https://code.claude.com/docs/en/overview",
                VERSION: "2.0.76",
                FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                BUILD_TIME: "2025-12-22T23:56:12Z"
            }.VERSION,
            versionBase: lD8(),
            buildTime: {
                ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                PACKAGE_URL: "@anthropic-ai/claude-code",
                README_URL: "https://code.claude.com/docs/en/overview",
                VERSION: "2.0.76",
                FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                BUILD_TIME: "2025-12-22T23:56:12Z"
            }.BUILD_TIME,
            deploymentEnvironment: DQ.detectDeploymentEnvironment(),
            ...process.env.GITHUB_ACTIONS === "true" && {
                githubEventName: process.env.GITHUB_EVENT_NAME,
                githubActionsRunnerEnvironment: process.env.RUNNER_ENVIRONMENT,
                githubActionsRunnerOs: process.env.RUNNER_OS,
                githubActionRef: process.env.GITHUB_ACTION_PATH?.includes("claude-code-action/") ? process.env.GITHUB_ACTION_PATH.split("claude-code-action/")[1] : void 0
            },
            ...Qe() && {
                wslVersion: Qe()
            }
        }
    })
});

