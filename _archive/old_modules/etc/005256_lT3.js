function lT3(A) {
    return A.map((Q) => {
        if (!Array.isArray(Q.content)) return Q;
        let B = Q.content.map((G) => {
            if (G.type === "tool_use") {
                let Z = G;
                return {
                    type: "tool_use",
                    id: Z.id,
                    name: Z.name,
                    input: Z.input
                }
            }
            if (G.type === "tool_result") {
                let Z = G;
                if (Array.isArray(Z.content)) {
                    let Y = Z.content.filter((J) => !Ya(J));
                    if (Y.length === 0) return {
                        ...Z,
                        content: [{
                            type: "text",
                            text: "[tool references]"
                        }]
                    };
                    if (Y.length !== Z.content.length) return {
                        ...Z,
                        content: Y
                    }
                }
            }
            return G
        });
        return {
            ...Q,
            content: B
        }
    })
}
