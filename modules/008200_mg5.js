function mg5(A) {
    if (!A) return KS("empty"), !0;
    let Q = A.toLowerCase(),
        B = A.trim().split(/\s+/).length,
        G = [
            ["done", () => Q === "done"],
            ["too_few_words", () => B < 2],
            ["too_many_words", () => B > 8],
            ["error_message", () => Q.startsWith("api error:") || Q.startsWith("prompt is too long") || Q.startsWith("request timed out") || Q.startsWith("invalid api key") || Q.startsWith("image was too large")],
            ["too_long", () => A.length >= 100],
            ["multiple_sentences", () => /[.!?]\s+[A-Z]/.test(A)],
            ["has_formatting", () => /[\n*]|\*\*/.test(A)],
            ["evaluative", () => /thanks|thank you|looks good|sounds good|that works|that worked|that's all|nice|great|perfect|makes sense|awesome|excellent/.test(Q)],
            ["claude_voice", () => /^(let me|i'll|i've|i'm|i can|i would|i think|i notice|here's|here is|here are|that's|this is|this will|you can|you should|you could|sure,|of course|certainly)/i.test(A)]
        ];
    for (let [Z, Y] of G)
        if (Y()) return KS(Z, A), !0;
    return !1
}

