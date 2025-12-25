function uJ7() {
    if (kQ() !== "linux") return [];
    let A = [],
        Q = _B.getLinuxGlobPatternWarnings();
    if (Q.length > 0) {
        let B = Q.slice(0, 3).join(", "),
            G = Q.length - 3,
            Z = G > 0 ? `${B} (${G} more)` : B;
        A.push({
            issue: "Glob patterns in sandbox permission rules are not fully supported on Linux",
            fix: `Found ${Q.length} pattern(s): ${Z}. On Linux, glob patterns in Edit/Read rules will be ignored.`
        })
    }
    return A
}
