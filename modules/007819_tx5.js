async function tx5() {
    let A = await xj2();
    if (A.length === 0) return [];
    k(`Hooks: getAsyncHookResponseAttachments found ${A.length} responses`);
    let Q = A.map(({
        processId: B,
        response: G,
        hookName: Z,
        hookEvent: Y,
        toolName: J,
        stdout: X,
        stderr: I,
        exitCode: W
    }) => {
        return k(`Hooks: Creating attachment for ${B} (${Z}): ${JSON.stringify(G)}`), {
            type: "async_hook_response",
            processId: B,
            hookName: Z,
            hookEvent: Y,
            toolName: J,
            response: G,
            stdout: X,
            stderr: I,
            exitCode: W
        }
    });
    if (A.length > 0) {
        let B = A.map((G) => G.processId);
        yj2(B), k(`Hooks: Removed ${B.length} delivered hooks from registry`)
    }
    return k(`Hooks: getAsyncHookResponseAttachments found ${Q.length} attachments`), Q
}

