var pj = O(() => {
    e2();
    tCA();
    cY();
    V2();
    AB();
    WK();
    F8();
    wY();
    $iQ = [IcA];
    hg1 = W0((A) => {
        let Q = [],
            B = A.includes("haiku"),
            G = x4(),
            Z = BF8();
        if (!B) Q.push(HIQ);
        if (zB()) Q.push(vc);
        if (A.includes("[1m]")) Q.push(IcA);
        else if (A.includes("claude-sonnet-4-5")) {
            if (pG("sonnet_45_1m_header", "enabled", !1)) Q.push(IcA)
        }
        if (!F0(process.env.DISABLE_INTERLEAVED_THINKING) && AF8(A)) Q.push(DIQ);
        let Y = Z && pG("preserve_thinking", "enabled", !1);
        if (F0(process.env.USE_API_CONTEXT_MANAGEMENT) && !1 || Y) Q.push(WcA);
        let J = gZ("tengu_tool_pear");
        if (fg1(A) && J) Q.push(FIQ);
        if (Z && pG("tool_use_examples", "enabled", !1)) Q.push(KcA);
        if (G === "vertex" && QF8(A)) Q.push(gO1);
        if (G === "foundry") Q.push(gO1);
        if (process.env.ANTHROPIC_BETAS && !B) Q.push(...process.env.ANTHROPIC_BETAS.split(",").map((X) => X.trim()).filter(Boolean));
        return Q
    }), qC = W0((A) => {
        let Q = hg1(A);
        if (x4() === "bedrock") return Q.filter((B) => !uO1.has(B));
        return Q
    }), gg1 = W0((A) => {
        return hg1(A).filter((B) => uO1.has(B))
    })
});
