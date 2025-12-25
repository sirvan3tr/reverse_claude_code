var wPA = O(() => {
    e2();
    kK();
    Q0();
    o0();
    HNA();
    c1();
    D0A();
    Vo = W0(async () => {
        let {
            enabled: A
        } = await u7(), Q = {
            PreToolUse: [],
            PostToolUse: [],
            PostToolUseFailure: [],
            Notification: [],
            UserPromptSubmit: [],
            SessionStart: [],
            SessionEnd: [],
            Stop: [],
            SubagentStart: [],
            SubagentStop: [],
            PreCompact: [],
            PermissionRequest: []
        };
        for (let G of A) {
            if (!G.hooksConfig) continue;
            k(`Loading hooks from plugin: ${G.name}`);
            let Z = _65(G);
            for (let Y of Object.keys(Z)) Q[Y].push(...Z[Y])
        }
        lhA(Q);
        let B = Object.values(Q).reduce((G, Z) => G + Z.reduce((Y, J) => Y + J.hooks.length, 0), 0);
        k(`Registered ${B} hooks from ${A.length} plugins`)
    })
});
