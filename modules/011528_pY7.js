function pY7(A, Q = !1, B) {
    if (Q)
        if (typeof A.message.content === "string") return {
            role: "user",
            content: [{
                type: "text",
                text: A.message.content,
                ...B ? {
                    cache_control: WfA()
                } : {}
            }]
        };
        else return {
            role: "user",
            content: A.message.content.map((G, Z) => ({
                ...G,
                ...Z === A.message.content.length - 1 ? B ? {
                    cache_control: WfA()
                } : {} : {}
            }))
        };
    return {
        role: "user",
        content: A.message.content
    }
}

