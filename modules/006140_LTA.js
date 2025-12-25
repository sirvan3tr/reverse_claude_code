async function LTA(A) {
    let Q = [];
    try {
        let B = process.env.CLAUDE_CODE_SSE_PORT,
            G = B ? parseInt(B) : null,
            Z = nQ(),
            Y = k81();
        for (let J of Y) {
            let X = PA2(J);
            if (!X) continue;
            if (kQ() !== "wsl" && yK() && (!X.pid || !Bs3(X.pid))) continue;
            let I = !1;
            if (process.env.CLAUDE_CODE_IDE_SKIP_VALID_CHECK === "true") I = !0;
            else if (X.port === G) I = !0;
            else I = X.workspaceFolders.some((H) => {
                if (!H) return !1;
                let D = H;
                if (kQ() === "wsl" && X.runningInWindows && process.env.WSL_DISTRO_NAME) {
                    if (!LA2(H, process.env.WSL_DISTRO_NAME)) return !1;
                    let E = y81(D);
                    if (Z === E || Z.startsWith(E + x81)) return !0;
                    D = new IWA(process.env.WSL_DISTRO_NAME).toLocalPath(H)
                }
                let F = y81(D);
                if (kQ() === "windows") {
                    let E = Z.replace(/^[a-zA-Z]:/, ($) => $.toUpperCase()),
                        z = F.replace(/^[a-zA-Z]:/, ($) => $.toUpperCase());
                    return E === z || E.startsWith(z + x81)
                }
                return Z === F || Z.startsWith(F + x81)
            });
            if (!I && !A) continue;
            let W = X.ideName ?? (yK() ? oH(wU.terminal) : "IDE"),
                K = await gA2(X.runningInWindows, X.port),
                V;
            if (X.useWebSocket) V = `ws://${K}:${X.port}`;
            else V = `http://${K}:${X.port}/sse`;
            Q.push({
                url: V,
                name: W,
                workspaceFolders: X.workspaceFolders,
                port: X.port,
                isValid: I,
                authToken: X.authToken,
                ideRunningInWindows: X.runningInWindows
            })
        }
        if (!A && G) {
            let J = Q.filter((X) => X.isValid && X.port === G);
            if (J.length === 1) return J
        }
    } catch (B) {
        t(B)
    }
    return Q
}
