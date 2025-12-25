function KY2(A, Q) {
    if (A !== "refusal") return;
    n("tengu_refusal_api_response", {});
    let B = `${SV}: Claude Code is unable to respond to this request, which appears to violate our Usage Policy (https://www.anthropic.com/legal/aup). Please double press esc to edit your last message or start a new session for Claude Code to assist with a different task.`;
    return eJ({
        content: B + (Q !== "claude-sonnet-4-20250514" ? " If you are seeing this refusal repeatedly, try running /model claude-sonnet-4-20250514 to switch models." : ""),
        error: "invalid_request"
    })
}
