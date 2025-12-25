var IS = O(() => {
    c1();
    zz();
    e2();
    NK();
    u6();
    DF0 = W0(async () => {
        if (!await gN()) return null;
        try {
            let [A, Q, B, G] = await Promise.all([WQ("git", ["branch", "--show-current"], {
                preserveOutputOnError: !1
            }).then(({
                stdout: Y
            }) => Y.trim()), WQ("git", ["rev-parse", "--abbrev-ref", "origin/HEAD"], {
                preserveOutputOnError: !1
            }).then(({
                stdout: Y
            }) => Y.replace("origin/", "").trim()), WQ("git", ["status", "--short"], {
                preserveOutputOnError: !1
            }).then(({
                stdout: Y
            }) => Y.trim()), WQ("git", ["log", "--oneline", "-n", "5"], {
                preserveOutputOnError: !1
            }).then(({
                stdout: Y
            }) => Y.trim())]), Z = B.length > jy2 ? B.substring(0, jy2) + `
... (truncated because it exceeds 40k characters. If you need more information, run "git status" using BashTool)` : B;
            return `This is the git status at the start of the conversation. Note that this status is a snapshot in time, and will not update during the conversation.
Current branch: ${A}

Main branch (you will usually use this for PRs): ${Q}

Status:
${Z||"(clean)"}

Recent commits:
${G}`
        } catch (A) {
            return t(A instanceof Error ? A : Error(String(A))), null
        }
    }), kV = W0(async () => {
        let A = await DF0();
        return {
            ...A ? {
                gitStatus: A
            } : {}
        }
    }), lK = W0(async () => {
        let Q = process.env.CLAUDE_CODE_DISABLE_CLAUDE_MDS ? null : JJ0();
        return {
            ...Q ? {
                claudeMd: Q
            } : {}
        }
    })
});
