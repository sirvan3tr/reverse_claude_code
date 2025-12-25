async function mq0(A) {
    let Q = r9(),
        B = setTimeout(() => Q.abort(), 3000);
    try {
        if (!dq0(A)) return [];
        let Z = F0(process.env.CLAUDE_CODE_USE_NATIVE_FILE_SEARCH) ? await l27(A, Q.signal) : await xx(["--files", "--hidden", "--follow", "--no-ignore", "--glob", "*.md"], A, Q.signal);
        return (await Promise.all(Z.map(async (J) => {
            try {
                let X = await u27(J, {
                        encoding: "utf-8"
                    }),
                    {
                        frontmatter: I,
                        content: W
                    } = NV(X);
                return {
                    filePath: J,
                    frontmatter: I,
                    content: W
                }
            } catch (X) {
                let I = X instanceof Error ? X.message : String(X);
                return k(`Failed to read/parse markdown file:  ${J}: ${I}`), null
            }
        }))).filter((J) => J !== null)
    } finally {
        clearTimeout(B)
    }
}
