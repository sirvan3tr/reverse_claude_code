function KJ7(A) {
    if (/^\d+>>?$/.test(A)) return !1;
    if (A.includes(" ") || A.includes("\t")) return !0;
    if (A.length === 1 && "><|&;()".includes(A)) return !0;
    return !1
}

