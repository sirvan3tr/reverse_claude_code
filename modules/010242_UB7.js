function UB7(A, Q) {
    let B = A.data.message;
    if (B.type === "assistant") return CkA(B.message.content[0], Q);
    if (B.type === "user") {
        let G = B.message.content[0];
        if (G?.type === "tool_result") {
            let Z = G.tool_use_id;
            for (let Y of A.data.normalizedMessages)
                if (Y.type === "assistant") {
                    let J = Y.message.content.find((X) => X.type === "tool_use" && X.id === Z);
                    if (J) return CkA(J, Q)
                }
        }
    }
    return null
}

