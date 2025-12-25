var l69 = O(() => {
    e2();
    c1();
    wm();
    v51();
    c69 = W0(async (A) => {
        try {
            return (await Fd("output-styles", A)).map(({
                filePath: G,
                frontmatter: Z,
                content: Y,
                source: J
            }) => {
                try {
                    let I = i27(G).replace(/\.md$/, ""),
                        W = Z.name || I,
                        K = Z.description || Um(Y, `Custom ${I} output style`),
                        V = Z["keep-coding-instructions"],
                        H = V === "true" ? !0 : V === "false" ? !1 : void 0;
                    return {
                        name: W,
                        description: K,
                        prompt: Y.trim(),
                        source: J,
                        keepCodingInstructions: H
                    }
                } catch (X) {
                    return t(X instanceof Error ? X : Error(String(X))), null
                }
            }).filter((G) => G !== null)
        } catch (Q) {
            return t(Q instanceof Error ? Q : Error(String(Q))), []
        }
    })
});
