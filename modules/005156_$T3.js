function $T3(A) {
    if (A.errorCode === "network_error") return !0;
    if (A.code === "ENETUNREACH" || A.code === "EHOSTUNREACH") return !0;
    if (A.statusCode === 403 || A.code === 403) {
        if (A.message.includes("unreachable")) return !0
    }
    return !1
}
