function vH1(A, Q, B) {
    let G = nQ();
    if (!Q || !A.projectPath || A.projectPath === G) return {
        isCrossProject: !1
    };
    {
        let X = rJ(A);
        return {
            isCrossProject: !0,
            isSameRepoWorktree: !1,
            command: `cd ${t6([A.projectPath])} && claude --resume ${X}`,
            projectPath: A.projectPath
        }
    }
    if (B.some((X) => A.projectPath === X || A.projectPath.startsWith(X + "/"))) return {
        isCrossProject: !0,
        isSameRepoWorktree: !0,
        projectPath: A.projectPath
    };
    let Y = rJ(A);
    return {
        isCrossProject: !0,
        isSameRepoWorktree: !1,
        command: `cd ${t6([A.projectPath])} && claude --resume ${Y}`,
        projectPath: A.projectPath
    }
}
