function yF0(A) {
    let Q = new Set;
    for (let B of A)
        if (B?.type === "user") {
            let Z = B.message.content;
            if (Array.isArray(Z)) {
                for (let Y of Z)
                    if (Y.type === "tool_result" && Y.tool_use_id) Q.add(Y.tool_use_id)
            }
        } return A.filter((B) => {
        if (B?.type === "assistant") {
            let Z = B.message.content;
            if (Array.isArray(Z)) return !Z.some((J) => J.type === "tool_use" && J.id && !Q.has(J.id))
        }
        return !0
    })
}
