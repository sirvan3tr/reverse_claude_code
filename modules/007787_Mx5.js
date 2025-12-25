async function Mx5(A, Q) {
    if ((await Q.getAppState()).toolPermissionContext.mode !== "plan") return [];
    if (A && A.length > 0) {
        let {
            turnCount: X,
            foundPlanModeAttachment: I
        } = Ox5(A);
        if (I && X < Ux5.TURNS_BETWEEN_ATTACHMENTS) return []
    }
    let Z = rC(Q.agentId),
        Y = Jz(Q.agentId),
        J = [];
    if (GP0() && Y !== null) J.push({
        type: "plan_mode_reentry",
        planFilePath: Z
    }), df(!1);
    return J.push({
        type: "plan_mode",
        isSubAgent: !!Q.agentId,
        planFilePath: Z,
        planExists: Y !== null
    }), J
}
