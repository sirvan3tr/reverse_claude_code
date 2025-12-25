function r77({
    onReady: A,
    onError: Q
}) {
    let [B, G] = zq.useState({
        phase: "checking"
    }), [Z, Y] = zq.useState("");
    if (zq.useEffect(() => {
            async function X() {
                try {
                    let I = await t3(),
                        W = LY9(),
                        K = i77(),
                        V = OY9(),
                        H = W in I,
                        D = Vz(V);
                    if (!H) G({
                        phase: "installing-marketplace"
                    }), k(`Installing marketplace ${K}`), await FP({
                        source: "github",
                        repo: K
                    }, (F) => {
                        Y(F)
                    }), sZ(), k(`Marketplace ${W} installed`);
                    else if (!D) G({
                        phase: "installing-marketplace"
                    }), Y("Updating marketplace…"), k(`Refreshing marketplace ${W}`), await ga(W, (F) => {
                        Y(F)
                    }), O31(), sZ(), k(`Marketplace ${W} refreshed`);
                    if (!D) {
                        G({
                            phase: "installing-plugin"
                        }), k(`Installing plugin ${V}`);
                        let F = await B99([V]);
                        if (F.failed.length > 0) {
                            let E = F.failed.map((z) => `${z.name}: ${z.error}`).join(", ");
                            throw Error(`Failed to install plugin: ${E}`)
                        }
                        sZ(), k(`Plugin ${V} installed`)
                    } else {
                        let {
                            disabled: F
                        } = await u7();
                        if (F.some((z) => z.name === "thinkback" || z.source?.includes(V))) {
                            G({
                                phase: "enabling-plugin"
                            }), k(`Enabling plugin ${V}`);
                            let z = await h4A(V);
                            if (!z.success) throw Error(`Failed to enable plugin: ${z.message}`);
                            sZ(), k(`Plugin ${V} enabled`)
                        }
                    }
                    G({
                        phase: "ready"
                    }), A()
                } catch (I) {
                    let W = I instanceof Error ? I : Error(String(I));
                    t(W), G({
                        phase: "error",
                        message: W.message
                    }), Q(W.message)
                }
            }
            X()
        }, [A, Q]), B.phase === "error") return I4.createElement(T, {
        flexDirection: "column"
    }, I4.createElement(C, {
        color: "error"
    }, "Error: ", B.message));
    if (B.phase === "ready") return null;
    let J = B.phase === "checking" ? "Checking thinkback installation…" : B.phase === "installing-marketplace" ? "Installing marketplace…" : B.phase === "enabling-plugin" ? "Enabling thinkback plugin…" : "Installing thinkback plugin…";
    return I4.createElement(T, {
        flexDirection: "column"
    }, I4.createElement(T, null, I4.createElement(b9, null), I4.createElement(C, null, Z || J)))
}

