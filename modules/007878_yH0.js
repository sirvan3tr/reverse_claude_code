function yH0(A) {
    let Q = 0;
    for (let B of A) {
        if (B.type !== "user" && B.type !== "assistant") continue;
        if (!Array.isArray(B.message.content)) continue;
        for (let G of B.message.content)
            if (G.type === "text") Q += iG(G.text);
            else if (G.type === "tool_result") Q += FT2(G);
        else if (G.type === "image") Q += DT2;
        else Q += iG(JSON.stringify(G))
    }
    return Math.ceil(Q * 1.3333333333333333)
}

