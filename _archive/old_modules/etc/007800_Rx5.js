async function Rx5(A) {
    if (!ZP0()) return [];
    if ((await A.getAppState()).toolPermissionContext.mode === "plan") return op(!1), [];
    op(!1);
    let B = rC(A.agentId),
        G = Jz(A.agentId) !== null;
    return [{
        type: "plan_mode_exit",
        planFilePath: B,
        planExists: G
    }]
}
