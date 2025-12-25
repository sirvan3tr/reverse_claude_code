function fY9(A, Q, B) {
    if (A !== null && A.grove_enabled !== null) return !1;
    if (B) return !0;
    if (Q !== null && !Q.notice_is_grace_period) return !0;
    let Z = Q?.notice_reminder_frequency;
    if (Z !== null && Z !== void 0 && A?.grove_notice_viewed_at) return Math.floor((Date.now() - new Date(A.grove_notice_viewed_at).getTime()) / 86400000) >= Z;
    else {
        let Y = A?.grove_notice_viewed_at;
        return Y === null || Y === void 0
    }
}

