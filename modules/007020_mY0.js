function mY0(A) {
    let Q = zB();
    if (!bKA(Q)) {
        if (iR.status !== "allowed" || iR.resetsAt) y71({
            status: "allowed",
            unifiedRateLimitFallbackAvailable: !1,
            isUsingOverage: !1
        });
        return
    }
    let B = kY0(A),
        G = XY2(B);
    if (!Ze(iR, G)) y71(G)
}

