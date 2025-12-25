function Ta5(A) {
    if (A.source !== "plugin" || !A.pluginInfo?.repository) return !1;
    let Q = A.pluginInfo.repository.lastIndexOf("@");
    if (Q <= 0) return !1;
    let B = A.pluginInfo.repository.slice(Q + 1);
    return iBA.has(B)
}
