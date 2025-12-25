function xA2(A) {
    let Q = Ks3();
    if (Q) {
        if (jA().existsSync(Q)) return Q
    }
    switch (A) {
        case "vscode":
            return "code";
        case "cursor":
            return "cursor";
        case "windsurf":
            return "windsurf";
        default:
            break
    }
    return null
}

