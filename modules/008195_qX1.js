function qX1() {
    let A = process.env.CLAUDE_CODE_ENABLE_PROMPT_SUGGESTION;
    if (A === "false") return n("tengu_prompt_suggestion_init", {
        enabled: !1,
        source: "env"
    }), !1;
    if (A === "1") return n("tengu_prompt_suggestion_init", {
        enabled: !0,
        source: "env"
    }), !0;
    if (!Wg(kg5)) return !1;
    if (q9()) return n("tengu_prompt_suggestion_init", {
        enabled: !1,
        source: "non_interactive"
    }), !1;
    if (QIA() === "mcp-cli") return n("tengu_prompt_suggestion_init", {
        enabled: !1,
        source: "mcp_cli_mode"
    }), !1;
    let B = v5()?.promptSuggestionEnabled !== !1;
    return n("tengu_prompt_suggestion_init", {
        enabled: B,
        source: "setting"
    }), B
}

