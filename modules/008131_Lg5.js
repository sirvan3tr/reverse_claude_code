async function Lg5(A) {
    let Q = await Vd(A),
        B = {
            totalTokens: 0,
            toolCallTokens: 0,
            toolResultTokens: 0,
            attachmentTokens: 0,
            assistantMessageTokens: 0,
            userMessageTokens: 0,
            toolCallsByType: new Map,
            toolResultsByType: new Map,
            attachmentsByType: new Map
        },
        G = await RyA(GJ(Q.messages).map((Z) => {
            if (Z.type === "assistant") return {
                role: "assistant",
                content: Z.message.content
            };
            return Z.message
        }), []);
    return B.totalTokens = G ?? 0, B
}
