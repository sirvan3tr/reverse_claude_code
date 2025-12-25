function a29() {
    (async () => {
        if (xL()) {
            k("Plugin autoupdate: skipped (auto-updater disabled)");
            return
        }
        try {
            let A = await GB7();
            if (A.size === 0) return;
            let B = (await Promise.allSettled(Array.from(A).map(async (Z) => {
                try {
                    await ga(Z)
                } catch (Y) {
                    k(`Plugin autoupdate: failed to refresh marketplace ${Z}: ${Y instanceof Error?Y.message:String(Y)}`, {
                        level: "warn"
                    })
                }
            }))).filter((Z) => Z.status === "rejected");
            if (B.length > 0) k(`Plugin autoupdate: ${B.length} marketplace refresh(es) failed`, {
                level: "warn"
            });
            k("Plugin autoupdate: checking installed plugins");
            let G = await YB7(A);
            if (G.length > 0)
                if (LV1) LV1(G);
                else QbA = G
        } catch (A) {
            t(A instanceof Error ? A : Error(String(A)))
        }
    })()
}
