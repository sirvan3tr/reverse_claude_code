function q65(A, Q, B) {
    let G = [],
        Z = jA();

    function Y(J) {
        try {
            let X = Z.readdirSync(J);
            if (X.some((W) => W.isFile() && x51(W.name))) {
                for (let W of X)
                    if (W.isFile() && W.name.toLowerCase().endsWith(".md")) {
                        let K = QKA(J, W.name);
                        if (Ex(Z, K, B)) continue;
                        let V = Z.readFileSync(K, {
                                encoding: "utf-8"
                            }),
                            {
                                frontmatter: H,
                                content: D
                            } = NV(V);
                        G.push({
                            filePath: K,
                            baseDir: Q,
                            frontmatter: H,
                            content: D
                        })
                    } return
            }
            for (let W of X) {
                let K = QKA(J, W.name);
                if (W.isDirectory()) Y(K);
                else if (W.isFile() && W.name.toLowerCase().endsWith(".md")) {
                    if (Ex(Z, K, B)) continue;
                    let V = Z.readFileSync(K, {
                            encoding: "utf-8"
                        }),
                        {
                            frontmatter: H,
                            content: D
                        } = NV(V);
                    G.push({
                        filePath: K,
                        baseDir: Q,
                        frontmatter: H,
                        content: D
                    })
                }
            }
        } catch (X) {
            k(`Failed to scan directory ${J}: ${X}`, {
                level: "error"
            })
        }
    }
    return Y(A), G
}

