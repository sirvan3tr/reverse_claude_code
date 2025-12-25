function qs3(A) {
    if (!SQ.isAxiosError(A)) return !1;
    if (!A.response) return !0;
    if (A.response.status >= 500) return !0;
    return !1
}
