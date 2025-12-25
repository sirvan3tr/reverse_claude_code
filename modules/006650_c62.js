function c62(A, Q, B, G) {
    let Z = [],
        Y = jA();

    function J(X, I = []) {
        try {
            let W = Y.readdirSync(X);
            for (let K of W) {
                let V = L65(X, K.name);
                if (K.isDirectory()) J(V, [...I, K.name]);
                else if (K.isFile() && K.name.endsWith(".md")) {
                    let H = l62(V, Q, I, B, G);
                    if (H) Z.push(H)
                }
            }
        } catch (W) {
            k(`Failed to scan agents directory ${X}: ${W}`, {
                level: "error"
            })
        }
    }
    return J(A), Z
}

