function iZ9(A, Q) {
    if (Qc(A).toLowerCase().includes(Q)) return !0;
    if (A.customTitle?.toLowerCase().includes(Q)) return !0;
    if (A.tag?.toLowerCase().includes(Q)) return !0;
    if (A.gitBranch?.toLowerCase().includes(Q)) return !0;
    if (A.summary?.toLowerCase().includes(Q)) return !0;
    if (A.firstPrompt?.toLowerCase().includes(Q)) return !0;
    if (A.messages && A.messages.length > 0) {
        if (nZ9(A.messages).toLowerCase().includes(Q)) return !0
    }
    return !1
}
