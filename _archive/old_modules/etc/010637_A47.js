function A47(A) {
    let Q = [];
    for (let B of A) {
        if (B.type !== "user") continue;
        let G = B.message.content;
        if (!Array.isArray(G)) continue;
        for (let Z of G) {
            if (Z.type !== "tool_result") continue;
            let Y = Z.content;
            if (typeof Y === "string") try {
                let J = JSON.parse(Y);
                if (J && typeof J.agentId === "string") Q.push(Y$(J.agentId))
            } catch {} else if (Array.isArray(Y)) {
                for (let J of Y)
                    if (J.type === "text" && typeof J.text === "string") try {
                        let X = JSON.parse(J.text);
                        if (X && typeof X.agentId === "string") Q.push(Y$(X.agentId))
                    } catch {}
            }
        }
    }
    return [...new Set(Q)]
}
