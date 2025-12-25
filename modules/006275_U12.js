async function U12(A) {
    try {
        let Q = h0(),
            B = HWA(Q),
            {
                messages: G
            } = await Jm(B),
            Z = null;
        for (let Y of G.values())
            if (Y.type === "assistant") {
                let J = Y.message.content;
                if (Array.isArray(J)) {
                    for (let X of J)
                        if (X.type === "tool_use" && X.id === A) {
                            Z = Y;
                            break
                        }
                }
            } else if (Y.type === "user") {
            let J = Y.message.content;
            if (Array.isArray(J)) {
                for (let X of J)
                    if (X.type === "tool_result" && X.tool_use_id === A) return null
            }
        }
        return Z
    } catch {
        return null
    }
}

