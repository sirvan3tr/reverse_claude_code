function SK9(A) {
    if (A.indexOf(":", 2) !== -1) return !0;
    if (/~\d/.test(A)) return !0;
    if (A.startsWith("\\\\?\\") || A.startsWith("\\\\.\\") || A.startsWith("//?/") || A.startsWith("//./")) return !0;
    if (/[.\s]+$/.test(A)) return !0;
    if (/\.(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])$/i.test(A)) return !0;
    if (/(^|\/|\\)\.{3,}(\/|\\|$)/.test(A)) return !0;
    if (sV1(A)) return !0;
    return !1
}

