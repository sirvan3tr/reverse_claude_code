function KEB(A = !1) {
    try {
        let Q = Gn1("which", ["bwrap"], {
                stdio: "ignore",
                timeout: 1000
            }),
            B = Gn1("which", ["socat"], {
                stdio: "ignore",
                timeout: 1000
            }),
            G = Q.status === 0 && B.status === 0;
        if (!A) {
            let Z = Qn1() !== null,
                Y = kA1() !== null;
            if (!Z || !Y) FB(`[Sandbox Linux] Seccomp filtering not available (missing binaries for ${process.arch}). Sandbox will run without Unix socket blocking (allowAllUnixSockets mode). This is less restrictive but still provides filesystem and network isolation.`, {
                level: "warn"
            })
        }
        return G
    } catch {
        return !1
    }
}
