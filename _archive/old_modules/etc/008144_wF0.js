async function wF0(A, Q, B, G, Z, Y, J, X) {
    let I = D1A({
            permissionMode: (await B()).mode,
            mainLoopModel: Q
        }),
        W = NO(I),
        K = await zb(G, I),
        V = MyA({
            mainThreadAgentDefinition: X,
            toolUseContext: J ?? {
                options: {}
            },
            customSystemPrompt: J?.options.customSystemPrompt,
            defaultSystemPrompt: K,
            appendSystemPrompt: J?.options.appendSystemPrompt
        }),
        [H, {
            claudeMdTokens: D,
            memoryFileDetails: F
        }, E, {
            mcpToolTokens: z,
            mcpToolDetails: $,
            deferredToolTokens: L
        }, {
            agentTokens: N,
            agentDetails: M
        }, {
            slashCommandTokens: R,
            commandInfo: j
        }, P] = await Promise.all([Cg5(V), $g5(), Ug5(G, B, Z, I), jyA(G, B, Z, I, A), Ng5(Z), wg5(G, B, Z), Lg5(A)]),
        b = await qg5(G, B, Z),
        S = b.skillTokens,
        u = b.skillInfo,
        g = P.totalTokens,
        s = Hd(),
        c = s ? EHA() - vH0 : void 0,
        v = [];
    if (H > 0) v.push({
        name: "System prompt",
        tokens: H,
        color: "promptBorder"
    });
    if (E > 0) v.push({
        name: "System tools",
        tokens: E,
        color: "inactive"
    });
    if (z > 0) v.push({
        name: "MCP tools",
        tokens: z,
        color: "cyan_FOR_SUBAGENTS_ONLY"
    });
    if (L > 0) v.push({
        name: "MCP tools (deferred)",
        tokens: L,
        color: "inactive",
        isDeferred: !0
    });
    if (N > 0) v.push({
        name: "Custom agents",
        tokens: N,
        color: "permission"
    });
    if (D > 0) v.push({
        name: "Memory files",
        tokens: D,
        color: "claude"
    });
    if (g !== null && g > 0) v.push({
        name: "Messages",
        tokens: g,
        color: "purple_FOR_SUBAGENTS_ONLY"
    });
    if (s && c) {
        let KA = W - c;
        v.push({
            name: UF0,
            tokens: KA,
            color: "inactive"
        })
    }
    let d = v.reduce((KA, CA) => KA + (CA.isDeferred ? 0 : CA.tokens), 0),
        e = Math.max(0, W - d);
    v.push({
        name: "Free space",
        tokens: e,
        color: "promptBorder"
    });
    let QA = d,
        TA = Y && Y < 80,
        wA = W >= 1e6 ? TA ? 5 : 20 : TA ? 5 : 10,
        zA = W >= 1e6 ? 10 : TA ? 5 : 10,
        SA = wA * zA,
        YA = v.filter((KA) => !KA.isDeferred).map((KA) => ({
            ...KA,
            squares: KA.name === "Free space" ? Math.round(KA.tokens / W * SA) : Math.max(1, Math.round(KA.tokens / W * SA)),
            percentageOfTotal: Math.round(KA.tokens / W * 100)
        }));

    function RA(KA) {
        let CA = [],
            kA = KA.tokens / W * SA,
            fA = Math.floor(kA),
            Q1 = kA - fA;
        for (let W1 = 0; W1 < KA.squares; W1++) {
            let MA = 1;
            if (W1 === fA && Q1 > 0) MA = Q1;
            CA.push({
                color: KA.color,
                isFilled: !0,
                categoryName: KA.name,
                tokens: KA.tokens,
                percentage: KA.percentageOfTotal,
                squareFullness: MA
            })
        }
        return CA
    }
    let EA = [],
        xA = YA.find((KA) => KA.name === UF0),
        DA = YA.filter((KA) => KA.name !== UF0 && KA.name !== "Free space");
    for (let KA of DA) {
        let CA = RA(KA);
        for (let kA of CA)
            if (EA.length < SA) EA.push(kA)
    }
    let mA = xA ? xA.squares : 0,
        AA = v.find((KA) => KA.name === "Free space"),
        WA = SA - mA;
    while (EA.length < WA) EA.push({
        color: "promptBorder",
        isFilled: !0,
        categoryName: "Free space",
        tokens: AA?.tokens || 0,
        percentage: AA ? Math.round(AA.tokens / W * 100) : 0,
        squareFullness: 1
    });
    if (xA) {
        let KA = RA(xA);
        for (let CA of KA)
            if (EA.length < SA) EA.push(CA)
    }
    let qA = [];
    for (let KA = 0; KA < zA; KA++) qA.push(EA.slice(KA * wA, (KA + 1) * wA));
    let $A;
    return {
        categories: v,
        totalTokens: QA,
        maxTokens: W,
        rawMaxTokens: W,
        percentage: Math.round(QA / W * 100),
        gridRows: qA,
        model: I,
        memoryFiles: F,
        mcpTools: $,
        agents: M,
        slashCommands: R > 0 ? {
            totalCommands: j.totalCommands,
            includedCommands: j.includedCommands,
            tokens: R
        } : void 0,
        skills: S > 0 ? {
            totalSkills: u.totalSkills,
            includedSkills: u.includedSkills,
            tokens: S,
            skillDetails: u.skillDetails
        } : void 0,
        autoCompactThreshold: c,
        isAutoCompactEnabled: s,
        messageBreakdown: $A
    }
}
