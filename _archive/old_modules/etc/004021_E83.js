async function E83(A, Q = A.messages.at(-1)) {
    if (!Q || Q.role !== "assistant" || !Q.content || typeof Q.content === "string") return null;
    let B = Q.content.filter((Z) => Z.type === "tool_use");
    if (B.length === 0) return null;
    return {
        role: "user",
        content: await Promise.all(B.map(async (Z) => {
            let Y = A.tools.find((J) => J.name === Z.name);
            if (!Y || !("run" in Y)) return {
                type: "tool_result",
                tool_use_id: Z.id,
                content: `Error: Tool '${Z.name}' not found`,
                is_error: !0
            };
            try {
                let J = Z.input;
                if ("parse" in Y && Y.parse) J = Y.parse(J);
                let X = await Y.run(J);
                return {
                    type: "tool_result",
                    tool_use_id: Z.id,
                    content: X
                }
            } catch (J) {
                return {
                    type: "tool_result",
                    tool_use_id: Z.id,
                    content: `Error: ${J instanceof Error?J.message:String(J)}`,
                    is_error: !0
                }
            }
        }))
    }
}
