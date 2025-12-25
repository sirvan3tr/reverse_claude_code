function KX5(A) {
    let Q = null;
    switch (A.rateLimitType) {
        case "seven_day":
            Q = "weekly limit";
            break;
        case "five_hour":
            Q = "session limit";
            break;
        case "seven_day_opus":
            Q = "Opus limit";
            break;
        case "seven_day_sonnet":
            Q = "Sonnet limit";
            break;
        case "overage":
            Q = "extra usage";
            break;
        case void 0:
            return null
    }
    let B = A.utilization ? Math.floor(A.utilization * 100) : void 0,
        G = A.resetsAt ? zZA(A.resetsAt, !0) : void 0,
        Z = VX5(A.rateLimitType);
    if (B && G) {
        let J = `You've used ${B}% of your ${Q} · resets ${G}`;
        return Z ? `${J} · ${Z}` : J
    }
    if (B) {
        let J = `You've used ${B}% of your ${Q}`;
        return Z ? `${J} · ${Z}` : J
    }
    if (A.rateLimitType === "overage") Q += " limit";
    if (G) {
        let J = `Approaching ${Q} · resets ${G}`;
        return Z ? `${J} · ${Z}` : J
    }
    let Y = `Approaching ${Q}`;
    return Z ? `${Y} · ${Z}` : Y
}

