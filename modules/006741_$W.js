function $W(A) {
    let Q = {
        project: "projectSettings",
        user: "userSettings",
        local: "localSettings"
    };
    if (A in Q && !UV(Q[A])) return {
        servers: {},
        errors: []
    };
    switch (A) {
        case "project": {
            let B = jA(),
                G = {},
                Z = [],
                Y = [],
                J = t1();
            while (J !== X85(J).root) Y.push(J), J = J85(J);
            for (let X of Y.reverse()) {
                let I = m51(X, ".mcp.json");
                if (!B.existsSync(I)) continue;
                let {
                    config: W,
                    errors: K
                } = ZKA({
                    filePath: I,
                    expandVars: !0,
                    scope: "project"
                });
                if (W?.mcpServers) Object.assign(G, LPA(W.mcpServers, A));
                if (K.length > 0) Z.push(...K)
            }
            return {
                servers: G,
                errors: Z
            }
        }
        case "user": {
            let B = b1().mcpServers;
            if (!B) return {
                servers: {},
                errors: []
            };
            let {
                config: G,
                errors: Z
            } = OPA({
                configObject: {
                    mcpServers: B
                },
                expandVars: !0,
                scope: "user"
            });
            return {
                servers: LPA(G?.mcpServers, A),
                errors: Z
            }
        }
        case "local": {
            let B = dG().mcpServers;
            if (!B) return {
                servers: {},
                errors: []
            };
            let {
                config: G,
                errors: Z
            } = OPA({
                configObject: {
                    mcpServers: B
                },
                expandVars: !0,
                scope: "local"
            });
            return {
                servers: LPA(G?.mcpServers, A),
                errors: Z
            }
        }
        case "enterprise": {
            let B = d51();
            if (!jA().existsSync(B)) return {
                servers: {},
                errors: []
            };
            let {
                config: Z,
                errors: Y
            } = ZKA({
                filePath: B,
                expandVars: !0,
                scope: "enterprise"
            });
            return {
                servers: LPA(Z?.mcpServers, A),
                errors: Y
            }
        }
    }
}

