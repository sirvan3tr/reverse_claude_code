function Aw0(A, Q) {
    if (A.type !== "user") return !0;
    if (A.isMeta) return !1;
    if (A.isVisibleInTranscriptOnly && !Q) return !1;
    return !0
}

