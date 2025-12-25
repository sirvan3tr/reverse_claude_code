function WFA({
    name: A,
    description: Q,
    progressMessage: B,
    pluginName: G,
    pluginCommand: Z,
    getPromptWhileMarketplaceIsPrivate: Y
}) {
    return {
        type: "prompt",
        name: A,
        description: Q,
        progressMessage: B,
        contentLength: 0,
        isEnabled: () => !0,
        isHidden: !1,
        userFacingName() {
            return A
        },
        source: "builtin",
        async getPromptForCommand(J, X) {
            return Y(J, X)
        }
    }
}
