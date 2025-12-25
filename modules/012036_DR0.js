function DR0(A) {
    let Q = Io();
    if (A === Q.HOME) return "home";
    if (A === Q.DESKTOP || A.startsWith(Q.DESKTOP + HR0)) return "desktop";
    if (A === Q.DOCUMENTS || A.startsWith(Q.DOCUMENTS + HR0)) return "documents";
    if (A === Q.DOWNLOADS || A.startsWith(Q.DOWNLOADS + HR0)) return "downloads";
    return "other"
}

