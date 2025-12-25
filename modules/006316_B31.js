function B31(A, Q, {
    verbose: B
}) {
    let G = A,
        Z = Z50(G),
        J = Z > es3 ? `${G1.warning} Large MCP response (~${L3(Z)} tokens), this can fill up context quickly` : null,
        X;
    if (Array.isArray(G)) {
        let I = G.map((W, K) => {
            if (W.type === "image") return aG.createElement(T, {
                key: K,
                justifyContent: "space-between",
                overflowX: "hidden",
                width: "100%"
            }, aG.createElement(k0, {
                height: 1
            }, aG.createElement(C, null, "[Image]")));
            let V = W.type === "text" && "text" in W && W.text !== null && W.text !== void 0 ? String(W.text) : "";
            return aG.createElement(Yz, {
                key: K,
                content: V,
                verbose: B
            })
        });
        X = aG.createElement(T, {
            flexDirection: "column",
            width: "100%"
        }, I)
    } else if (!G) X = aG.createElement(T, {
        justifyContent: "space-between",
        overflowX: "hidden",
        width: "100%"
    }, aG.createElement(k0, {
        height: 1
    }, aG.createElement(C, {
        dimColor: !0
    }, "(No content)")));
    else X = aG.createElement(Yz, {
        content: G,
        verbose: B
    });
    if (J) return aG.createElement(T, {
        flexDirection: "column"
    }, aG.createElement(k0, {
        height: 1
    }, aG.createElement(C, {
        color: "warning"
    }, J)), X);
    return X
}
