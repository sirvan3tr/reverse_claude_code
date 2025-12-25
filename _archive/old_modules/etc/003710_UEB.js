function UEB(A, Q) {
    let B = /CMD64_(.+?)_END/,
        G = /Sandbox:\s+(.+)$/,
        Z = Q?.["*"] || [],
        Y = Q ? Object.entries(Q).filter(([X]) => X !== "*") : [],
        J = D93("log", ["stream", "--predicate", `(eventMessage ENDSWITH "${zEB}")`, "--style", "compact"]);
    return J.stdout?.on("data", (X) => {
        let I = X.toString().split(`
`),
            W = I.find((E) => E.includes("Sandbox:") && E.includes("deny")),
            K = I.find((E) => E.startsWith("CMD64_"));
        if (!W) return;
        let V = W.match(G);
        if (!V?.[1]) return;
        let H = V[1],
            D, F;
        if (K) {
            if (F = K.match(B)?.[1], F) try {
                D = AEB(F)
            } catch {}
        }
        if (H.includes("mDNSResponder") || H.includes("mach-lookup com.apple.diagnosticd") || H.includes("mach-lookup com.apple.analyticsd")) return;
        if (Q && D) {
            if (Z.length > 0) {
                if (Z.some((z) => H.includes(z))) return
            }
            for (let [E, z] of Y)
                if (D.includes(E)) {
                    if (z.some((L) => H.includes(L))) return
                }
        }
        A({
            line: H,
            command: D,
            encodedCommand: F,
            timestamp: new Date
        })
    }), J.stderr?.on("data", (X) => {
        FB(`[Sandbox Monitor] Log stream stderr: ${X.toString()}`)
    }), J.on("error", (X) => {
        FB(`[Sandbox Monitor] Failed to start log stream: ${X.message}`)
    }), J.on("exit", (X) => {
        FB(`[Sandbox Monitor] Log stream exited with code: ${X}`)
    }), () => {
        FB("[Sandbox Monitor] Stopping log monitor"), J.kill("SIGTERM")
    }
}
