async function d62(A, Q, B, G, Z, Y) {
    let J = jA(),
        X = [];
    try {
        if (!J.existsSync(A)) return [];
        let I = QKA(A, "SKILL.md");
        if (J.existsSync(I)) {
            if (Ex(J, I, Y)) return X;
            try {
                let K = J.readFileSync(I, {
                        encoding: "utf-8"
                    }),
                    {
                        frontmatter: V,
                        content: H
                    } = NV(K),
                    D = `${Q}:${BKA(A)}`,
                    F = {
                        filePath: I,
                        baseDir: Ko(I),
                        frontmatter: V,
                        content: H
                    },
                    E = CPA(D, F, B, G, Z, !0, {
                        isSkillMode: !0
                    });
                if (E) X.push(E)
            } catch (K) {
                k(`Failed to load skill from ${I}: ${K}`, {
                    level: "error"
                })
            }
            return X
        }
        let W = J.readdirSync(A);
        for (let K of W) {
            if (!K.isDirectory() && !K.isSymbolicLink()) continue;
            let V = QKA(A, K.name),
                H = QKA(V, "SKILL.md");
            if (J.existsSync(H)) {
                if (Ex(J, H, Y)) continue;
                try {
                    let D = J.readFileSync(H, {
                            encoding: "utf-8"
                        }),
                        {
                            frontmatter: F,
                            content: E
                        } = NV(D),
                        z = `${Q}:${K.name}`,
                        $ = {
                            filePath: H,
                            baseDir: Ko(H),
                            frontmatter: F,
                            content: E
                        },
                        L = CPA(z, $, B, G, Z, !0, {
                            isSkillMode: !0
                        });
                    if (L) X.push(L)
                } catch (D) {
                    k(`Failed to load skill from ${H}: ${D}`, {
                        level: "error"
                    })
                }
            }
        }
    } catch (I) {
        k(`Failed to load skills from directory ${A}: ${I}`, {
            level: "error"
        })
    }
    return X
}

