function cY7(A, Q = !1, B) {
    if (Q)
        if (typeof A.message.content === "string") return {
            role: "assistant",
            content: [{
                type: "text",
                text: A.message.content,
                ...B ? {
                    cache_control: WfA()
                } : {}
            }]
        };
        else return {
            role: "assistant",
            content: A.message.content.map((G, Z) => ({
                ...G,
                ...Z === A.message.content.length - 1 && G.type !== "thinking" && G.type !== "redacted_thinking" ? B ? {
                    cache_control: WfA()
                } : {} : {}
            }))
        };
    return {
        role: "assistant",
        content: A.message.content
    }
}
