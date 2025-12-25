function d7(A) {
    return A.map((Q) => {
        if (typeof Q.message.content === "string") return {
            ...Q,
            message: {
                ...Q.message,
                content: cb(Q.message.content)
            }
        };
        else if (Array.isArray(Q.message.content)) {
            let B = Q.message.content.map((G) => {
                if (G.type === "text") return {
                    ...G,
                    text: cb(G.text)
                };
                return G
            });
            return {
                ...Q,
                message: {
                    ...Q.message,
                    content: B
                }
            }
        }
        return Q
    })
}

