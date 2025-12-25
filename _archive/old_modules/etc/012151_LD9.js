function LD9() {
    let A = dG(),
        Q = A.enableAllProjectMcpServers !== void 0,
        B = A.enabledMcpjsonServers && A.enabledMcpjsonServers.length > 0,
        G = A.disabledMcpjsonServers && A.disabledMcpjsonServers.length > 0;
    if (!Q && !B && !G) return;
    try {
        let Z = gB("localSettings") || {},
            Y = {},
            J = [];
        if (Q && Z.enableAllProjectMcpServers === void 0) Y.enableAllProjectMcpServers = A.enableAllProjectMcpServers, J.push("enableAllProjectMcpServers");
        else if (Q) J.push("enableAllProjectMcpServers");
        if (B && A.enabledMcpjsonServers) {
            let X = Z.enabledMcpjsonServers || [];
            Y.enabledMcpjsonServers = [...new Set([...X, ...A.enabledMcpjsonServers])], J.push("enabledMcpjsonServers")
        }
        if (G && A.disabledMcpjsonServers) {
            let X = Z.disabledMcpjsonServers || [];
            Y.disabledMcpjsonServers = [...new Set([...X, ...A.disabledMcpjsonServers])], J.push("disabledMcpjsonServers")
        }
        if (Object.keys(Y).length > 0) nB("localSettings", Y);
        if (J.includes("enableAllProjectMcpServers") || J.includes("enabledMcpjsonServers") || J.includes("disabledMcpjsonServers")) hZ((X) => {
            let {
                enableAllProjectMcpServers: I,
                enabledMcpjsonServers: W,
                disabledMcpjsonServers: K,
                ...V
            } = X;
            return V
        });
        n("tengu_migrate_mcp_approval_fields_success", {
            migratedCount: J.length
        })
    } catch {
        n("tengu_migrate_mcp_approval_fields_error", {})
    }
}
