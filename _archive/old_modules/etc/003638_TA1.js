function TA1(A, Q = "session") {
    try {
        if (jA().statSync(A).isDirectory()) {
            let G = PA1(A);
            if (G === "/") return;
            return {
                type: "addRules",
                rules: [{
                    toolName: "Read",
                    ruleContent: d23.isAbsolute(G) ? `/${G}/**` : `${G}/**`
                }],
                behavior: "allow",
                destination: Q
            }
        }
    } catch {}
    return
}
