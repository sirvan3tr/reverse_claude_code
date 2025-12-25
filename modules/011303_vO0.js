function vO0(A) {
    let Q = [],
        B = [],
        G = j_.resolve(A);
    if (!i$.existsSync(G)) return {
        success: !1,
        errors: [{
            path: "file",
            message: `File not found: ${G}`
        }],
        warnings: [],
        filePath: G,
        fileType: "marketplace"
    };
    if (!i$.statSync(G).isFile()) return {
        success: !1,
        errors: [{
            path: "file",
            message: `Path is not a file: ${G}`
        }],
        warnings: [],
        filePath: G,
        fileType: "marketplace"
    };
    let Y;
    try {
        Y = i$.readFileSync(G, {
            encoding: "utf-8"
        })
    } catch (I) {
        return {
            success: !1,
            errors: [{
                path: "file",
                message: `Failed to read file: ${I instanceof Error?I.message:String(I)}`
            }],
            warnings: [],
            filePath: G,
            fileType: "marketplace"
        }
    }
    let J;
    try {
        J = JSON.parse(Y)
    } catch (I) {
        return {
            success: !1,
            errors: [{
                path: "json",
                message: `Invalid JSON syntax: ${I instanceof Error?I.message:String(I)}`
            }],
            warnings: [],
            filePath: G,
            fileType: "marketplace"
        }
    }
    if (J && typeof J === "object") {
        let I = J;
        if (Array.isArray(I.plugins)) I.plugins.forEach((W, K) => {
            if (W && typeof W === "object" && "source" in W) {
                let V = W.source;
                if (typeof V === "string") tbA(V, `plugins[${K}].source`, Q);
                if (V && typeof V === "object" && "path" in V && typeof V.path === "string") tbA(V.path, `plugins[${K}].source.path`, Q)
            }
        })
    }
    let X = qWA.safeParse(J);
    if (!X.success) Q.push(...gX9(X.error));
    if (X.success) {
        let I = X.data;
        if (!I.plugins || I.plugins.length === 0) B.push({
            path: "plugins",
            message: "Marketplace has no plugins defined"
        });
        if (I.plugins) I.plugins.forEach((W, K) => {
            if (typeof W.source === "object" && W.source.source === "npm") B.push({
                path: `plugins[${K}].source`,
                message: `Plugin "${W.name}" uses npm source which is not yet fully implemented`
            });
            if (I.plugins.filter((H) => H.name === W.name).length > 1) Q.push({
                path: `plugins[${K}].name`,
                message: `Duplicate plugin name "${W.name}" found in marketplace`
            })
        });
        if (!I.metadata?.description) B.push({
            path: "metadata.description",
            message: "No marketplace description provided. Adding a description helps users understand what this marketplace offers"
        })
    }
    return {
        success: Q.length === 0,
        errors: Q,
        warnings: B,
        filePath: G,
        fileType: "marketplace"
    }
}

