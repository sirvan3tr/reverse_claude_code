function lL(A) {
    let Q = jA();
    switch (A) {
        case "user": {
            let B = lD(),
                G = Q.existsSync(B);
            return `${B}${G?"":" (file does not exist)"}`
        }
        case "project": {
            let B = TX7(t1(), ".mcp.json"),
                G = Q.existsSync(B);
            return `${B}${G?"":" (file does not exist)"}`
        }
        case "local":
            return `${lD()} [project: ${t1()}]`;
        case "dynamic":
            return "Dynamically configured";
        case "enterprise": {
            let B = d51(),
                G = Q.existsSync(B);
            return `${B}${G?"":" (file does not exist)"}`
        }
        case "claudeai":
            return "claude.ai";
        default:
            return A
    }
}

