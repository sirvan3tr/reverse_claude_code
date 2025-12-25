async function _x5(A) {
    let Q = await A.getAppState();
    if (Q.toolPermissionContext.mode !== "delegate") return [];
    if (!Q.teamContext) return [];
    let Z = `${process.env.HOME||process.env.USERPROFILE||"."}/.claude/tasks/${Q.teamContext.teamName}/`;
    return [{
        type: "delegate_mode",
        teamName: Q.teamContext.teamName,
        taskListPath: Z
    }]
}

