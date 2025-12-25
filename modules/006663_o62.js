function o62(A, Q, B) {
    let G = [],
        Z = jA();

    function Y(J) {
        try {
            let X = Z.readdirSync(J);
            for (let I of X) {
                let W = j65(J, I.name);
                if (I.isDirectory()) Y(W);
                else if (I.isFile() && I.name.endsWith(".md")) {
                    let K = r62(W, Q, B);
                    if (K) G.push(K)
                }
            }
        } catch (X) {
            k(`Failed to scan output-styles directory ${J}: ${X}`, {
                level: "error"
            })
        }
    }
    return Y(A), G
}

