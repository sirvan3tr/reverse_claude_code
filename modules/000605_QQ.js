function QQ(A, Q) {
    k(`MCP server "${A}": ${Q}`);
    try {
        let B = CE1(Mx.mcpLogs(A), $E1 + ".jsonl"),
            G = {
                debug: Q,
                timestamp: new Date().toISOString(),
                sessionId: h0(),
                cwd: jA().cwd()
            };
        UE1(B).write(G)
    } catch {}
}

