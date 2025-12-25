function aK7(A) {
    try {
        let Q = A.trim(),
            B = Q.startsWith("{") && Q.endsWith("}"),
            G;
        if (B) {
            if (!R5(Q)) process.stderr.write(V1.red(`Error: Invalid JSON provided to --settings
`)), process.exit(1);
            G = rI1("claude-settings", ".json"), hK7(G, Q, "utf8")
        } else {
            let {
                resolvedPath: Z
            } = eX(jA(), A);
            if (!AF1(Z)) process.stderr.write(V1.red(`Error: Settings file not found: ${Z}
`)), process.exit(1);
            G = Z
        }
        dT0(G), XT()
    } catch (Q) {
        if (Q instanceof Error) t(Q);
        process.stderr.write(V1.red(`Error processing settings: ${Q instanceof Error?Q.message:String(Q)}
`)), process.exit(1)
    }
}

