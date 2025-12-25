var Xg = O(() => {
    FQ();
    e2();
    o0();
    V2();
    u6();
    u1A = W0((A) => {
        let Q = Ug(),
            B = b1(),
            G, Z;
        if (A) {
            if (G = O6() ?? void 0, G && B.claudeCodeFirstTokenDate) {
                let I = new Date(B.claudeCodeFirstTokenDate).getTime();
                if (!isNaN(I)) Z = I
            }
        }
        let Y = Y3(),
            J = Y?.organizationUuid,
            X = Y?.accountUuid;
        return {
            deviceId: Q,
            sessionId: h0(),
            email: lJ7(),
            appVersion: {
                ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                PACKAGE_URL: "@anthropic-ai/claude-code",
                README_URL: "https://code.claude.com/docs/en/overview",
                VERSION: "2.0.76",
                FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                BUILD_TIME: "2025-12-22T23:56:12Z"
            }.VERSION,
            organizationUuid: J,
            accountUuid: X,
            userType: "external",
            subscriptionType: G,
            firstTokenTime: Z,
            ...process.env.GITHUB_ACTIONS === "true" && {
                githubActionsMetadata: {
                    actor: process.env.GITHUB_ACTOR,
                    actorId: process.env.GITHUB_ACTOR_ID,
                    repository: process.env.GITHUB_REPOSITORY,
                    repositoryId: process.env.GITHUB_REPOSITORY_ID,
                    repositoryOwner: process.env.GITHUB_REPOSITORY_OWNER,
                    repositoryOwnerId: process.env.GITHUB_REPOSITORY_OWNER_ID
                }
            }
        }
    })
});

