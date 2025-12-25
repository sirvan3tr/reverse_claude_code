async function nmB(A) {
    if (A.startsWith("<local-command-stdout>")) return;
    let Q = "{";
    try {
        let B = await jK({
                systemPrompt: ["Analyze if this message indicates a new conversation topic. If it does, extract a 2-3 word title that captures the new topic. Format your response as a JSON object with two fields: 'isNewTopic' (boolean) and 'title' (string, or null if isNewTopic is false). Only include these fields, no other text. ONLY generate the JSON object, no other text (eg. no markdown)."],
                userPrompt: A,
                assistantPrompt: Q,
                signal: new AbortController().signal,
                options: {
                    querySource: "terminal_update_title",
                    agents: [],
                    isNonInteractiveSession: !1,
                    hasAppendSystemPrompt: !1,
                    mcpTools: []
                }
            }),
            G = Q + B.message.content.filter((Y) => Y.type === "text").map((Y) => Y.text).join(""),
            Z = R5(G);
        if (Z && typeof Z === "object" && "isNewTopic" in Z && "title" in Z) {
            if (Z.isNewTopic && Z.title) n00(Z.title)
        }
    } catch (B) {
        t(B)
    }
}

