function p51(A) {
    let Q = zQ(),
        B = B7(A);
    if (Q?.disabledMcpjsonServers?.some((G) => B7(G) === B)) return "rejected";
    if (Q?.enabledMcpjsonServers?.some((G) => B7(G) === B) || Q?.enableAllProjectMcpServers) return "approved";
    if (b1().bypassPermissionsModeAccepted && UV("projectSettings")) return "approved";
    if (q9() && UV("projectSettings")) return "approved";
    return "pending"
}

