async function CJ9(A) {
    if (A.source === "pluginHook") throw Error("Plugin hooks cannot be removed through settings. Disable the plugin instead.");
    if (A.source === "sessionHook") throw Error("Session hooks cannot be removed through settings. They are temporary and will be cleared when the session ends.");
    let Q = gB(A.source) ?? {},
        B = Q.hooks ?? {},
        Z = (B[A.event] ?? []).map((X) => {
            if (X.matcher === A.matcher) {
                let I = X.hooks.filter((W) => !TvA(W, A.config));
                return I.length > 0 ? {
                    ...X,
                    hooks: I
                } : null
            }
            return X
        }).filter((X) => X !== null),
        Y = {
            ...B,
            [A.event]: Z.length > 0 ? Z : void 0
        },
        J = Object.values(Y).some((X) => X !== void 0);
    nB(A.source, {
        ...Q,
        hooks: J ? Y : void 0
    }), abA()
}

