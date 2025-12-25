function D39() {
    let [A, Q] = sDA.useState(null), [B, G] = sDA.useState(null), [Z, Y] = sDA.useState(!0), {
        columns: J
    } = KB(), X = J - 2, I = Math.min(X, 80), W = lB.useCallback(async () => {
        Y(!0), G(null);
        try {
            let V = await IN0();
            Q(V)
        } catch (V) {
            t(V);
            let H = V,
                D = H.response?.data ? JSON.stringify(H.response.data) : void 0;
            G(D ? `Failed to load usage data: ${D}` : "Failed to load usage data")
        } finally {
            Y(!1)
        }
    }, []);
    if (sDA.useEffect(() => {
            W()
        }, [W]), x1((V) => {
            if (V === "r" && B && !Z) W()
        }), B) return lB.createElement(T, {
        flexDirection: "column",
        marginTop: 1,
        gap: 1
    }, lB.createElement(C, {
        color: "error"
    }, "Error: ", B), lB.createElement(C, {
        dimColor: !0
    }, lB.createElement(uB, null, lB.createElement(M0, {
        shortcut: "r",
        action: "retry"
    }), lB.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    }))));
    if (!A) return lB.createElement(T, {
        flexDirection: "column",
        marginTop: 1,
        gap: 1
    }, lB.createElement(C, {
        dimColor: !0
    }, "Loading usage data…"), lB.createElement(C, {
        dimColor: !0
    }, lB.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    })));
    let K = [{
        title: "Current session",
        limit: A.five_hour
    }, {
        title: "Current week (all models)",
        limit: A.seven_day
    }, {
        title: "Current week (Sonnet only)",
        limit: A.seven_day_sonnet
    }];
    return lB.createElement(T, {
        flexDirection: "column",
        marginTop: 1,
        gap: 1,
        width: "100%"
    }, K.some(({
        limit: V
    }) => V) || lB.createElement(C, {
        dimColor: !0
    }, "/usage is only available for subscription plans."), K.map(({
        title: V,
        limit: H
    }) => H && lB.createElement(H39, {
        key: V,
        title: V,
        limit: H,
        maxWidth: I
    })), A.extra_usage && lB.createElement(C47, {
        extraUsage: A.extra_usage,
        maxWidth: I
    }), lB.createElement(C, {
        dimColor: !0
    }, lB.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    })))
}

