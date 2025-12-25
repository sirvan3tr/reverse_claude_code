var zY9 = O(() => {
    _31();
    wm();
    KZ();
    EY9 = WFA({
        name: "security-review",
        description: "Complete a security review of the pending changes on the current branch",
        progressMessage: "analyzing code changes for security risks",
        pluginName: "security-review",
        pluginCommand: "security-review",
        async getPromptWhileMarketplaceIsPrivate(A, Q) {
            v9("security-review");
            let B = NV(g77),
                G = qP(B.frontmatter["allowed-tools"]);
            return [{
                type: "text",
                text: await PWA(B.content, {
                    ...Q,
                    async getAppState() {
                        let Y = await Q.getAppState();
                        return {
                            ...Y,
                            toolPermissionContext: {
                                ...Y.toolPermissionContext,
                                alwaysAllowRules: {
                                    ...Y.toolPermissionContext.alwaysAllowRules,
                                    command: G
                                }
                            }
                        }
                    }
                }, "security-review")
            }]
        }
    })
});
