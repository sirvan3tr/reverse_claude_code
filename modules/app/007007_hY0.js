function hY0(A) {
    let Q = A.resetsAt ? zZA(A.resetsAt, !0) : "",
        B = "";
    if (A.rateLimitType === "five_hour") B = "session limit";
    else if (A.rateLimitType === "seven_day") B = "weekly limit";
    else if (A.rateLimitType === "seven_day_opus") B = "Opus limit";
    else if (A.rateLimitType === "seven_day_sonnet") {
        let Z = O6();
        B = Z === "pro" || Z === "enterprise" ? "weekly limit" : "Sonnet limit"
    }
    if (!B) return "Now using extra usage";
    return `You're now using extra usage${Q?` · Your ${B} resets ${Q}`:""}`
}

