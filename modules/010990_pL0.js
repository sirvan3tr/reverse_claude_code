function pL0(A, Q) {
    let {
        isChild: B = !1,
        showProjectPath: G = !1
    } = Q || {}, Z = B ? "    " : "", Y = DqA(A), J = G && A.projectPath ? ` · ${A.projectPath}` : "";
    return Z + Y + J
}

