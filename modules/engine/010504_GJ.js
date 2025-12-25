function GJ(A, Q = []) {
    let B = new Set(Q.map((Y) => Y.name)),
        G = o27(A),
        Z = [];
    return G.filter((Y) => {
        if (Y.type === "progress" || Y.type === "system" || n27(Y)) return !1;
        return !0
    }).forEach((Y) => {
        switch (Y.type) {
            case "user": {
                let J = Y;
                if (!rv()) J = s27(Y);
                else J = r27(Y, B);
                let X = KC(Z);
                if (X?.type === "user") {
                    Z[Z.indexOf(X)] = Q97(X, J);
                    return
                }
                Z.push(J);
                return
            }
            case "assistant": {
                let J = rv(),
                    X = {
                        ...Y,
                        message: {
                            ...Y.message,
                            content: Y.message.content.map((I) => {
                                if (I.type === "tool_use") {
                                    let W = Q.find((V) => V.name === I.name),
                                        K = W ? ly2(W, I.input) : I.input;
                                    if (J) return {
                                        ...I,
                                        input: K
                                    };
                                    return {
                                        type: "tool_use",
                                        id: I.id,
                                        name: I.name,
                                        input: K
                                    }
                                }
                                return I
                            })
                        }
                    };
                for (let I = Z.length - 1; I >= 0; I--) {
                    let W = Z[I];
                    if (W.type !== "assistant" && !A97(W)) break;
                    if (W.type === "assistant") {
                        if (W.message.id === X.message.id) {
                            Z[I] = e27(W, X);
                            return
                        }
                        break
                    }
                }
                Z.push(X);
                return
            }
            case "attachment": {
                let J = X97(Y.attachment),
                    X = KC(Z);
                if (X?.type === "user") {
                    Z[Z.indexOf(X)] = J.reduce((I, W) => t27(I, W), X);
                    return
                }
                Z.push(...J);
                return
            }
        }
    }), W97(Z)
}

