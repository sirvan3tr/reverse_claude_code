function HW7() {
    return {
        agentType: "magic-docs",
        whenToUse: "Update Magic Docs",
        tools: [j3],
        model: "sonnet",
        source: "built-in",
        baseDir: "built-in",
        getSystemPrompt: () => ""
    }
}
