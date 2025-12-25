function Mi1() {
    let A = jA().existsSync(KB3(t1(), "CLAUDE.md")),
        Q = dDB(t1());
    return [{
        key: "workspace",
        text: "Ask Claude to create a new app or clone a repository",
        isComplete: !1,
        isCompletable: !0,
        isEnabled: Q
    }, {
        key: "claudemd",
        text: "Run /init to create a CLAUDE.md file with instructions for Claude",
        isComplete: A,
        isCompletable: !0,
        isEnabled: !Q
    }]
}

