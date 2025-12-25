async function nD9(A, Q, B, G, Z, Y, J, X) {
    if (MF0(), await rKA()) await gY9();
    if (_B.isSandboxingEnabled()) try {
        await _B.initialize()
    } catch (N) {
        process.stderr.write(`
❌ Sandbox Error: ${N instanceof Error?N.message:String(N)}
`), c6(1, "other");
        return
    }
    if (X.resumeSessionAt && !X.resume) {
        process.stderr.write(`Error: --resume-session-at requires --resume
`), c6(1);
        return
    }
    if (X.rewindFiles && !X.resume) {
        process.stderr.write(`Error: --rewind-files requires --resume
`), c6(1);
        return
    }
    if (X.rewindFiles && A) {
        process.stderr.write(`Error: --rewind-files is a standalone operation and cannot be used with a prompt
`), c6(1);
        return
    }
    let I = await Q(),
        W = await NK7(B, {
            continue: X.continue,
            teleport: X.teleport,
            resume: X.resume,
            resumeSessionAt: X.resumeSessionAt,
            forkSession: X.forkSession
        });
    if (X.rewindFiles) {
        let N = W.find((j) => j.uuid === X.rewindFiles);
        if (!N || N.type !== "user") {
            process.stderr.write(`Error: --rewind-files requires a user message UUID, but ${X.rewindFiles} is not a user message in this session
`), c6(1);
            return
        }
        let M = await Q(),
            R = await aD9(X.rewindFiles, M, B);
        if (R) {
            process.stderr.write(`Error: ${R}
`), c6(1);
            return
        }
        process.stdout.write(`Files rewound to state at message ${X.rewindFiles}
`), c6(0);
        return
    }
    let K = typeof X.resume === "string" && (Boolean(J$(X.resume)) || X.resume.endsWith(".jsonl")),
        V = Boolean(X.sdkUrl);
    if (!A && !K && !V) {
        process.stderr.write(`Error: Input must be provided either through stdin or as a prompt argument when using --print
`), c6(1);
        return
    }
    if (X.outputFormat === "stream-json" && !X.verbose) {
        process.stderr.write(`Error: When using --print, --output-format=stream-json requires --verbose
`), c6(1);
        return
    }
    let H = ukA(I.mcp.tools, I.toolPermissionContext),
        D = yY() ? Z : [...Z, ...H],
        F = LK7(A, X),
        E = X.sdkUrl ? "stdio" : X.permissionPromptToolName,
        z = UK7(E, F, I.mcp.tools);
    if (X.permissionPromptToolName) D = D.filter((N) => N.name !== X.permissionPromptToolName);
    let $ = [];
    for await (let N of CK7(F, I.mcp.clients, [...G, ...I.mcp.commands], D, W, z, Y, Q, B, J, X)) {
        if (X.outputFormat === "stream-json" && X.verbose) F.write(N);
        if (N.type !== "control_response" && N.type !== "control_request" && N.type !== "control_cancel_request" && N.type !== "stream_event" && N.type !== "keep_alive") $.push(N)
    }
    let L = KC($);
    switch (X.outputFormat) {
        case "json":
            if (!L || L.type !== "result") throw Error("No messages returned");
            if (X.verbose) {
                h9(JSON.stringify($) + `
`);
                break
            }
            h9(JSON.stringify(L) + `
`);
            break;
        case "stream-json":
            break;
        default:
            if (!L || L.type !== "result") throw Error("No messages returned");
            switch (L.subtype) {
                case "success":
                    h9(L.result.endsWith(`
`) ? L.result : L.result + `
`);
                    break;
                case "error_during_execution":
                    h9("Execution error");
                    break;
                case "error_max_turns":
                    h9(`Error: Reached max turns (${X.maxTurns})`);
                    break;
                case "error_max_budget_usd":
                    h9(`Error: Exceeded USD budget (${X.maxBudgetUsd})`);
                    break;
                case "error_max_structured_output_retries":
                    h9("Error: Failed to provide valid structured output after maximum retries")
            }
    }
    RF0(), c6(L?.type === "result" && L?.is_error ? 1 : 0)
}

