function pY(A, Q) {
    if (k(`MCP server "${A}" ${Q}`, {
            level: "error"
        }), (zQ() || {}).cleanupPeriodDays === 0) return;
    try {
        let G = CE1(Mx.mcpLogs(A), $E1 + ".jsonl"),
            Y = {
                error: Q instanceof Error ? Q.stack || Q.message : String(Q),
                timestamp: new Date().toISOString(),
                sessionId: h0(),
                cwd: jA().cwd()
            };
        UE1(G).write(Y)
    } catch {}
}

