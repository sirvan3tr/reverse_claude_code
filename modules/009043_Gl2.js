function Gl2(A, Q = !1, B) {
    let [G, Z] = LQ(), Y = P$.useRef(new Map), J = P$.useCallback((V, H = [], D = [], F) => {
        Z((E) => {
            let z = Yl2(V.name),
                L = E.mcp.clients.findIndex((N) => N.name === V.name) === -1 ? [...E.mcp.clients, V] : E.mcp.clients.map((N) => N.name === V.name ? V : N);
            return {
                ...E,
                mcp: {
                    ...E.mcp,
                    clients: L,
                    tools: [..._U1(E.mcp.tools, (N) => N.name?.startsWith(z)), ...H],
                    commands: [..._U1(E.mcp.commands, (N) => N.name?.startsWith(z)), ...D],
                    resources: {
                        ...E.mcp.resources,
                        ...F && F.length > 0 ? {
                            [V.name]: F
                        } : Ke0(E.mcp.resources, V.name)
                    }
                }
            }
        })
    }, [Z]), X = P$.useCallback(({
        client: V,
        tools: H,
        commands: D,
        resources: F
    }) => {
        switch (J(V, H, D, F), V.type) {
            case "connected": {
                V.client.onclose = () => {
                    if (Lm(V.name, V.config).catch(() => {
                            k(`Failed to invalidate the server cache: ${V.name}`)
                        }), MPA(V.name)) {
                        QQ(V.name, "Server is disabled, skipping automatic reconnection");
                        return
                    }
                    let E = V.config.type ?? "stdio";
                    if (E !== "stdio" && E !== "sdk") {
                        let z = Us5(E);
                        QQ(V.name, `${z} transport closed/disconnected, attempting automatic reconnection`);
                        let $ = Y.current.get(V.name);
                        if ($) clearTimeout($), Y.current.delete(V.name);
                        (async () => {
                            for (let N = 1; N <= EDA; N++) {
                                if (MPA(V.name)) {
                                    QQ(V.name, "Server disabled during reconnection, stopping retry"), Y.current.delete(V.name);
                                    return
                                }
                                J({
                                    ...V,
                                    type: "pending",
                                    reconnectAttempt: N,
                                    maxReconnectAttempts: EDA
                                });
                                let M = Date.now();
                                try {
                                    let j = await U2A(V.name, V.config),
                                        P = Date.now() - M;
                                    if (j.client.type === "connected") {
                                        QQ(V.name, `${z} reconnection successful after ${P}ms (attempt ${N})`), Y.current.delete(V.name), X(j);
                                        return
                                    }
                                    if (QQ(V.name, `${z} reconnection attempt ${N} completed with status: ${j.client.type}`), N === EDA) {
                                        QQ(V.name, `Max reconnection attempts (${EDA}) reached, giving up`), Y.current.delete(V.name), X(j);
                                        return
                                    }
                                } catch (j) {
                                    let P = Date.now() - M;
                                    if (pY(V.name, `${z} reconnection attempt ${N} failed after ${P}ms: ${j}`), N === EDA) {
                                        QQ(V.name, `Max reconnection attempts (${EDA}) reached, giving up`), Y.current.delete(V.name), J({
                                            ...V,
                                            type: "failed"
                                        });
                                        return
                                    }
                                }
                                let R = Math.min(Cs5 * Math.pow(2, N - 1), $s5);
                                QQ(V.name, `Scheduling reconnection attempt ${N+1} in ${R}ms`), await new Promise((j) => {
                                    let P = setTimeout(j, R);
                                    Y.current.set(V.name, P)
                                })
                            }
                        })()
                    } else J({
                        ...V,
                        type: "failed"
                    })
                };
                break
            }
            case "needs-auth":
            case "failed":
            case "pending":
            case "disabled":
                break
        }
    }, [J]), I = h0();
    P$.useEffect(() => {
        async function V() {
            let {
                servers: H,
                errors: D
            } = Q ? {
                servers: {},
                errors: []
            } : await LP(), F = {
                ...H,
                ...A
            };
            Bl2(Z, D), Z((E) => {
                let z = new Set(E.mcp.clients.map((L) => L.name)),
                    $ = Object.entries(F).filter(([L]) => !z.has(L)).map(([L, N]) => ({
                        name: L,
                        type: "pending",
                        config: N
                    }));
                if ($.length === 0) return E;
                return {
                    ...E,
                    mcp: {
                        ...E.mcp,
                        clients: [...E.mcp.clients, ...$]
                    }
                }
            })
        }
        V().catch((H) => {
            pY("useManageMCPConnections", `Failed to initialize servers as pending: ${H instanceof Error?H.message:String(H)}`)
        })
    }, [Q, A, Z, I]), P$.useEffect(() => {
        let V = !1;
        async function H() {
            let {
                servers: D,
                errors: F
            } = Q ? {
                servers: {},
                errors: []
            } : await LP();
            if (V) return;
            Bl2(Z, F);
            let E = {
                ...D,
                ...A
            };
            DZ0(X, E).catch((z) => {
                pY("useManageMcpConnections", `Failed to get MCP resources: ${z instanceof Error?z.message:String(z)}`)
            })
        }
        return H(), () => {
            V = !0
        }
    }, [Q, A, X, I]), P$.useEffect(() => {
        let V = Y.current;
        return () => {
            for (let H of V.values()) clearTimeout(H);
            V.clear()
        }
    }, []), P$.useEffect(() => {}, [G.mcp.clients, Z]), P$.useEffect(() => B?.updateClients(G.mcp.clients), [B, G.mcp.clients]), P$.useEffect(() => B?.updateTools(G.mcp.tools), [B, G.mcp.tools]), P$.useEffect(() => B?.updateResources(G.mcp.resources), [B, G.mcp.resources]);
    let W = P$.useCallback(async (V) => {
            let H = G.mcp.clients.find((E) => E.name === V);
            if (!H) throw Error(`MCP server ${V} not found`);
            let D = Y.current.get(V);
            if (D) clearTimeout(D), Y.current.delete(V);
            let F = await U2A(V, H.config);
            return X(F), F
        }, [G.mcp.clients, X, Z]),
        K = P$.useCallback(async (V) => {
            let H = G.mcp.clients.find((F) => F.name === V);
            if (!H) throw Error(`MCP server ${V} not found`);
            if (H.type !== "disabled") {
                let F = Y.current.get(V);
                if (F) clearTimeout(F), Y.current.delete(V);
                if (VZ0(V, !1), H.type === "connected") await Lm(V, H.config);
                J({
                    name: V,
                    type: "disabled",
                    config: H.config
                })
            } else {
                VZ0(V, !0), J({
                    name: V,
                    type: "pending",
                    config: H.config
                });
                let F = await U2A(V, H.config);
                X(F)
            }
        }, [G.mcp.clients, J, X, Z]);
    return {
        reconnectMcpServer: W,
        toggleMcpServer: K
    }
}

