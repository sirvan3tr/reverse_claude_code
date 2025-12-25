function mT3(A, Q) {
    return A.map((B) => {
        if (typeof B === "string") return Q(B);
        return B.map((G) => {
            switch (G.type) {
                case "tool_result":
                    if (typeof G.content === "string") return {
                        ...G,
                        content: Q(G.content)
                    };
                    if (Array.isArray(G.content)) return {
                        ...G,
                        content: G.content.map((Z) => {
                            switch (Z.type) {
                                case "text":
                                    return {
                                        ...Z, text: Q(Z.text)
                                    };
                                case "image":
                                    return Z;
                                default:
                                    return
                            }
                        })
                    };
                    return G;
                case "text":
                    return {
                        ...G, text: Q(G.text)
                    };
                case "tool_use":
                    return {
                        ...G, input: G91(G.input, Q)
                    };
                case "image":
                    return G;
                default:
                    return
            }
        })
    })
}

