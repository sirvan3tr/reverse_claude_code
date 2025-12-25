function r62(A, Q, B) {
    let G = jA();
    if (Ex(G, A, B)) return null;
    try {
        let Z = G.readFileSync(A, {
                encoding: "utf-8"
            }),
            {
                frontmatter: Y,
                content: J
            } = NV(Z),
            X = T65(A, ".md"),
            I = Y.name || X,
            W = `${Q}:${I}`,
            K = Y.description || Um(J, `Output style from ${Q} plugin`);
        return {
            name: W,
            description: K,
            prompt: J.trim(),
            source: "plugin"
        }
    } catch (Z) {
        return k(`Failed to load output style from ${A}: ${Z}`, {
            level: "error"
        }), null
    }
}

