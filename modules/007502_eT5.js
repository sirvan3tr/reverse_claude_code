function eT5(A) {
    let Q = [],
        B = [];
    for (let G of A) {
        let Z = G.message.content;
        if (typeof Z === "string") {
            let Y = QV0(Z);
            if (Y) B.push(Y);
            else Q.push(`[USER]
${Z}`)
        } else if (Array.isArray(Z)) {
            for (let Y of Z)
                if (Y.type === "text") {
                    let J = QV0(Y.text);
                    if (J) B.push(J);
                    else Q.push(`[USER]
${Y.text}`)
                } else if (Y.type === "tool_result") {
                let J = typeof Y.content === "string" ? Y.content : JSON.stringify(Y.content),
                    X = QV0(J);
                if (X) B.push(X);
                else Q.push(`[TOOL RESULT: ${Y.tool_use_id}]
${J}`)
            }
        }
    }
    return {
        contextParts: Q,
        systemReminders: B
    }
}

