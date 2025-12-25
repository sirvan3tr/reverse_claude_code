async function O93(A, Q, B = !1) {
    if (ni) {
        await ni;
        return
    }
    if (E8 = A, !_EB()) {
        let G = uM(),
            Z = "Sandbox dependencies are not available on this system.";
        if (G === "linux") Z += " Required: ripgrep (rg), bubblewrap (bwrap), and socat.";
        else if (G === "macos") Z += " Required: ripgrep (rg).";
        else Z += ` Platform '${G}' is not supported.`;
        throw Error(Z)
    }
    if (B && uM() === "macos") fA1 = UEB(hA1.addViolation.bind(hA1), E8.ignoreViolations), FB("Started macOS sandbox log monitor");
    q93(), ni = (async () => {
        try {
            let G;
            if (E8.network.httpProxyPort !== void 0) G = E8.network.httpProxyPort, FB(`Using external HTTP proxy on port ${G}`);
            else G = await N93(Q);
            let Z;
            if (E8.network.socksProxyPort !== void 0) Z = E8.network.socksProxyPort, FB(`Using external SOCKS proxy on port ${Z}`);
            else Z = await L93(Q);
            let Y;
            if (uM() === "linux") Y = await VEB(G, Z);
            let J = {
                httpProxyPort: G,
                socksProxyPort: Z,
                linuxBridge: Y
            };
            return mM = J, FB("Network infrastructure initialized"), J
        } catch (G) {
            throw ni = void 0, mM = void 0, Wn1().catch((Z) => {
                FB(`Cleanup failed in initializationPromise ${Z}`, {
                    level: "error"
                })
            }), G
        }
    })(), await ni
}

