function Ox5(A) {
    let Q = 0,
        B = !1;
    for (let G = A.length - 1; G >= 0; G--) {
        let Z = A[G];
        if (Z?.type === "assistant") {
            if (qJ1(Z)) continue;
            Q++
        } else if (Z?.type === "attachment" && (Z.attachment.type === "plan_mode" || Z.attachment.type === "plan_mode_reentry")) {
            B = !0;
            break
        }
    }
    return {
        turnCount: Q,
        foundPlanModeAttachment: B
    }
}
