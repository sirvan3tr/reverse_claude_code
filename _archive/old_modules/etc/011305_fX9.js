function fX9({
    onComplete: A
}) {
    let [Q, B] = LQ(), {
        installationStatus: G,
        errors: Z
    } = Q.plugins;
    xQ();
    let Y = bX9.useCallback(() => {
        B((V) => ({
            ...V,
            plugins: {
                ...V.plugins,
                installationStatus: {
                    marketplaces: V.plugins.installationStatus.marketplaces.map((H) => H.status === "failed" ? {
                        ...H,
                        status: "pending"
                    } : H),
                    plugins: V.plugins.installationStatus.plugins.map((H) => H.status === "failed" ? {
                        ...H,
                        status: "pending"
                    } : H)
                }
            }
        })), OV1(B)
    }, [B]);
    x1((V, H) => {
        if (H.escape) A();
        else if (V === "r" || V === "R") Y()
    });
    let J = {
            pending: G.marketplaces.filter((V) => V.status === "pending").length,
            installing: G.marketplaces.filter((V) => V.status === "installing").length,
            installed: G.marketplaces.filter((V) => V.status === "installed").length,
            failed: G.marketplaces.filter((V) => V.status === "failed").length
        },
        X = {
            pending: G.plugins.filter((V) => V.status === "pending").length,
            installing: G.plugins.filter((V) => V.status === "installing").length,
            installed: G.plugins.filter((V) => V.status === "installed").length,
            failed: G.plugins.filter((V) => V.status === "failed").length
        },
        I = J.installing > 0 || X.installing > 0 || J.pending > 0 || X.pending > 0,
        W = Z.length > 0,
        K = G.marketplaces.length > 0 || G.plugins.length > 0;
    return b0.createElement(T, {
        flexDirection: "column"
    }, b0.createElement(T, {
        marginBottom: 1
    }, b0.createElement(C, {
        bold: !0
    }, W && !K ? "Plugin Loading Errors" : "Plugin Status")), G.marketplaces.length > 0 && b0.createElement(b0.Fragment, null, b0.createElement(T, {
        marginBottom: 1
    }, b0.createElement(C, {
        dimColor: !0
    }, "Marketplaces:")), G.marketplaces.map((V) => b0.createElement(T, {
        key: V.name,
        marginLeft: 2
    }, V.status === "installing" && b0.createElement(b0.Fragment, null, b0.createElement(b9, null), b0.createElement(T, {
        marginLeft: 1
    }, b0.createElement(C, null, V.name), b0.createElement(C, {
        dimColor: !0
    }, " · Installing…"))), V.status === "pending" && b0.createElement(C, null, b0.createElement(C, {
        dimColor: !0
    }, G1.circle || "○", " "), V.name, b0.createElement(C, {
        dimColor: !0
    }, " · Pending")), V.status === "installed" && b0.createElement(C, null, b0.createElement(C, {
        color: "success"
    }, G1.tick || "✓", " "), V.name, b0.createElement(C, {
        dimColor: !0
    }, " · Installed")), V.status === "failed" && b0.createElement(T, {
        flexDirection: "column"
    }, b0.createElement(C, null, b0.createElement(C, {
        color: "error"
    }, G1.cross || "✗", " "), V.name, b0.createElement(C, {
        color: "error"
    }, " · Failed")), V.error && b0.createElement(T, {
        marginLeft: 3
    }, b0.createElement(C, {
        color: "error",
        dimColor: !0
    }, V.error)))))), G.plugins.length > 0 && b0.createElement(b0.Fragment, null, b0.createElement(T, {
        marginTop: 1,
        marginBottom: 1
    }, b0.createElement(C, {
        dimColor: !0
    }, "Plugins:")), G.plugins.map((V) => b0.createElement(T, {
        key: V.id,
        marginLeft: 2
    }, V.status === "installing" && b0.createElement(b0.Fragment, null, b0.createElement(b9, null), b0.createElement(T, {
        marginLeft: 1
    }, b0.createElement(C, null, V.name), b0.createElement(C, {
        dimColor: !0
    }, " · Installing…"))), V.status === "pending" && b0.createElement(C, null, b0.createElement(C, {
        dimColor: !0
    }, G1.circle || "○", " "), V.name, b0.createElement(C, {
        dimColor: !0
    }, " · Pending")), V.status === "installed" && b0.createElement(C, null, b0.createElement(C, {
        color: "success"
    }, G1.tick || "✓", " "), V.name, b0.createElement(C, {
        dimColor: !0
    }, " · Installed")), V.status === "failed" && b0.createElement(T, {
        flexDirection: "column"
    }, b0.createElement(C, null, b0.createElement(C, {
        color: "error"
    }, G1.cross || "✗", " "), V.name, b0.createElement(C, {
        color: "error"
    }, " · Failed")), V.error && b0.createElement(T, {
        marginLeft: 3
    }, b0.createElement(C, {
        color: "error",
        dimColor: !0
    }, V.error)))))), G.marketplaces.length === 0 && G.plugins.length === 0 && Z.length === 0 && b0.createElement(T, {
        marginTop: 1
    }, b0.createElement(C, {
        dimColor: !0
    }, "No pending installations or errors")), Z.length > 0 && b0.createElement(b0.Fragment, null, b0.createElement(T, {
        marginTop: 1,
        marginBottom: 1
    }, b0.createElement(C, {
        dimColor: !0
    }, "Plugin Loading Errors:")), Z.map((V, H) => {
        let D = "plugin" in V ? V.plugin : void 0;
        return b0.createElement(T, {
            key: H,
            marginLeft: 2,
            flexDirection: "column"
        }, b0.createElement(C, null, b0.createElement(C, {
            color: "error"
        }, G1.cross || "✗", " "), D ? b0.createElement(b0.Fragment, null, "Plugin ", b0.createElement(C, {
            bold: !0
        }, D), " from", " ", b0.createElement(C, {
            dimColor: !0
        }, V.source)) : b0.createElement(C, {
            dimColor: !0
        }, V.source)), b0.createElement(T, {
            marginLeft: 3
        }, b0.createElement(C, {
            color: "error",
            dimColor: !0
        }, hG7(V))), kX9(V) && b0.createElement(T, {
            marginLeft: 3,
            marginTop: 1
        }, b0.createElement(C, {
            dimColor: !0,
            italic: !0
        }, kX9(V))))
    })), b0.createElement(T, {
        marginTop: 2
    }, b0.createElement(C, {
        dimColor: !0
    }, I ? "Installing…" : b0.createElement(b0.Fragment, null, "Press", " ", J.failed > 0 || X.failed > 0 ? b0.createElement(b0.Fragment, null, b0.createElement(C, {
        bold: !0
    }, "r"), " to retry failed installations ·", " ") : null, b0.createElement(C, {
        bold: !0
    }, "Esc"), " to return"))))
}
