function gY2(A, Q) {
    try {
        let B = jA();
        if (!B.existsSync(A) || !B.statSync(A).isFile()) return null;
        let G = B.readFileSync(A, {
                encoding: "utf-8"
            }),
            {
                content: Z,
                paths: Y
            } = LI5(G);
        return {
            path: A,
            type: Q,
            content: Z,
            globs: Y
        }
    } catch (B) {
        if (B instanceof Error && B.message.includes("EACCES")) n("tengu_claude_md_permission_error", {
            is_access_error: 1,
            has_home_dir: A.includes(vQ()) ? 1 : 0
        })
    }
    return null
}

