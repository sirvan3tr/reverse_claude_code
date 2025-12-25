function aV9(A) {
    let Q = [];
    for (let B of A)
        if (B.type === "user" && B.message?.content) {
            let G = "";
            if (typeof B.message.content === "string") G = B.message.content;
            else if (Array.isArray(B.message.content)) {
                for (let Z of B.message.content)
                    if (Z.type === "text") G += Z.text + " "
            }
            if (G.trim()) Q.push(G.trim().slice(0, FW7))
        } return Q
}

