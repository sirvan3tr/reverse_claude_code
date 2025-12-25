function WX5(A, Q) {
    let B = A.resetsAt,
        G = B ? zZA(B, !0) : void 0,
        Z = A.overageResetsAt ? zZA(A.overageResetsAt, !0) : void 0,
        Y = G ? ` · resets ${G}` : "";
    if (A.overageStatus === "rejected") {
        let J = "";
        if (B && A.overageResetsAt)
            if (B < A.overageResetsAt) J = ` · resets ${G}`;
            else J = ` · resets ${Z}`;
        else if (G) J = ` · resets ${G}`;
        else if (Z) J = ` · resets ${Z}`;
        if (A.overageDisabledReason === "out_of_credits") return `You're out of extra usage${J}`;
        return fKA("limit", J, Q)
    }
    if (A.rateLimitType === "seven_day_sonnet") {
        let J = O6();
        return fKA(J === "pro" || J === "enterprise" ? "weekly limit" : "Sonnet limit", Y, Q)
    }
    if (A.rateLimitType === "seven_day_opus") return fKA("Opus limit", Y, Q);
    if (A.rateLimitType === "seven_day") return fKA("weekly limit", Y, Q);
    if (A.rateLimitType === "five_hour") return fKA("session limit", Y, Q);
    return fKA("usage limit", Y, Q)
}

