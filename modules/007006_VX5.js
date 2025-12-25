function VX5(A) {
    let Q = O6(),
        B = Y3()?.hasExtraUsageEnabled === !0;
    if (A === "five_hour") {
        if (Q === "team" || Q === "enterprise") {
            if (!B) return "/extra-usage to request more";
            return null
        }
        if (Q === "pro" || Q === "max") return "/upgrade to keep using Claude Code"
    }
    if (A === "overage") {
        if (Q === "team" || Q === "enterprise") {
            if (!B) return "/extra-usage to request more"
        }
    }
    return null
}

