async function fW7(A, Q) {
    if (!A.length) throw Error("Can't summarize empty conversation");
    let B = [],
        G = 0,
        Z = kW7(),
        Y = null;
    for (let V = A.length - 1; V >= 0; V--) {
        let H = A[V];
        if (!H) continue;
        let D = gK([H]),
            F = 0;
        if (Y !== null && D > 0 && D < Y) F = Y - D;
        if (G + F > Z) break;
        if (B.unshift(H), G += F, D > 0) Y = D
    }
    let J = B.length < A.length;
    k(J ? `Summarizing last ${B.length} of ${A.length} messages (~${G} tokens)` : `Summarizing all ${A.length} messages (~${G} tokens)`);
    let X = bW7(B),
        W = [`Please write a 5-10 word title for the following conversation:

${J?`[Last ${B.length} of ${A.length} messages]

`:""}${X}
`, "Respond with the title for the conversation and nothing else."];
    return (await jK({
        systemPrompt: [vW7],
        userPrompt: W.join(`
`),
        enablePromptCaching: !0,
        signal: new AbortController().signal,
        options: {
            querySource: "summarize_for_resume",
            agents: [],
            isNonInteractiveSession: Q,
            hasAppendSystemPrompt: !1,
            mcpTools: []
        }
    })).message.content.filter((V) => V.type === "text").map((V) => V.text).join("")
}

