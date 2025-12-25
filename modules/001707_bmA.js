function bmA(A, Q) {
    if (!A) return;
    let B = A;
    for (let G of Q)
        if (typeof G === "string") {
            if (B.type !== "object" || !Array.isArray(B.children)) return;
            let Z = !1;
            for (let Y of B.children)
                if (Array.isArray(Y.children) && Y.children[0].value === G && Y.children.length === 2) {
                    B = Y.children[1], Z = !0;
                    break
                } if (!Z) return
        } else {
            let Z = G;
            if (B.type !== "array" || Z < 0 || !Array.isArray(B.children) || Z >= B.children.length) return;
            B = B.children[Z]
        } return B
}

