function s27(A) {
    let Q = A.message.content;
    if (!Array.isArray(Q)) return A;
    if (!Q.some((G) => G.type === "tool_result" && Array.isArray(G.content) && G.content.some(Ya))) return A;
    return {
        ...A,
        message: {
            ...A.message,
            content: Q.map((G) => {
                if (G.type !== "tool_result" || !Array.isArray(G.content)) return G;
                let Z = G.content.filter((Y) => !Ya(Y));
                if (Z.length === 0) return {
                    ...G,
                    content: [{
                        type: "text",
                        text: "[Tool references removed - tool search not enabled]"
                    }]
                };
                return {
                    ...G,
                    content: Z
                }
            })
        }
    }
}

