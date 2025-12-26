function YY2(A, Q) {
    if (A.isUsingOverage) {
        if (A.overageStatus === "allowed_warning") return {
            message: "You're close to your extra usage spending limit",
            severity: "warning"
        };
        return null
    }
    if (A.status === "rejected") return {
        message: WX5(A, Q),
        severity: "error"
    };
    if (A.status === "allowed_warning") {
        if (bP()) {
            let G = O6(),
                Z = G === "team" || G === "enterprise",
                Y = Y3()?.hasExtraUsageEnabled === !0;
            if (Z && Y && !xk()) return null
        }
        let B = KX5(A);
        if (B) return {
            message: B,
            severity: "warning"
        }
    }
    return null
}

