async function jK({
    systemPrompt: A = [],
    userPrompt: Q,
    assistantPrompt: B,
    signal: G,
    options: Z
}) {
    return (await m00([f0({
        content: A.map((J) => ({
            type: "text",
            text: J
        }))
    }), f0({
        content: Q
    })], async () => {
        let J = [f0({
            content: Q
        }), ...B ? [TF({
            content: B
        })] : []];
        return [await Cd({
            messages: J,
            systemPrompt: A,
            maxThinkingTokens: 0,
            tools: [],
            signal: G,
            options: {
                ...Z,
                model: UK(),
                enablePromptCaching: Z.enablePromptCaching ?? !1,
                async getToolPermissionContext() {
                    return TN()
                }
            }
        })]
    }))[0]
}

