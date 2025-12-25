function r17(A) {
    let Q = 0;
    for (let B of A)
        if (B.type === "user") {
            if (B.imagePasteIds) {
                for (let G of B.imagePasteIds)
                    if (G > Q) Q = G
            }
            if (Array.isArray(B.message.content)) {
                for (let G of B.message.content)
                    if (G.type === "text") {
                        let Z = XA1(G.text);
                        for (let Y of Z)
                            if (Y.id > Q) Q = Y.id
                    }
            }
        } return Q + 1
}
