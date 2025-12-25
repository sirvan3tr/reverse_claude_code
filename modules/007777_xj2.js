async function xj2() {
    let A = [],
        Q = Kd.size;
    k(`Hooks: Found ${Q} total hooks in registry`);
    let B = [];
    for (let G of Kd.values()) {
        if (k(`Hooks: Checking hook ${G.processId} (${G.hookName}) - attachmentSent: ${G.responseAttachmentSent}, stdout length: ${G.stdout.length}`), !G.shellCommand) {
            k(`Hooks: Hook ${G.processId} has no shell command, removing from registry`), B.push(G.processId);
            continue
        }
        if (k(`Hooks: Hook shell status ${G.shellCommand.status}`), G.shellCommand.status === "killed") {
            k(`Hooks: Hook ${G.processId} is ${G.shellCommand.status}, removing from registry`), B.push(G.processId);
            continue
        }
        if (G.shellCommand.status !== "completed") continue;
        if (G.responseAttachmentSent || !G.stdout.trim()) {
            k(`Hooks: Skipping hook ${G.processId} - already delivered/sent or no stdout`), B.push(G.processId);
            continue
        }
        let Z = G.stdout.split(`
`);
        k(`Hooks: Processing ${Z.length} lines of stdout for ${G.processId}`);
        let J = (await G.shellCommand.result).code,
            X = {};
        for (let I of Z)
            if (I.trim().startsWith("{")) {
                k(`Hooks: Found JSON line: ${I.trim().substring(0,100)}...`);
                try {
                    let W = JSON.parse(I.trim());
                    if (!("async" in W)) {
                        k(`Hooks: Found sync response from ${G.processId}: ${JSON.stringify(W)}`), X = W;
                        break
                    }
                } catch {
                    k(`Hooks: Failed to parse JSON from ${G.processId}: ${I.trim()}`)
                }
            } if (A.push({
                processId: G.processId,
                response: X,
                hookName: G.hookName,
                hookEvent: G.hookEvent,
                toolName: G.toolName,
                stdout: G.stdout,
                stderr: G.stderr,
                exitCode: J
            }), G.responseAttachmentSent = !0, Kd.delete(G.processId), G.hookEvent === "SessionStart") k(`Invalidating session env cache after SessionStart hook ${G.processId} completed`), pYB()
    }
    for (let G of B) Kd.delete(G);
    return k(`Hooks: checkForNewResponses returning ${A.length} responses`), A
}

