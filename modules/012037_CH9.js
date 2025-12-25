function CH9(A) {
    if (A === null || A.disableAllHooks) return !1;
    if (A.statusLine) return !0;
    if (A.fileSuggestion) return !0;
    if (!A.hooks) return !1;
    for (let Q of Object.values(A.hooks))
        if (Q.length > 0) return !0;
    return !1
}

