async function DZ0(A, Q) {
    let B = !1,
        G = Object.entries(Q ?? (await LP()).servers),
        Z = G.length,
        Y = G.filter(([K, V]) => V.type === "stdio").length,
        J = G.filter(([K, V]) => V.type === "sse").length,
        X = G.filter(([K, V]) => V.type === "http").length,
        I = G.filter(([K, V]) => V.type === "sse-ide").length,
        W = G.filter(([K, V]) => V.type === "ws-ide").length;
    await q85(G, $85(), async ([K, V]) => {
        try {
            if (MPA(K)) {
                A({
                    client: {
                        name: K,
                        type: "disabled",
                        config: V
                    },
                    tools: [],
                    commands: []
                });
                return
            }
            let D = await Nm(K, V, {
                totalServers: Z,
                stdioCount: Y,
                sseCount: J,
                httpCount: X,
                sseIdeCount: I,
                wsIdeCount: W
            });
            if (D.type !== "connected") {
                A({
                    client: D,
                    tools: [],
                    commands: []
                });
                return
            }
            let F = !!D.capabilities?.resources,
                [E, z, $] = await Promise.all([JKA(D), P82(D), F ? T82(D) : Promise.resolve([])]),
                L = [];
            if (F && !B) B = !0, L.push(Wm, Km);
            A({
                client: D,
                tools: [...E, ...L],
                commands: z,
                resources: $.length > 0 ? $ : void 0
            })
        } catch (H) {
            pY(K, `Error fetching tools/commands/resources: ${H instanceof Error?H.message:String(H)}`), A({
                client: {
                    name: K,
                    type: "failed",
                    config: V
                },
                tools: [],
                commands: []
            })
        }
    })
}
