async function BV7({
    hasInitialPrompt: A,
    hasStdin: Q,
    verbose: B,
    debug: G,
    debugToStderr: Z,
    print: Y,
    outputFormat: J,
    inputFormat: X,
    numAllowedTools: I,
    numDisallowedTools: W,
    mcpClientCount: K,
    worktreeEnabled: V,
    skipWebFetchPreflight: H,
    githubActionInputs: D,
    dangerouslySkipPermissionsPassed: F,
    modeIsBypass: E,
    allowDangerouslySkipPermissionsPassed: z,
    systemPromptFlag: $,
    appendSystemPromptFlag: L
}) {
    try {
        let N = await azB();
        n("tengu_init", {
            entrypoint: "claude",
            hasInitialPrompt: A,
            hasStdin: Q,
            verbose: B,
            debug: G,
            debugToStderr: Z,
            print: Y,
            outputFormat: J,
            inputFormat: X,
            numAllowedTools: I,
            numDisallowedTools: W,
            mcpClientCount: K,
            worktree: V,
            skipWebFetchPreflight: H,
            ...D && {
                githubActionInputs: D
            },
            dangerouslySkipPermissionsPassed: F,
            modeIsBypass: E,
            allowDangerouslySkipPermissionsPassed: z,
            ...$ && {
                systemPromptFlag: $
            },
            ...L && {
                appendSystemPromptFlag: L
            },
            ...N && {
                rh: N
            }
        })
    } catch (N) {
        t(N instanceof Error ? N : Error(String(N)))
    }
}

