async function _H0(A, Q, B = sL) {
    let G = {
            ...aF(void 0),
            hook_event_name: "PreCompact",
            trigger: A.trigger,
            custom_instructions: A.customInstructions
        },
        Z = await NM0({
            hookInput: G,
            matchQuery: A.trigger,
            signal: Q,
            timeoutMs: B
        });
    if (Z.length === 0) return {};
    let Y = Z.filter((X) => X.succeeded && X.output.trim().length > 0).map((X) => X.output.trim()),
        J = [];
    for (let X of Z)
        if (X.succeeded)
            if (X.output.trim()) J.push(`PreCompact [${X.command}] completed successfully: ${X.output.trim()}`);
            else J.push(`PreCompact [${X.command}] completed successfully`);
    else if (X.output.trim()) J.push(`PreCompact [${X.command}] failed: ${X.output.trim()}`);
    else J.push(`PreCompact [${X.command}] failed`);
    return {
        newCustomInstructions: Y.length > 0 ? Y.join(`

`) : void 0,
        userDisplayMessage: J.length > 0 ? J.join(`
`) : void 0
    }
}
