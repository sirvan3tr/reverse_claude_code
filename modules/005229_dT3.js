function dT3(A, Q, B) {
    return {
        uuid: `UUID-${B}`,
        requestId: "REQUEST_ID",
        timestamp: A.timestamp,
        message: {
            ...A.message,
            content: A.message.content.map((G) => {
                switch (G.type) {
                    case "text":
                        return {
                            ...G, text: Q(G.text), citations: G.citations || []
                        };
                    case "tool_use":
                        return {
                            ...G, input: G91(G.input, Q)
                        };
                    default:
                        return G
                }
            }).filter(Boolean)
        },
        type: "assistant"
    }
}

