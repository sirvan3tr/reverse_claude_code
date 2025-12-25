function rs5(A, Q) {
    let B = null;
    for (let G of Q) {
        if (G.type !== "assistant" || !Array.isArray(G.message.content)) continue;
        for (let Z of G.message.content)
            if (Z.type === "tool_use" && Z.id === A) B = Z
    }
    return B
}

