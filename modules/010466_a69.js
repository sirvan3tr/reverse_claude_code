function a69() {
    if (process.env.CLAUDE_CODE_PLAN_V2_AGENT_COUNT) {
        let B = parseInt(process.env.CLAUDE_CODE_PLAN_V2_AGENT_COUNT, 10);
        if (!isNaN(B) && B > 0 && B <= 10) return B
    }
    let A = O6(),
        Q = yZA();
    if (A === "max" && Q === "default_claude_max_20x") return 3;
    if (A === "enterprise" || A === "team") return 3;
    return 1
}

