function Lw0(A, Q, B) {
    let G = 0;
    for (let Z of A) {
        if (!Z) continue;
        if (Z.type === "assistant" && Array.isArray(Z.message.content)) {
            if (Z.message.content.some((J) => J.type === "tool_use" && J.name === Q)) {
                if (G++, B && G >= B) return G
            }
        }
    }
    return G
}

