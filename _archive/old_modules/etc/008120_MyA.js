function MyA({
    mainThreadAgentDefinition: A,
    toolUseContext: Q,
    customSystemPrompt: B,
    defaultSystemPrompt: G,
    appendSystemPrompt: Z
}) {
    let Y = A ? Z_(A) ? A.getSystemPrompt({
        toolUseContext: {
            options: Q.options
        }
    }) : A.getSystemPrompt() : void 0;
    return [...Y ? [Y] : B ? [B] : G, ...Z ? [Z] : []]
}
