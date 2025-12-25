function us3(A, Q, B) {
    let G = q50(A);
    if (!G) return;
    let Z = G.entries.find((J) => J.sessionId === Q);
    if (!Z) return;
    if (B.customTitle !== void 0) Z.customTitle = B.customTitle;
    if (B.tag !== void 0) Z.tag = B.tag;
    let Y = jA();
    try {
        let J = Y.statSync(Z.fullPath);
        Z.fileMtime = J.mtimeMs
    } catch {}
    H50(A, G)
}

