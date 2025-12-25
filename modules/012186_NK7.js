async function NK7(A, Q) {
    let B = !mt();
    if (Q.continue) try {
        n("tengu_continue_print", {});
        let G = await vo(void 0, void 0);
        if (G) {
            if (!Q.forkSession) {
                if (G.sessionId) {
                    if (gq(tN(G.sessionId)), B) await MR()
                }
            }
            return iD9(G.fileHistorySnapshots, A), G.messages
        }
    } catch (G) {
        return t(G instanceof Error ? G : Error(String(G))), c6(1), []
    }
    if (Q.teleport) try {
        if (n("tengu_teleport_print", {}), typeof Q.teleport !== "string") throw Error("No session ID provided for teleport");
        await $J1();
        let G = await Er(Q.teleport),
            {
                branchError: Z
            } = await HHA(G.branch);
        return VHA(G.log, Z)
    } catch (G) {
        return t(G instanceof Error ? G : Error(String(G))), c6(1), []
    }
    if (Q.resume) try {
        n("tengu_resume_print", {});
        let G = mD9(typeof Q.resume === "string" ? Q.resume : "");
        if (!G) {
            if (process.stderr.write(`Error: --resume requires a valid session ID when used with --print
`), process.stderr.write(`Usage: claude -p --resume <session-id>
`), typeof Q.resume === "string") process.stderr.write(`Session IDs must be in UUID format (e.g., 550e8400-e29b-41d4-a716-446655440000)
`), process.stderr.write(`Provided value "${Q.resume}" is not a valid UUID
`);
            return c6(1), []
        }
        if (G.isUrl && G.ingressUrl) await K12(G.sessionId, G.ingressUrl);
        let Z = await vo(G.sessionId, G.jsonlFile || void 0);
        if (!Z)
            if (G.isUrl) return await KL("startup");
            else return process.stderr.write(`No conversation found with session ID: ${G.sessionId}
`), c6(1), [];
        if (Q.resumeSessionAt) {
            let Y = Z.messages.findIndex((J) => J.uuid === Q.resumeSessionAt);
            if (Y < 0) return process.stderr.write(`No message found with message.uuid of: ${Q.resumeSessionAt}
`), c6(1), [];
            Z.messages = Y >= 0 ? Z.messages.slice(0, Y + 1) : []
        }
        if (!Q.forkSession && Z.sessionId) {
            if (gq(tN(Z.sessionId)), B) await MR()
        }
        return iD9(Z.fileHistorySnapshots, A), Z.messages
    } catch (G) {
        return t(G instanceof Error ? G : Error(String(G))), process.stderr.write(`Failed to resume session with --print mode
`), c6(1), []
    }
    return await KL("startup")
}

