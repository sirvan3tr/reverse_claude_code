function OI5(A, Q) {
    let B = new Set,
        Z = new q$({
            gfm: !1
        }).lex(A);

    function Y(J) {
        for (let X of J) {
            if (X.type === "code" || X.type === "codespan") continue;
            if (X.type === "text") {
                let I = X.text || "",
                    W = /(?:^|\s)@((?:[^\s\\]|\\ )+)/g,
                    K;
                while ((K = W.exec(I)) !== null) {
                    let V = K[1];
                    if (!V) continue;
                    if (V = V.replace(/\\ /g, " "), V) {
                        if (V.startsWith("./") || V.startsWith("~/") || V.startsWith("/") && V !== "/" || !V.startsWith("@") && !V.match(/^[#%^&*()]+/) && V.match(/^[a-zA-Z0-9._-]/)) {
                            let D = q4(V, QG1(Q));
                            B.add(D)
                        }
                    }
                }
            }
            if (X.tokens) Y(X.tokens);
            if (X.items) Y(X.items)
        }
    }
    return Y(Z), [...B]
}

