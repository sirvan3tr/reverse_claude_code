async function fJ9(A, Q, B, G) {
    let Z = B.length > 0 ? `

IMPORTANT: The following identifiers already exist and must NOT be used: ${B.join(", ")}` : "",
        Y = `Create an agent configuration based on this request: "${A}".${Z}
  Return ONLY the JSON object, no other text.`,
        J = f0({
            content: Y
        }),
        X = await lK(),
        I = v9A([J], X),
        V = (await Cd({
            messages: GJ(I),
            systemPrompt: [$G7],
            maxThinkingTokens: 0,
            tools: [],
            signal: G,
            options: {
                getToolPermissionContext: async () => TN(),
                model: Q,
                toolChoice: void 0,
                agents: [],
                isNonInteractiveSession: !1,
                hasAppendSystemPrompt: !1,
                querySource: "agent_creation",
                mcpTools: []
            }
        })).message.content.filter((D) => D.type === "text").map((D) => D.text).join(`
`),
        H;
    try {
        H = JSON.parse(V.trim())
    } catch {
        let D = V.match(/\{[\s\S]*\}/);
        if (!D) throw Error("No JSON object found in response");
        H = JSON.parse(D[0])
    }
    if (!H.identifier || !H.whenToUse || !H.systemPrompt) throw Error("Invalid agent configuration generated");
    return n("tengu_agent_definition_generated", {
        agent_identifier: H.identifier
    }), {
        identifier: H.identifier,
        whenToUse: H.whenToUse,
        systemPrompt: H.systemPrompt
    }
}
