function yO0(A) {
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
        fileType: "plugin"
    };
    if (!i$.statSync(G).isFile()) return {
        success: !1,
        errors: [{
            path: "file",
            message: `Path is not a file: ${G}`
        }],
        warnings: [],
        filePath: G,
        fileType: "plugin"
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
            fileType: "plugin"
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
            fileType: "plugin"
        }
    }
    if (J && typeof J === "object") {
        let I = J;
        if (I.commands)(Array.isArray(I.commands) ? I.commands : [I.commands]).forEach((K, V) => {
            if (typeof K === "string") tbA(K, `commands[${V}]`, Q)
        });
        if (I.agents)(Array.isArray(I.agents) ? I.agents : [I.agents]).forEach((K, V) => {
            if (typeof K === "string") tbA(K, `agents[${V}]`, Q)
        });
        if (I.skills)(Array.isArray(I.skills) ? I.skills : [I.skills]).forEach((K, V) => {
            if (typeof K === "string") tbA(K, `skills[${V}]`, Q)
        })
    }
    let X = nBA.safeParse(J);
    if (!X.success) Q.push(...gX9(X.error));
    if (X.success) {
        let I = X.data;
        if (!I.version) B.push({
            path: "version",
            message: 'No version specified. Consider adding a version following semver (e.g., "1.0.0")'
        });
        if (!I.description) B.push({
            path: "description",
            message: "No description provided. Adding a description helps users understand what your plugin does"
        });
        if (!I.author) B.push({
            path: "author",
            message: "No author information provided. Consider adding author details for plugin attribution"
        })
    }
    return {
        success: Q.length === 0,
        errors: Q,
        warnings: B,
        filePath: G,
        fileType: "plugin"
    }
}

