async function f17() {
    if (DQ.platform === "win32") return [];
    if (!await gN()) return [];
    try {
        let A = "",
            {
                stdout: Q
            } = await g6("git", ["config", "user.email"], {
                cwd: t1()
            }),
            B = "";
        if (Q.trim()) {
            let {
                stdout: J
            } = await g6("git", ["log", "-n", "1000", "--pretty=format:", "--name-only", "--diff-filter=M", `--author=${Q.trim()}`], {
                cwd: t1()
            }), X = J.split(`
`).filter((I) => I.trim());
            B = os2(X)
        }
        if (A = `Files modified by user:
` + B, B.split(`
`).length < 10) {
            let {
                stdout: J
            } = await g6("git", ["log", "-n", "1000", "--pretty=format:", "--name-only", "--diff-filter=M"], {
                cwd: t1()
            }), X = J.split(`
`).filter((W) => W.trim()), I = os2(X);
            A += `

Files modified by other users:
` + I
        }
        let Z = (await jK({
            systemPrompt: ["You are an expert at analyzing git history. Given a list of files and their modification counts, return exactly five filenames that are frequently modified and represent core application logic (not auto-generated files, dependencies, or configuration). Make sure filenames are diverse, not all in the same folder, and are a mix of user and other users. Return only the filenames' basenames (without the path) separated by newlines with no explanation."],
            userPrompt: A,
            signal: new AbortController().signal,
            options: {
                querySource: "example_commands_frequently_modified",
                agents: [],
                isNonInteractiveSession: !1,
                hasAppendSystemPrompt: !1,
                mcpTools: []
            }
        })).message.content[0];
        if (!Z || Z.type !== "text") return [];
        let Y = Z.text.trim().split(`
`).map((J) => J.trim()).filter((J) => /^\S+\.\w+$/.test(J));
        if (Y.length < 5) return [];
        return Y
    } catch (A) {
        return t(A), []
    }
}
