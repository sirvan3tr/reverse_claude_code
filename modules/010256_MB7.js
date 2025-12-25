function MB7(A, Q) {
    let B = [...A].reverse().find((G) => {
        let Z = G.data.message;
        return Z.type === "user" && Z.message.content.some((Y) => Y.type === "tool_result")
    });
    if (B?.data.message.type === "user") {
        let G = B.data.message.message.content.find((Z) => Z.type === "tool_result");
        if (G?.type === "tool_result") {
            let Z = G.tool_use_id,
                Y = A.find((J) => {
                    let X = J.data.message;
                    return X.type === "assistant" && X.message.content.some((I) => I.type === "tool_use" && I.id === Z)
                });
            if (Y?.data.message.type === "assistant") {
                let J = Y.data.message.message.content.find((X) => X.type === "tool_use" && X.id === Z);
                if (J?.type === "tool_use") {
                    let X = Q.find((V) => V.name === J.name);
                    if (!X) return J.name;
                    let I = J.input,
                        W = X.inputSchema.safeParse(I),
                        K = X.userFacingName(W.success ? W.data : void 0);
                    if (X.getToolUseSummary) {
                        let V = X.getToolUseSummary(W.success ? W.data : void 0);
                        if (V) return `${K}: ${V}`
                    }
                    return K
                }
            }
        }
    }
    return null
}
