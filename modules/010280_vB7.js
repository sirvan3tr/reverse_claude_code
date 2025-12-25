function vB7(A) {
    let Q = 0,
        B = GX(A);
    for (let G of B)
        if (G.type === "assistant") {
            for (let Z of G.message.content)
                if (Z.type === "tool_use") Q++
        } return Q
}

