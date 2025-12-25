async function RK9(A, Q, B) {
    if (!yY()) return;
    try {
        await tJ7(Bp(), {
            recursive: !0
        });
        let G = await Promise.all(Q.filter((I) => I.isMcp).map(QX7)),
            Z = {},
            Y = {};
        for (let I of A) {
            Z[I.name] = I.config;
            let W = B7(I.name);
            if (Y[W] && Y[W] !== I.name) console.warn(`Warning: MCP server name collision detected. Both "${Y[W]}" and "${I.name}" normalize to "${W}". Only "${I.name}" will be accessible via normalized lookup.`);
            Y[W] = I.name
        }
        let J = {
                clients: A.map(AX7),
                configs: Z,
                tools: G,
                resources: B,
                normalizedNames: Y
            },
            X = OD1();
        await sJ7(X, JSON.stringify(J, null, 2))
    } catch {}
}
