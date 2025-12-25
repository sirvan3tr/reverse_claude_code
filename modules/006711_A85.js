async function A85(A) {
    if (A.length === 0) return {
        plugins: [],
        errors: []
    };
    let Q = [],
        B = [],
        G = jA();
    for (let [Z, Y] of A.entries()) try {
        let J = c65(Y);
        if (!G.existsSync(J)) {
            k(`Plugin path does not exist: ${J}, skipping`, {
                level: "warn"
            }), B.push({
                type: "path-not-found",
                source: `inline[${Z}]`,
                path: J,
                component: "commands"
            });
            continue
        }
        let X = l65(J),
            {
                plugin: I,
                errors: W
            } = V82(J, `${X}@inline`, !0, X);
        I.source = `${I.name}@inline`, I.repository = `${I.name}@inline`, Q.push(I), B.push(...W), k(`Loaded inline plugin from path: ${I.name}`)
    } catch (J) {
        let X = J instanceof Error ? J.message : String(J);
        k(`Failed to load session plugin from ${Y}: ${X}`, {
            level: "warn"
        }), B.push({
            type: "generic-error",
            source: `inline[${Z}]`,
            error: `Failed to load plugin: ${X}`
        })
    }
    if (Q.length > 0) k(`Loaded ${Q.length} session-only plugins from --plugin-dir`);
    return {
        plugins: Q,
        errors: B
    }
}

