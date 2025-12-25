async function xe3() {
    let A = Se3();
    if (A) return A;
    let {
        min: Q,
        max: B
    } = Pe3, G = B - Q + 1, Z = Math.min(G, 100);
    for (let Y = 0; Y < Z; Y++) {
        let J = Q + Math.floor(Math.random() * G);
        try {
            return await new Promise((X, I) => {
                let W = k50();
                W.once("error", I), W.listen(J, () => {
                    W.close(() => X())
                })
            }), J
        } catch {
            continue
        }
    }
    try {
        return await new Promise((Y, J) => {
            let X = k50();
            X.once("error", J), X.listen(f50, () => {
                X.close(() => Y())
            })
        }), f50
    } catch {
        throw Error("No available ports for OAuth redirect")
    }
}

