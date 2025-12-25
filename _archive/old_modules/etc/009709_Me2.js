function Me2({
    autoConnectIdeFlag: A,
    ideToInstallExtension: Q,
    setDynamicMcpConfig: B,
    setShowIdeOnboarding: G,
    setIDEInstallationState: Z
}) {
    Oe2.useEffect(() => {
        function Y(J) {
            if (!J) return;
            if (!((b1().autoConnectIde || A || yK() || Q || F0(process.env.CLAUDE_CODE_AUTO_CONNECT_IDE)) && !AI(process.env.CLAUDE_CODE_AUTO_CONNECT_IDE))) return;
            B((W) => {
                if (W?.ide) return W;
                return {
                    ...W,
                    ide: {
                        type: J.url.startsWith("ws:") ? "ws-ide" : "sse-ide",
                        url: J.url,
                        ideName: J.name,
                        authToken: J.authToken,
                        ideRunningInWindows: J.ideRunningInWindows,
                        scope: "dynamic"
                    }
                }
            })
        }
        hA2(Y, Q, () => G(!0), (J) => Z(J))
    }, [A, Q, B, G, Z])
}
