var oe0 = O(() => {
    DzA();
    qE = {
        staleTTL: 60000,
        maxAge: 14400000,
        cacheKey: "gbFeaturesCache",
        backgroundSync: !0,
        maxEntries: 10,
        disableIdleStreams: !1,
        idleStreamInterval: 20000,
        disableCache: !1
    }, vx = ye0(), v3A = {
        fetchFeaturesCall: (A) => {
            let {
                host: Q,
                clientKey: B,
                headers: G
            } = A;
            return vx.fetch(`${Q}/api/features/${B}`, {
                headers: G
            })
        },
        fetchRemoteEvalCall: (A) => {
            let {
                host: Q,
                clientKey: B,
                payload: G,
                headers: Z
            } = A, Y = {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    ...Z
                },
                body: JSON.stringify(G)
            };
            return vx.fetch(`${Q}/api/eval/${B}`, Y)
        },
        eventSourceCall: (A) => {
            let {
                host: Q,
                clientKey: B,
                headers: G
            } = A;
            if (G) return new vx.EventSource(`${Q}/sub/${B}`, {
                headers: G
            });
            return new vx.EventSource(`${Q}/sub/${B}`)
        },
        startIdleListener: () => {
            let A;
            if (!(typeof window < "u" && typeof document < "u")) return;
            let B = () => {
                if (document.visibilityState === "visible") window.clearTimeout(A), ie9();
                else if (document.visibilityState === "hidden") A = window.setTimeout(le9, qE.idleStreamInterval)
            };
            return document.addEventListener("visibilitychange", B), () => document.removeEventListener("visibilitychange", B)
        },
        stopIdleListener: () => {}
    };
    try {
        if (globalThis.localStorage) vx.localStorage = globalThis.localStorage
    } catch (A) {}
    k3A = new Map, tf = new Map, cuA = new Map, b3A = new Map, f3A = new Set
});
