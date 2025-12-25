async function* streamLLMResponse({
    messages: A,
    systemPrompt: Q,
    maxThinkingTokens: B,
    tools: G,
    signal: Z,
    options: Y
}) {
    return yield* d00(A, async function* () {
        yield* coreApiCall(A, Q, B, G, Z, Y)
    })
}
