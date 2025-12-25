function h29() {
    let [A] = LQ(), {
        addNotification: Q
    } = l8(), [B, G] = Dq.useState(null), Z = Dq.useRef(new Set), Y = Dq.useRef(!1);
    Dq.useEffect(() => {
        if (B) return;
        if (Y.current) return;
        if (XP0()) return;
        let X = A.fileHistory.trackedFiles,
            I = [];
        for (let K of X)
            if (!Z.current.has(K)) Z.current.add(K), I.push(K);
        if (I.length === 0) return;
        Y.current = !0, W(I).finally(() => {
            Y.current = !1
        });
        async function W(K) {
            for (let V of K) try {
                let D = (await v29(V))[0];
                if (D) {
                    k(`[useLspPluginRecommendation] Found match: ${D.pluginName} for ${V}`), G({
                        pluginId: D.pluginId,
                        pluginName: D.pluginName,
                        pluginDescription: D.description,
                        fileExtension: aQ7(V),
                        shownAt: Date.now()
                    }), IP0(!0);
                    return
                }
            } catch (H) {
                t(H instanceof Error ? H : Error(String(H)))
            }
        }
    }, [A.fileHistory.trackedFiles, B]);
    let J = Dq.useCallback((X) => {
        if (!B) return;
        let {
            pluginId: I,
            pluginName: W,
            shownAt: K
        } = B;
        switch (k(`[useLspPluginRecommendation] User response: ${X} for ${W}`), X) {
            case "yes":
                sQ7(I, W, Q);
                break;
            case "no": {
                let V = Date.now() - K;
                if (V >= rQ7) k(`[useLspPluginRecommendation] Timeout detected (${V}ms), incrementing ignored count`), b29();
                break
            }
            case "never":
                k29(I);
                break;
            case "disable":
                d0((V) => {
                    if (V.lspRecommendationDisabled) return V;
                    return {
                        ...V,
                        lspRecommendationDisabled: !0
                    }
                });
                break
        }
        G(null)
    }, [B, Q]);
    return {
        recommendation: B,
        handleResponse: J
    }
}
