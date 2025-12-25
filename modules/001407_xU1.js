async function xU1(A) {
    let {
        apiHost: Q,
        apiRequestHeaders: B
    } = A.getApiHosts(), G = A.getClientKey(), Z = "isRemoteEval" in A && A.isRemoteEval(), Y = FzA(A), J = yU1(A), X = cuA.get(J);
    if (!X) X = (Z ? v3A.fetchRemoteEvalCall({
        host: Q,
        clientKey: G,
        payload: {
            attributes: A.getAttributes(),
            forcedVariations: A.getForcedVariations(),
            forcedFeatures: Array.from(A.getForcedFeatures().entries()),
            url: A.getUrl()
        },
        headers: B
    }) : v3A.fetchFeaturesCall({
        host: Q,
        clientKey: G,
        headers: B
    })).then((W) => {
        if (!W.ok) throw Error(`HTTP error: ${W.status}`);
        if (W.headers.get("x-sse-support") === "enabled") f3A.add(Y);
        return W.json()
    }).then((W) => {
        return ne0(Y, J, W), vU1(A), cuA.delete(J), {
            data: W,
            success: !0,
            source: "network"
        }
    }).catch((W) => {
        return cuA.delete(J), {
            data: null,
            source: "error",
            success: !1,
            error: W
        }
    }), cuA.set(J, X);
    return X
}

